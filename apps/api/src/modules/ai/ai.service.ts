import { Inject, Injectable, Logger, ServiceUnavailableException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import type { AppConfig } from "../../config/configuration";
import {
  AI_PROVIDERS,
  AiCompletionOptions,
  AiMessage,
  AiProvider,
  AiProviderName,
} from "./interfaces/ai-provider.interface";
import { PROMPTS } from "./prompts";
import { buildMockReview, buildMockDocs } from "./mock-review";

/**
 * Facade over all model providers. Higher-level modules (analysis, docs, …)
 * depend on this service, never on a concrete provider — so swapping models
 * is a config change, not a code change.
 */
@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private readonly registry: Map<AiProviderName, AiProvider>;

  constructor(
    @Inject(AI_PROVIDERS) providers: AiProvider[],
    private readonly config: ConfigService<AppConfig, true>,
  ) {
    this.registry = new Map(providers.map((p) => [p.name, p]));
  }

  /** Resolve the requested provider, else the configured default, else any configured one. */
  private resolve(preferred?: AiProviderName): AiProvider {
    const candidates: (AiProviderName | undefined)[] = [
      preferred,
      this.config.get("ai.defaultProvider", { infer: true }),
    ];
    for (const name of candidates) {
      const provider = name && this.registry.get(name);
      if (provider?.isConfigured()) return provider;
    }
    const fallback = [...this.registry.values()].find((p) => p.isConfigured());
    if (!fallback) throw new ServiceUnavailableException("No AI provider is configured");
    return fallback;
  }

  /** True when any provider (or the preferred one) has a usable API key. */
  isConfigured(preferred?: AiProviderName): boolean {
    if (preferred && this.registry.get(preferred)?.isConfigured()) return true;
    return [...this.registry.values()].some((p) => p.isConfigured());
  }

  complete(messages: AiMessage[], opts?: AiCompletionOptions & { provider?: AiProviderName }) {
    const provider = this.resolve(opts?.provider);
    this.logger.debug(`Routing completion to ${provider.name}/${provider.defaultModel}`);
    return provider.complete(messages, opts);
  }

  /**
   * Run an AI code review. Falls back to a heuristic mock when no provider key
   * is configured, so the product is fully functional without credentials and
   * transparently upgrades to a real model once a key is set.
   */
  async reviewCode(source: string, language: string, provider?: AiProviderName) {
    if (!this.isConfigured(provider)) {
      this.logger.warn("No AI provider configured — returning heuristic mock review");
      return buildMockReview(source, language);
    }
    const result = await this.complete(
      [
        { role: "system", content: PROMPTS.codeReview },
        { role: "user", content: `Language: ${language}\n\n\`\`\`\n${source}\n\`\`\`` },
      ],
      { json: true, temperature: 0.1, provider },
    );
    return this.parseJson(result.content);
  }

  async generateDocs(source: string, kind: "readme" | "api" | "technical", provider?: AiProviderName) {
    if (!this.isConfigured(provider)) {
      this.logger.warn("No AI provider configured — returning heuristic mock docs");
      const { content } = buildMockDocs(source);
      return { provider: "mock" as const, model: "heuristic", content };
    }
    return this.complete(
      [
        { role: "system", content: PROMPTS.documentation(kind) },
        { role: "user", content: source },
      ],
      { temperature: 0.3, provider },
    );
  }

  private parseJson(raw: string): unknown {
    const cleaned = raw.replace(/^```(?:json)?/m, "").replace(/```$/m, "").trim();
    try {
      return JSON.parse(cleaned);
    } catch {
      this.logger.warn("AI returned non-JSON payload; wrapping as raw");
      return { raw };
    }
  }
}

import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import type { AppConfig } from "../../../config/configuration";
import {
  AiCompletionOptions,
  AiCompletionResult,
  AiMessage,
  AiProvider,
} from "../interfaces/ai-provider.interface";

@Injectable()
export class ClaudeProvider implements AiProvider {
  readonly name = "claude" as const;
  readonly defaultModel = "claude-opus-4-8";

  constructor(private readonly config: ConfigService<AppConfig, true>) {}

  isConfigured(): boolean {
    return Boolean(this.config.get("ai.anthropicApiKey", { infer: true }));
  }

  async complete(messages: AiMessage[], options?: AiCompletionOptions): Promise<AiCompletionResult> {
    const apiKey = this.config.get("ai.anthropicApiKey", { infer: true });
    if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not configured");

    // Anthropic takes `system` separately from the message turns.
    const system = messages.filter((m) => m.role === "system").map((m) => m.content).join("\n");
    const turns = messages
      .filter((m) => m.role !== "system")
      .map((m) => ({ role: m.role, content: m.content }));

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: this.defaultModel,
        system: system || undefined,
        messages: turns,
        temperature: options?.temperature ?? 0.2,
        max_tokens: options?.maxTokens ?? 4096,
      }),
    });

    if (!res.ok) throw new Error(`Claude error ${res.status}: ${await res.text()}`);
    const data = (await res.json()) as any;

    return {
      provider: this.name,
      model: this.defaultModel,
      content: data?.content?.map((c: any) => c.text).join("") ?? "",
      usage: {
        promptTokens: data?.usage?.input_tokens ?? 0,
        completionTokens: data?.usage?.output_tokens ?? 0,
      },
    };
  }
}

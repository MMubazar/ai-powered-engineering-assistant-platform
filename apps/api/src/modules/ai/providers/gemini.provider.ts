import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import type { AppConfig } from "../../../config/configuration";
import {
  AiCompletionOptions,
  AiCompletionResult,
  AiMessage,
  AiProvider,
} from "../interfaces/ai-provider.interface";

@Injectable()
export class GeminiProvider implements AiProvider {
  readonly name = "gemini" as const;
  readonly defaultModel = "gemini-2.0-flash";
  private readonly logger = new Logger(GeminiProvider.name);

  constructor(private readonly config: ConfigService<AppConfig, true>) {}

  isConfigured(): boolean {
    return Boolean(this.config.get("ai.geminiApiKey", { infer: true }));
  }

  async complete(messages: AiMessage[], options?: AiCompletionOptions): Promise<AiCompletionResult> {
    const apiKey = this.config.get("ai.geminiApiKey", { infer: true });
    if (!apiKey) throw new Error("GEMINI_API_KEY is not configured");

    // Gemini uses a single content stream; fold system messages into the prompt.
    const system = messages.filter((m) => m.role === "system").map((m) => m.content).join("\n");
    const contents = messages
      .filter((m) => m.role !== "system")
      .map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] }));

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${this.defaultModel}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: system ? { parts: [{ text: system }] } : undefined,
          contents,
          generationConfig: {
            temperature: options?.temperature ?? 0.2,
            maxOutputTokens: options?.maxTokens ?? 4096,
            responseMimeType: options?.json ? "application/json" : "text/plain",
          },
        }),
      },
    );

    if (!res.ok) throw new Error(`Gemini error ${res.status}: ${await res.text()}`);
    const data = (await res.json()) as any;
    const content = data?.candidates?.[0]?.content?.parts?.map((p: any) => p.text).join("") ?? "";

    return {
      provider: this.name,
      model: this.defaultModel,
      content,
      usage: {
        promptTokens: data?.usageMetadata?.promptTokenCount ?? 0,
        completionTokens: data?.usageMetadata?.candidatesTokenCount ?? 0,
      },
    };
  }
}

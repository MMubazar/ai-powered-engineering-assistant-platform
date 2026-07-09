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
export class OpenAiProvider implements AiProvider {
  readonly name = "openai" as const;
  readonly defaultModel = "gpt-4o";

  constructor(private readonly config: ConfigService<AppConfig, true>) {}

  isConfigured(): boolean {
    return Boolean(this.config.get("ai.openaiApiKey", { infer: true }));
  }

  async complete(messages: AiMessage[], options?: AiCompletionOptions): Promise<AiCompletionResult> {
    const apiKey = this.config.get("ai.openaiApiKey", { infer: true });
    if (!apiKey) throw new Error("OPENAI_API_KEY is not configured");

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: this.defaultModel,
        messages,
        temperature: options?.temperature ?? 0.2,
        max_tokens: options?.maxTokens ?? 4096,
        response_format: options?.json ? { type: "json_object" } : undefined,
      }),
    });

    if (!res.ok) throw new Error(`OpenAI error ${res.status}: ${await res.text()}`);
    const data = (await res.json()) as any;

    return {
      provider: this.name,
      model: this.defaultModel,
      content: data?.choices?.[0]?.message?.content ?? "",
      usage: {
        promptTokens: data?.usage?.prompt_tokens ?? 0,
        completionTokens: data?.usage?.completion_tokens ?? 0,
      },
    };
  }
}

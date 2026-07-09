/**
 * Provider-agnostic contract every model adapter implements.
 * Adding a new model (Gemini, GPT, Claude, …) means writing one adapter —
 * the rest of the app depends only on this interface (Dependency Inversion).
 */
export type AiProviderName = "gemini" | "openai" | "claude";

export interface AiMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface AiCompletionOptions {
  /** 0–1, lower = more deterministic. */
  temperature?: number;
  maxTokens?: number;
  /** Ask the provider to return strict JSON. */
  json?: boolean;
}

export interface AiCompletionResult {
  provider: AiProviderName;
  model: string;
  content: string;
  usage?: { promptTokens: number; completionTokens: number };
}

export interface AiProvider {
  readonly name: AiProviderName;
  readonly defaultModel: string;
  /** True when an API key is configured for this provider. */
  isConfigured(): boolean;
  complete(messages: AiMessage[], options?: AiCompletionOptions): Promise<AiCompletionResult>;
}

/** DI token for the set of registered providers. */
export const AI_PROVIDERS = Symbol("AI_PROVIDERS");

/**
 * Centralised, typed configuration. Loaded once via @nestjs/config and
 * injected through ConfigService<AppConfig> for end-to-end type safety.
 */
export interface AppConfig {
  env: string;
  port: number;
  corsOrigin: string;
  mongoUri: string;
  redis: { host: string; port: number };
  jwt: { secret: string; expiresIn: string; refreshExpiresIn: string };
  ai: {
    defaultProvider: "gemini" | "openai" | "claude";
    geminiApiKey?: string;
    openaiApiKey?: string;
    anthropicApiKey?: string;
  };
}

export default (): AppConfig => ({
  env: process.env.NODE_ENV ?? "development",
  port: parseInt(process.env.PORT ?? "4000", 10),
  corsOrigin: process.env.CORS_ORIGIN ?? "http://localhost:3000",
  mongoUri: process.env.MONGODB_URI ?? "mongodb://localhost:27017/devpilot",
  redis: {
    host: process.env.REDIS_HOST ?? "localhost",
    port: parseInt(process.env.REDIS_PORT ?? "6379", 10),
  },
  jwt: {
    secret: process.env.JWT_SECRET ?? "change-me-in-production",
    expiresIn: process.env.JWT_EXPIRES_IN ?? "15m",
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? "7d",
  },
  ai: {
    defaultProvider: (process.env.AI_DEFAULT_PROVIDER as AppConfig["ai"]["defaultProvider"]) ?? "gemini",
    geminiApiKey: process.env.GEMINI_API_KEY,
    openaiApiKey: process.env.OPENAI_API_KEY,
    anthropicApiKey: process.env.ANTHROPIC_API_KEY,
  },
});

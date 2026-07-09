import { Module } from "@nestjs/common";
import { AiService } from "./ai.service";
import { GeminiProvider } from "./providers/gemini.provider";
import { OpenAiProvider } from "./providers/openai.provider";
import { ClaudeProvider } from "./providers/claude.provider";
import { AI_PROVIDERS } from "./interfaces/ai-provider.interface";

@Module({
  providers: [
    GeminiProvider,
    OpenAiProvider,
    ClaudeProvider,
    {
      // Collect every concrete provider behind the AI_PROVIDERS token so
      // AiService can route across them without importing them directly.
      provide: AI_PROVIDERS,
      useFactory: (gemini: GeminiProvider, openai: OpenAiProvider, claude: ClaudeProvider) => [
        gemini,
        openai,
        claude,
      ],
      inject: [GeminiProvider, OpenAiProvider, ClaudeProvider],
    },
    AiService,
  ],
  exports: [AiService],
})
export class AiModule {}

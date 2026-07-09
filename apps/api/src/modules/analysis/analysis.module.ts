import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { ConfigService } from "@nestjs/config";
import { Queue } from "bullmq";
import type { AppConfig } from "../../config/configuration";
import { AiModule } from "../ai/ai.module";
import { UsersModule } from "../users/users.module";
import { Analysis, AnalysisSchema } from "./schemas/analysis.schema";
import { AnalysisService } from "./analysis.service";
import { AnalysisController } from "./analysis.controller";
import { AnalysisProcessor } from "./analysis.processor";
import { ANALYSIS_QUEUE, ANALYSIS_QUEUE_NAME } from "./queue.constants";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Analysis.name, schema: AnalysisSchema }]),
    AiModule,
    UsersModule,
  ],
  controllers: [AnalysisController],
  providers: [
    AnalysisService,
    AnalysisProcessor,
    {
      provide: ANALYSIS_QUEUE,
      inject: [ConfigService],
      useFactory: (config: ConfigService<AppConfig, true>) =>
        new Queue(ANALYSIS_QUEUE_NAME, { connection: config.get("redis", { infer: true }) }),
    },
  ],
})
export class AnalysisModule {}

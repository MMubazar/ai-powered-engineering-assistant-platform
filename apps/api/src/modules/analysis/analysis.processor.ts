import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Job, Worker } from "bullmq";
import type { AppConfig } from "../../config/configuration";
import { AiService } from "../ai/ai.service";
import { UsersService } from "../users/users.service";
import { Analysis, AnalysisDocument } from "./schemas/analysis.schema";
import { ANALYSIS_QUEUE_NAME, AnalysisJobData } from "./queue.constants";

interface CodeReviewResult {
  score?: number;
  summary?: string;
  findings?: unknown[];
}

/**
 * BullMQ worker for the analysis queue. Runs the long AI job off the request
 * path so the API stays responsive and work survives restarts / scales out.
 */
@Injectable()
export class AnalysisProcessor implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(AnalysisProcessor.name);
  private worker?: Worker<AnalysisJobData>;

  constructor(
    private readonly config: ConfigService<AppConfig, true>,
    private readonly ai: AiService,
    private readonly users: UsersService,
    @InjectModel(Analysis.name) private readonly model: Model<AnalysisDocument>,
  ) {}

  onModuleInit() {
    const connection = this.config.get("redis", { infer: true });
    this.worker = new Worker<AnalysisJobData>(ANALYSIS_QUEUE_NAME, (job) => this.handle(job), {
      connection,
      concurrency: 5,
    });
    this.worker.on("failed", (job, err) => {
      this.logger.error(`Job ${job?.id} failed: ${err.message}`);
      if (job?.data.analysisId) {
        void this.model.updateOne({ _id: job.data.analysisId }, { status: "failed", error: err.message });
      }
    });
    this.logger.log(`Analysis worker online (concurrency 5)`);
  }

  async onModuleDestroy() {
    await this.worker?.close();
  }

  private async handle(job: Job<AnalysisJobData>) {
    const { analysisId, userId, kind, source, language, provider } = job.data;
    await this.model.updateOne({ _id: analysisId }, { status: "running", progress: 10 });

    if (kind === "code-review") {
      const result = (await this.ai.reviewCode(source, language ?? "typescript", provider)) as CodeReviewResult;
      await this.model.updateOne(
        { _id: analysisId },
        {
          status: "completed",
          progress: 100,
          score: result.score ?? null,
          summary: result.summary ?? null,
          findings: Array.isArray(result.findings) ? result.findings : [],
        },
      );
    } else {
      const result = await this.ai.generateDocs(source, kind === "documentation" ? "readme" : "technical", provider);
      await this.model.updateOne(
        { _id: analysisId },
        { status: "completed", progress: 100, summary: result.content, provider: result.provider },
      );
    }

    await this.users.incrementAnalysisCount(userId);
    this.logger.log(`Analysis ${analysisId} (${kind}) completed`);
  }
}

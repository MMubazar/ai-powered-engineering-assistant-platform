import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { Queue } from "bullmq";
import { Analysis, AnalysisDocument } from "./schemas/analysis.schema";
import { CreateAnalysisDto } from "./dto/create-analysis.dto";
import { ANALYSIS_QUEUE, AnalysisJobData } from "./queue.constants";

@Injectable()
export class AnalysisService {
  constructor(
    @InjectModel(Analysis.name) private readonly model: Model<AnalysisDocument>,
    @Inject(ANALYSIS_QUEUE) private readonly queue: Queue<AnalysisJobData>,
  ) {}

  /** Persist a queued record, then enqueue the heavy AI job for a worker. */
  async create(userId: string, dto: CreateAnalysisDto) {
    const doc = await this.model.create({
      userId: new Types.ObjectId(userId),
      kind: dto.kind,
      language: dto.language,
      provider: dto.provider,
      status: "queued",
    });

    await this.queue.add(
      dto.kind,
      {
        analysisId: doc.id,
        userId,
        kind: dto.kind,
        source: dto.source,
        language: dto.language,
        provider: dto.provider,
      },
      { attempts: 3, backoff: { type: "exponential", delay: 2000 }, removeOnComplete: 100 },
    );

    return doc;
  }

  async findOneForUser(id: string, userId: string) {
    const doc = await this.model.findOne({ _id: id, userId: new Types.ObjectId(userId) }).exec();
    if (!doc) throw new NotFoundException("Analysis not found");
    return doc;
  }

  listForUser(userId: string) {
    return this.model.find({ userId: new Types.ObjectId(userId) }).sort({ createdAt: -1 }).limit(50).exec();
  }
}

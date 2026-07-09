import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";

export type AnalysisDocument = HydratedDocument<Analysis>;
export type AnalysisStatus = "queued" | "running" | "completed" | "failed";
export type AnalysisKind = "code-review" | "architecture" | "documentation";

@Schema({ _id: false })
class Finding {
  @Prop() severity: string;
  @Prop() category: string;
  @Prop() title: string;
  @Prop() line: number;
  @Prop() description: string;
  @Prop() suggestion: string;
}
const FindingSchema = SchemaFactory.createForClass(Finding);

@Schema({ timestamps: true })
export class Analysis {
  @Prop({ type: Types.ObjectId, ref: "User", required: true, index: true })
  userId: Types.ObjectId;

  @Prop({ enum: ["code-review", "architecture", "documentation"], required: true })
  kind: AnalysisKind;

  @Prop({ enum: ["queued", "running", "completed", "failed"], default: "queued", index: true })
  status: AnalysisStatus;

  @Prop() language?: string;

  @Prop({ default: 0 })
  progress: number;

  @Prop() score?: number;

  @Prop() summary?: string;

  @Prop({ type: [FindingSchema], default: [] })
  findings: Finding[];

  @Prop() provider?: string;

  @Prop() error?: string;
}

export const AnalysisSchema = SchemaFactory.createForClass(Analysis);

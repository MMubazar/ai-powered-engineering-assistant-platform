/** Shared constants for the analysis BullMQ queue. */
export const ANALYSIS_QUEUE_NAME = "analysis";
export const ANALYSIS_QUEUE = Symbol("ANALYSIS_QUEUE");

export interface AnalysisJobData {
  analysisId: string;
  userId: string;
  kind: "code-review" | "architecture" | "documentation";
  source: string;
  language?: string;
  provider?: "gemini" | "openai" | "claude";
}

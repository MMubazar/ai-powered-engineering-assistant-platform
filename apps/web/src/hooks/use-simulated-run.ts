"use client";

import { useCallback, useRef, useState } from "react";

export type RunStatus = "idle" | "running" | "done";

export interface RunStage {
  label: string;
  /** ms this stage takes */
  duration?: number;
}

/**
 * Simulates a multi-stage async AI job (progress bar + stage labels).
 * In production this is replaced by a streaming call to the NestJS /analyze endpoint
 * backed by BullMQ — the UI contract (status + progress + stage) stays identical.
 */
export function useSimulatedRun(stages: RunStage[]) {
  const [status, setStatus] = useState<RunStatus>("idle");
  const [progress, setProgress] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const reset = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setStatus("idle");
    setProgress(0);
    setStageIndex(0);
  }, []);

  const start = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setStatus("running");
    setProgress(0);
    setStageIndex(0);

    const total = stages.reduce((s, st) => s + (st.duration ?? 900), 0);
    let elapsed = 0;

    stages.forEach((stage, i) => {
      const t = setTimeout(() => setStageIndex(i), elapsed);
      timers.current.push(t);
      elapsed += stage.duration ?? 900;
    });

    // Smooth progress ticks
    const tickMs = 40;
    const ticks = Math.ceil(total / tickMs);
    for (let i = 1; i <= ticks; i++) {
      const t = setTimeout(() => setProgress(Math.min(100, Math.round((i / ticks) * 100))), i * tickMs);
      timers.current.push(t);
    }

    const done = setTimeout(() => {
      setProgress(100);
      setStatus("done");
    }, total + 200);
    timers.current.push(done);
  }, [stages]);

  return { status, progress, stage: stages[stageIndex], stageIndex, start, reset };
}

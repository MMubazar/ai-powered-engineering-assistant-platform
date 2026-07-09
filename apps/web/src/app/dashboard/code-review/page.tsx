"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  ShieldAlert,
  Zap,
  Wind,
  Bug,
  ChevronDown,
  CheckCircle2,
  Sparkles,
  Wifi,
  WifiOff,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { SourceInput } from "@/components/dashboard/source-input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScoreRing } from "@/components/ui/score-ring";
import { useSimulatedRun } from "@/hooks/use-simulated-run";
import { useCreateAnalysis, useAnalysis } from "@/hooks/use-analyses";
import { useAuthStore } from "@/store/auth-store";
import type { Finding } from "@/lib/api";
import { cn, severityStyles } from "@/lib/utils";

const STAGES = [
  { label: "Cloning repository & parsing AST…", duration: 1100 },
  { label: "Scanning for security vulnerabilities…", duration: 1300 },
  { label: "Detecting code smells & complexity…", duration: 1100 },
  { label: "Ranking findings & drafting fixes…", duration: 1000 },
];

// Fallback result shown when the API is offline (keeps the demo fully functional).
const SIM_FINDINGS: Finding[] = [
  {
    severity: "critical",
    category: "security",
    title: "SQL injection via string concatenation",
    line: 42,
    description: "User-controlled `id` is concatenated directly into a SQL query, allowing arbitrary SQL execution.",
    suggestion: "Use parameterized queries: db.query('SELECT * FROM users WHERE id = $1', [id]).",
  },
  {
    severity: "high",
    category: "performance",
    title: "N+1 query inside request loop",
    line: 88,
    description: "Each project triggers a separate query for its owner — O(n) round-trips to the database.",
    suggestion: "Batch with a single JOIN or a dataloader: getUsersByIds(projects.map(p => p.ownerId)).",
  },
  {
    severity: "medium",
    category: "smell",
    title: "Function exceeds cognitive complexity (24 > 15)",
    line: 12,
    description: "generateInvoice nests 5 levels of conditionals, making it hard to follow and test.",
    suggestion: "Extract pure helpers and use early returns to flatten control flow.",
  },
  {
    severity: "low",
    category: "bug",
    title: "Missing await on async cleanup",
    line: 130,
    description: "disconnect() returns a promise that isn't awaited, so connections may leak on shutdown.",
    suggestion: "Add await: `async onShutdown() { await this.client.disconnect(); }`.",
  },
];

const CATEGORY_META = [
  { key: "security", label: "Security", icon: ShieldAlert, color: "text-red-400" },
  { key: "performance", label: "Performance", icon: Zap, color: "text-amber-400" },
  { key: "smell", label: "Code Smell", icon: Wind, color: "text-brand-400" },
  { key: "bug", label: "Bugs", icon: Bug, color: "text-orange-400" },
] as const;

function FindingRow({ f, index }: { f: Finding; index: number }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="overflow-hidden rounded-xl border border-white/10 bg-card/40"
    >
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center gap-3 p-4 text-left">
        <Badge className={cn("border capitalize", severityStyles(f.severity))}>{f.severity}</Badge>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{f.title}</p>
          <p className="truncate font-mono text-[11px] text-muted-foreground">line {f.line}</p>
        </div>
        <span className="hidden text-xs capitalize text-muted-foreground sm:block">{f.category}</span>
        <ChevronDown className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="space-y-3 border-t border-white/10 p-4">
              <p className="text-sm text-muted-foreground">{f.description}</p>
              <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/[0.05] p-3">
                <p className="mb-1 flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Suggested fix
                </p>
                <p className="font-mono text-[12px] leading-relaxed text-foreground/85">{f.suggestion}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function CodeReviewPage() {
  const sessionStatus = useAuthStore((s) => s.status);
  const sim = useSimulatedRun(STAGES);
  const createMut = useCreateAnalysis();
  const [analysisId, setAnalysisId] = useState<string | undefined>();
  const live = useAnalysis(analysisId);

  const useLive = sessionStatus === "ready";

  function handleRun(source: string) {
    if (useLive) {
      setAnalysisId(undefined);
      createMut.reset();
      createMut.mutate(
        { kind: "code-review", source, language: "typescript" },
        { onSuccess: (a) => setAnalysisId(a._id), onError: () => sim.start() },
      );
    } else {
      sim.start();
    }
  }

  function handleReset() {
    setAnalysisId(undefined);
    createMut.reset();
    sim.reset();
  }

  const liveData = live.data;
  const liveRunning = Boolean(
    useLive && (createMut.isPending || (analysisId && (!liveData || liveData.status === "queued" || liveData.status === "running"))),
  );
  const liveDone = Boolean(useLive && liveData?.status === "completed");

  const running = liveRunning || sim.status === "running";
  const done = liveDone || sim.status === "done";
  const runStatus = running ? "running" : done ? "done" : "idle";

  const progress = liveRunning ? liveData?.progress ?? (createMut.isPending ? 8 : 30) : sim.progress;
  const stageLabel = liveRunning ? "DevPilot AI is reviewing your code…" : sim.stage?.label;

  const result = liveDone
    ? { score: liveData!.score ?? 0, summary: liveData!.summary, findings: liveData!.findings, provider: liveData!.provider }
    : sim.status === "done"
      ? { score: 82, summary: "4 findings across security, performance & maintainability.", findings: SIM_FINDINGS, provider: undefined }
      : null;

  const counts = CATEGORY_META.map((c) => ({
    ...c,
    count: result?.findings.filter((f) => f.category === c.key).length ?? 0,
  }));

  const engineBadge = !useLive
    ? { icon: WifiOff, label: "Demo mode · API offline", variant: "secondary" as const }
    : result?.provider
      ? { icon: Wifi, label: `Reviewed by ${result.provider}`, variant: "success" as const }
      : { icon: Sparkles, label: "Heuristic engine · add AI key for deep review", variant: "default" as const };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <PageHeader
        icon={<Code2 className="h-5 w-5 text-white" />}
        title="AI Code Review"
        description="Surface bugs, security holes, code smells & performance issues — with one-click fixes."
        actions={
          <Badge variant={useLive ? "success" : "secondary"} className="gap-1.5">
            <span className={cn("h-1.5 w-1.5 rounded-full", useLive ? "animate-pulse bg-emerald-400" : "bg-amber-400")} />
            {sessionStatus === "connecting" ? "Connecting…" : useLive ? "Live API" : "Offline"}
          </Badge>
        }
      />

      <SourceInput
        status={runStatus}
        progress={progress}
        stage={{ label: stageLabel ?? "Analyzing…" }}
        onRun={handleRun}
        onReset={handleReset}
        ctaLabel="Review Code"
      />

      <AnimatePresence>
        {done && result && (
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="flex items-center justify-between">
              <Badge variant={engineBadge.variant} className="gap-1.5">
                <engineBadge.icon className="h-3.5 w-3.5" /> {engineBadge.label}
              </Badge>
            </div>

            {/* Summary */}
            <div className="grid gap-4 lg:grid-cols-[auto_1fr]">
              <Card>
                <CardContent className="flex flex-col items-center p-6">
                  <ScoreRing score={result.score} label="Quality" />
                  <p className="mt-2 text-center text-xs text-muted-foreground">
                    {result.findings.length} finding{result.findings.length === 1 ? "" : "s"}
                  </p>
                </CardContent>
              </Card>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {counts.map((c) => (
                  <Card key={c.key}>
                    <CardContent className="p-5">
                      <c.icon className={cn("h-5 w-5", c.color)} />
                      <p className="mt-3 font-display text-2xl font-bold">{c.count}</p>
                      <p className="text-sm text-muted-foreground">{c.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {result.summary && (
              <Card>
                <CardContent className="flex items-start gap-3 p-5">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                  <p className="text-sm text-muted-foreground">{result.summary}</p>
                </CardContent>
              </Card>
            )}

            {/* Findings */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold">Findings</h2>
                <button className="flex items-center gap-1.5 rounded-lg bg-brand-gradient px-3 py-1.5 text-xs font-semibold text-white shadow-glow transition hover:brightness-110">
                  <Sparkles className="h-3.5 w-3.5" /> Auto-fix all
                </button>
              </div>
              <div className="space-y-3">
                {result.findings.map((f, i) => (
                  <FindingRow key={i} f={f} index={i} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

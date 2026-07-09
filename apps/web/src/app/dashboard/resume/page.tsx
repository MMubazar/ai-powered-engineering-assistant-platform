"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ScanLine, Upload, Loader2, Plus, AlertCircle, CheckCircle2, TrendingUp, Target } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScoreRing } from "@/components/ui/score-ring";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useSimulatedRun } from "@/hooks/use-simulated-run";

const STAGES = [
  { label: "Parsing resume layout…", duration: 900 },
  { label: "Checking ATS compatibility…", duration: 1000 },
  { label: "Matching skills to market…", duration: 1000 },
  { label: "Drafting improvements…", duration: 900 },
];

const SUBSCORES = [
  { label: "Formatting", value: 88 },
  { label: "Keywords", value: 64 },
  { label: "Impact", value: 71 },
  { label: "Readability", value: 82 },
];

const MISSING_SKILLS = ["Kubernetes", "GraphQL", "CI/CD", "System Design", "Terraform", "gRPC"];

const IMPROVEMENTS = [
  { type: "warn", text: "Quantify impact: \"Improved performance\" → \"Cut p95 latency 38% (1.2s → 0.74s)\"." },
  { type: "warn", text: "Add a Skills section with ATS-friendly keywords near the top." },
  { type: "ok", text: "Strong action verbs and consistent tense throughout." },
  { type: "warn", text: "Resume is 2.3 pages — trim to a single page for <8 yrs experience." },
  { type: "ok", text: "Contact info & links are machine-readable." },
];

const CAREER = [
  { role: "Senior Full Stack Engineer", match: 91, note: "You exceed 8/10 core requirements." },
  { role: "Platform / DevOps Engineer", match: 68, note: "Add Kubernetes & Terraform to qualify." },
  { role: "Engineering Manager", match: 54, note: "Highlight mentorship & project leadership." },
];

export default function ResumePage() {
  const run = useSimulatedRun(STAGES);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <PageHeader
        icon={<ScanLine className="h-5 w-5 text-white" />}
        title="Resume Analyzer"
        description="Get an instant ATS score, missing-skills gap, line-level rewrites & career guidance."
      />

      {run.status !== "done" && (
        <Card>
          <CardContent className="p-6">
            <div
              onClick={run.status === "idle" ? run.start : undefined}
              className="group flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-white/10 bg-white/[0.02] py-14 transition-colors hover:border-brand-500/40 hover:bg-brand-500/[0.03]"
            >
              {run.status === "running" ? (
                <>
                  <Loader2 className="h-7 w-7 animate-spin text-brand-400" />
                  <p className="mt-4 text-sm font-medium">{run.stage?.label}</p>
                  <Progress value={run.progress} className="mt-4 w-64" />
                </>
              ) : (
                <>
                  <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/5 transition-transform group-hover:scale-110">
                    <Upload className="h-5 w-5 text-brand-400" />
                  </div>
                  <p className="mt-3 text-sm font-medium">Drop your resume (PDF / DOCX) or click to upload</p>
                  <p className="text-xs text-muted-foreground">Private · processed in-memory, never stored</p>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      <AnimatePresence>
        {run.status === "done" && (
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            {/* ATS score */}
            <div className="grid gap-4 lg:grid-cols-[auto_1fr]">
              <Card>
                <CardContent className="flex flex-col items-center p-8">
                  <ScoreRing score={76} label="ATS Score" size={150} stroke={12} />
                  <Badge variant="warning" className="mt-3">Good — room to improve</Badge>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Score Breakdown</CardTitle></CardHeader>
                <CardContent className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {SUBSCORES.map((s) => (
                    <div key={s.label}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{s.label}</span>
                        <span className="font-medium tabular-nums">{s.value}</span>
                      </div>
                      <Progress value={s.value} />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {/* Missing skills */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Target className="h-4 w-4 text-brand-400" /> Missing Skills</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-sm text-muted-foreground">High-demand skills missing for your target roles:</p>
                  <div className="flex flex-wrap gap-2">
                    {MISSING_SKILLS.map((s) => (
                      <span key={s} className="flex items-center gap-1 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs text-amber-300">
                        <Plus className="h-3 w-3" /> {s}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Improvements */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><TrendingUp className="h-4 w-4 text-brand-400" /> Improvements</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2.5">
                  {IMPROVEMENTS.map((imp, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm">
                      {imp.type === "ok" ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                      )}
                      <span className="text-muted-foreground">{imp.text}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Career suggestions */}
            <Card>
              <CardHeader><CardTitle>Career Suggestions</CardTitle></CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-3">
                {CAREER.map((c, i) => (
                  <motion.div key={c.role} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{c.role}</span>
                    </div>
                    <div className="my-3 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-brand-gradient" style={{ width: `${c.match}%` }} />
                      </div>
                      <span className="text-xs font-semibold text-brand-300">{c.match}%</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{c.note}</p>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

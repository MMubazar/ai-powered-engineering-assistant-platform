"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Globe, Github, Linkedin, Sparkles, Loader2, ArrowUpRight, Lightbulb } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScoreRing } from "@/components/ui/score-ring";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useSimulatedRun } from "@/hooks/use-simulated-run";

const STAGES = [
  { label: "Crawling portfolio site…", duration: 1000 },
  { label: "Analyzing GitHub activity…", duration: 1000 },
  { label: "Reviewing LinkedIn presence…", duration: 900 },
  { label: "Scoring personal brand…", duration: 900 },
];

const CHANNELS = [
  { id: "site", icon: Globe, label: "Portfolio Site", placeholder: "yourname.dev", score: 72, color: "#818cf8", notes: ["Add case studies with metrics", "Improve Lighthouse perf (62 → 90+)", "Missing meta/OG tags"] },
  { id: "github", icon: Github, label: "GitHub Profile", placeholder: "github.com/yourname", score: 84, color: "#a78bfa", notes: ["Pin 6 best repos", "Add READMEs to 4 projects", "Great contribution streak 🔥"] },
  { id: "linkedin", icon: Linkedin, label: "LinkedIn", placeholder: "linkedin.com/in/yourname", score: 67, color: "#22d3ee", notes: ["Rewrite headline with keywords", "Add 3 quantified achievements", "Request 5 recommendations"] },
];

const IDEAS = [
  "Lead with a one-line value prop recruiters grasp in 3 seconds.",
  "Turn your top 3 projects into case studies: problem → approach → measurable impact.",
  "Cross-link site ↔ GitHub ↔ LinkedIn so your brand reinforces itself.",
  "Write 2 technical posts — DevPilot can draft them from your repos.",
];

export default function PortfolioPage() {
  const run = useSimulatedRun(STAGES);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <PageHeader
        icon={<Globe className="h-5 w-5 text-white" />}
        title="Portfolio Analyzer"
        description="Audit your portfolio site, GitHub & LinkedIn together — get a presence score and high-impact fixes."
      />

      <Card>
        <CardContent className="grid gap-3 p-6 sm:grid-cols-3">
          {CHANNELS.map((c) => (
            <div key={c.id} className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3">
              <c.icon className="h-4 w-4 text-muted-foreground" />
              <input defaultValue={c.placeholder} className="w-full bg-transparent py-2.5 text-sm outline-none" />
            </div>
          ))}
          <div className="sm:col-span-3">
            {run.status === "done" ? (
              <Button variant="secondary" onClick={run.reset}>Re-analyze</Button>
            ) : (
              <Button onClick={run.start} disabled={run.status === "running"} className="w-full sm:w-auto">
                {run.status === "running" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                Analyze Presence
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {run.status === "running" && (
        <Card className="border-gradient">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Loader2 className="h-5 w-5 animate-spin text-brand-400" />
              <p className="flex-1 font-medium">{run.stage?.label}</p>
              <span className="font-display text-xl font-bold tabular-nums">{run.progress}%</span>
            </div>
            <Progress value={run.progress} className="mt-4" />
          </CardContent>
        </Card>
      )}

      <AnimatePresence>
        {run.status === "done" && (
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="grid gap-4 lg:grid-cols-[auto_1fr]">
              <Card>
                <CardContent className="flex flex-col items-center p-8">
                  <ScoreRing score={74} label="Brand Score" size={150} stroke={12} />
                  <Badge className="mt-3">Top 18% of developers</Badge>
                </CardContent>
              </Card>
              <div className="grid gap-4 sm:grid-cols-3">
                {CHANNELS.map((c, i) => (
                  <motion.div key={c.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                    <Card className="h-full">
                      <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                          <div className="grid h-9 w-9 place-items-center rounded-lg" style={{ background: `${c.color}22` }}>
                            <c.icon className="h-4.5 w-4.5" style={{ color: c.color }} />
                          </div>
                          <span className="font-display text-2xl font-bold tabular-nums">{c.score}</span>
                        </div>
                        <p className="mt-2 text-sm font-medium">{c.label}</p>
                        <Progress value={c.score} className="mt-2" />
                        <ul className="mt-3 space-y-1.5">
                          {c.notes.map((n) => (
                            <li key={n} className="flex items-start gap-1.5 text-[11px] text-muted-foreground">
                              <ArrowUpRight className="mt-0.5 h-3 w-3 shrink-0 text-brand-400" /> {n}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Lightbulb className="h-4 w-4 text-amber-400" /> High-Impact Suggestions</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3 sm:grid-cols-2">
                {IDEAS.map((idea, i) => (
                  <div key={i} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-gradient text-xs font-bold text-white">{i + 1}</span>
                    <p className="text-sm text-muted-foreground">{idea}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

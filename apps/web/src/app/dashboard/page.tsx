"use client";

import { motion } from "framer-motion";
import {
  FolderGit2,
  ShieldCheck,
  Bug,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Code2,
  Network,
  FileCheck2,
  MessagesSquare,
} from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScoreRing } from "@/components/ui/score-ring";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { TrendChart, LanguageDonut } from "@/components/dashboard/charts";
import {
  OVERVIEW_SCORES,
  PROJECTS,
  ACTIVITY,
  LANGUAGE_SPLIT,
} from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";

const STAT_CARDS = [
  { label: "Total Projects", value: 12, icon: FolderGit2, suffix: "", delta: "+3 this month", up: true },
  { label: "Issues Resolved", value: 1284, icon: Bug, suffix: "", delta: "+18% vs last", up: true },
  { label: "Security Score", value: 88, icon: ShieldCheck, suffix: "/100", delta: "+4 pts", up: true },
  { label: "Avg. Quality", value: 92, icon: TrendingUp, suffix: "/100", delta: "+6 pts", up: true },
];

const ACTIVITY_ICONS = {
  review: Code2,
  architecture: Network,
  fix: Bug,
  interview: MessagesSquare,
  docs: FileCheck2,
} as const;

const statusStyles = {
  healthy: "success",
  warning: "warning",
  critical: "danger",
} as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div className="flex flex-col gap-1">
        <h1 className="font-display text-2xl font-bold tracking-tight">
          Welcome back, <span className="text-gradient-brand">Rehman</span> 👋
        </h1>
        <p className="text-sm text-muted-foreground">
          Here's the health of your engineering universe today.
        </p>
      </div>

      {/* Stat cards */}
      <motion.div variants={container} initial="hidden" animate="show" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STAT_CARDS.map((s) => (
          <motion.div key={s.label} variants={item}>
            <Card className="group relative overflow-hidden transition-colors hover:border-white/20">
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand-500/10 blur-2xl transition-opacity group-hover:opacity-100" />
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/5">
                    <s.icon className="h-5 w-5 text-brand-400" />
                  </div>
                  <span className="flex items-center gap-1 text-xs text-emerald-400">
                    <TrendingUp className="h-3 w-3" />
                    {s.delta}
                  </span>
                </div>
                <div className="mt-4 font-display text-3xl font-bold">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Score rings */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {OVERVIEW_SCORES.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + i * 0.08 }}
          >
            <Card>
              <CardContent className="flex flex-col items-center p-6">
                <ScoreRing score={s.score} label={s.label} size={120} />
                <div className={cn("mt-3 flex items-center gap-1 text-xs", s.delta >= 0 ? "text-emerald-400" : "text-red-400")}>
                  {s.delta >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {s.delta >= 0 ? "+" : ""}
                  {s.delta} pts this month
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Quality Trend</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">Quality, security &amp; coverage over 12 weeks</p>
            </div>
            <div className="flex gap-3 text-xs">
              {[
                { c: "#818cf8", l: "Quality" },
                { c: "#22d3ee", l: "Security" },
                { c: "#34d399", l: "Coverage" },
              ].map((x) => (
                <span key={x.l} className="flex items-center gap-1.5 text-muted-foreground">
                  <span className="h-2 w-2 rounded-full" style={{ background: x.c }} />
                  {x.l}
                </span>
              ))}
            </div>
          </CardHeader>
          <CardContent>
            <TrendChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Language Split</CardTitle>
          </CardHeader>
          <CardContent>
            <LanguageDonut />
            <div className="mt-4 space-y-2">
              {LANGUAGE_SPLIT.map((l) => (
                <div key={l.name} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <span className="h-2.5 w-2.5 rounded-sm" style={{ background: l.color }} />
                    {l.name}
                  </span>
                  <span className="font-medium tabular-nums">{l.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Projects + activity */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Projects</CardTitle>
            <Link href="/dashboard/code-review" className="flex items-center gap-1 text-xs text-brand-400 hover:underline">
              View all <ArrowUpRight className="h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="px-6 py-3 font-medium">Project</th>
                    <th className="px-6 py-3 font-medium">Language</th>
                    <th className="px-6 py-3 font-medium">Quality</th>
                    <th className="px-6 py-3 font-medium">Issues</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {PROJECTS.map((p) => (
                    <tr key={p.name} className="border-b border-white/5 transition-colors last:border-0 hover:bg-white/[0.02]">
                      <td className="px-6 py-3.5">
                        <p className="font-medium">{p.name}</p>
                        <p className="font-mono text-[11px] text-muted-foreground">{p.repo}</p>
                      </td>
                      <td className="px-6 py-3.5 text-muted-foreground">{p.language}</td>
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-white/10">
                            <div className="h-full rounded-full bg-brand-gradient" style={{ width: `${p.quality}%` }} />
                          </div>
                          <span className="tabular-nums">{p.quality}</span>
                        </div>
                      </td>
                      <td className="px-6 py-3.5 tabular-nums text-muted-foreground">{p.issues}</td>
                      <td className="px-6 py-3.5">
                        <Badge variant={statusStyles[p.status]} className="capitalize">{p.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            {ACTIVITY.map((a, i) => {
              const Icon = ACTIVITY_ICONS[a.type];
              return (
                <div key={i} className="flex items-start gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-white/[0.03]">
                  <div className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/5">
                    <Icon className="h-4 w-4 text-brand-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm leading-tight">{a.action}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {a.target} · {a.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

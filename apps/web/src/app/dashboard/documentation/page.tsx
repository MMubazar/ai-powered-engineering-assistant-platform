"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, FileCode, BookOpen, Sparkles, Loader2, Download, Copy, Github, Check } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useSimulatedRun } from "@/hooks/use-simulated-run";
import { cn } from "@/lib/utils";

const STAGES = [
  { label: "Reading source & decorators…", duration: 900 },
  { label: "Extracting public surface…", duration: 1000 },
  { label: "Writing documentation…", duration: 1100 },
];

const DOC_TYPES = [
  { id: "readme", label: "README", icon: BookOpen, desc: "Project overview & quickstart" },
  { id: "api", label: "API Docs", icon: FileCode, desc: "Endpoint reference" },
  { id: "tech", label: "Technical Docs", icon: FileText, desc: "Architecture & internals" },
];

const README = `# DevPilot API

> Your personal AI engineering manager — analysis engine.

[![CI](https://img.shields.io/badge/CI-passing-success)]() [![Coverage](https://img.shields.io/badge/coverage-89%25-success)]()

## ✨ Features

- **Multi-model analysis** — Gemini, GPT & Claude behind one interface
- **Async job queue** — BullMQ + Redis for horizontal scale
- **Type-safe** — end-to-end TypeScript with strict mode

## 🚀 Quickstart

\`\`\`bash
pnpm install
pnpm dev          # starts NestJS on :4000
\`\`\`

## 🔧 Environment

| Variable        | Description              |
| --------------- | ------------------------ |
| \`MONGODB_URI\`   | Primary datastore        |
| \`REDIS_URL\`     | Queue & cache            |
| \`GEMINI_API_KEY\`| Default model provider   |

## 📦 Architecture

The service exposes a REST gateway that enqueues analysis jobs.
Workers fan out to AI providers and persist findings to MongoDB.`;

function MarkdownPreview({ content }: { content: string }) {
  const lines = content.split("\n");
  return (
    <div className="space-y-2 font-sans text-sm leading-relaxed">
      {lines.map((line, i) => {
        if (line.startsWith("# ")) return <h1 key={i} className="font-display text-2xl font-bold">{line.slice(2)}</h1>;
        if (line.startsWith("## ")) return <h2 key={i} className="mt-4 font-display text-lg font-semibold text-brand-300">{line.slice(3)}</h2>;
        if (line.startsWith("> ")) return <p key={i} className="border-l-2 border-brand-500/50 pl-3 italic text-muted-foreground">{line.slice(2)}</p>;
        if (line.startsWith("```")) return <div key={i} className={cn("font-mono text-xs text-muted-foreground", line.length > 3 && "mt-2")}>{line.length > 3 ? "" : ""}</div>;
        if (line.startsWith("|")) return <p key={i} className="font-mono text-xs text-muted-foreground">{line}</p>;
        if (line.startsWith("- ")) return <p key={i} className="flex gap-2 text-muted-foreground"><span className="text-brand-400">•</span>{line.slice(2)}</p>;
        if (line.startsWith("[![")) return <p key={i} className="flex gap-2 text-xs text-emerald-400">● CI passing &nbsp; ● 89% coverage</p>;
        if (line.startsWith("pnpm") || line.startsWith("```bash")) return null;
        if (line.trim() === "") return <div key={i} className="h-1" />;
        return <p key={i} className="text-foreground/80">{line}</p>;
      })}
    </div>
  );
}

export default function DocumentationPage() {
  const [docType, setDocType] = useState("readme");
  const [copied, setCopied] = useState(false);
  const run = useSimulatedRun(STAGES);

  const copy = () => {
    navigator.clipboard?.writeText(README);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <PageHeader
        icon={<FileText className="h-5 w-5 text-white" />}
        title="Documentation Generator"
        description="Generate polished READMEs, API references & technical docs from your source code."
      />

      <div className="grid gap-3 sm:grid-cols-3">
        {DOC_TYPES.map((d) => {
          const active = docType === d.id;
          return (
            <button
              key={d.id}
              onClick={() => setDocType(d.id)}
              className={cn(
                "flex items-center gap-3 rounded-xl border p-4 text-left transition-all",
                active ? "border-brand-500/40 bg-brand-500/[0.06]" : "border-white/10 bg-card/40 hover:border-white/20"
              )}
            >
              <div className={cn("grid h-10 w-10 place-items-center rounded-lg", active ? "bg-brand-gradient" : "border border-white/10 bg-white/5")}>
                <d.icon className={cn("h-5 w-5", active ? "text-white" : "text-brand-400")} />
              </div>
              <div>
                <p className="text-sm font-medium">{d.label}</p>
                <p className="text-xs text-muted-foreground">{d.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <div className="flex flex-1 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3">
          <Github className="h-4 w-4 text-muted-foreground" />
          <input defaultValue="github.com/acme/payments-api" className="w-full bg-transparent py-2.5 text-sm outline-none" />
        </div>
        {run.status === "done" ? (
          <Button variant="secondary" onClick={run.reset}>Regenerate</Button>
        ) : (
          <Button onClick={run.start} disabled={run.status === "running"}>
            {run.status === "running" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            Generate
          </Button>
        )}
      </div>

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
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <FileText className="h-3.5 w-3.5" /> README.md
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={copy}>
                    {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                    {copied ? "Copied" : "Copy"}
                  </Button>
                  <Button variant="secondary" size="sm"><Download className="h-4 w-4" /> Export .md</Button>
                  <Button variant="secondary" size="sm" className="hidden sm:inline-flex"><Github className="h-4 w-4" /> Push to repo</Button>
                </div>
              </div>
              <CardContent className="p-6">
                <MarkdownPreview content={README} />
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

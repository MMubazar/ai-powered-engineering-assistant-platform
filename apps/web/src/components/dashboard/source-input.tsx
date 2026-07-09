"use client";

import { useState } from "react";
import { Github, Upload, FileCode2, Sparkles, Loader2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { motion, AnimatePresence } from "framer-motion";
import type { RunStatus, RunStage } from "@/hooks/use-simulated-run";

const SAMPLE_SOURCE = `export async function getUser(id) {
  var query = "SELECT * FROM users WHERE id = " + id;
  console.log("fetching", query);
  const rows = [];
  for (const r of await db.all()) {
    rows.push(await db.query(query));
  }
  return rows == null ? [] : rows;
}`;

interface SourceInputProps {
  status: RunStatus;
  progress: number;
  stage?: RunStage;
  /** Receives the source/code the user provided so the caller can analyse it. */
  onRun: (source: string) => void;
  onReset: () => void;
  ctaLabel?: string;
  placeholderRepo?: string;
}

export function SourceInput({
  status,
  progress,
  stage,
  onRun,
  onReset,
  ctaLabel = "Run Analysis",
  placeholderRepo = "github.com/your-org/your-repo",
}: SourceInputProps) {
  const [repo, setRepo] = useState("");
  const [code, setCode] = useState(SAMPLE_SOURCE);

  if (status === "running") {
    return (
      <Card className="border-gradient">
        <CardContent className="p-8">
          <div className="flex items-center gap-3">
            <Loader2 className="h-5 w-5 animate-spin text-brand-400" />
            <div className="flex-1">
              <p className="font-medium">{stage?.label ?? "Analyzing…"}</p>
              <p className="text-sm text-muted-foreground">DevPilot is reading your code with multi-model AI</p>
            </div>
            <span className="font-display text-2xl font-bold tabular-nums">{progress}%</span>
          </div>
          <Progress value={progress} className="mt-5" />
          <div className="mt-4 flex flex-wrap gap-2">
            {["Parsing AST", "Gemini scan", "Claude review", "Ranking findings"].map((s) => (
              <span key={s} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-muted-foreground">
                {s}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6">
        <Tabs defaultValue="github">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <TabsList>
              <TabsTrigger value="github"><Github className="h-4 w-4" /> GitHub</TabsTrigger>
              <TabsTrigger value="upload"><Upload className="h-4 w-4" /> Upload ZIP</TabsTrigger>
              <TabsTrigger value="paste"><FileCode2 className="h-4 w-4" /> Paste Code</TabsTrigger>
            </TabsList>
            {status === "done" && (
              <Button variant="ghost" size="sm" onClick={onReset}>Run again</Button>
            )}
          </div>

          <TabsContent value="github">
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex flex-1 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3">
                <Github className="h-4 w-4 text-muted-foreground" />
                <input
                  value={repo}
                  onChange={(e) => setRepo(e.target.value)}
                  placeholder={placeholderRepo}
                  className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-muted-foreground/50"
                />
              </div>
              <Button onClick={() => onRun(SAMPLE_SOURCE)} className="group">
                <Sparkles className="h-4 w-4" /> {ctaLabel}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="upload">
            <div
              onClick={() => onRun(SAMPLE_SOURCE)}
              className="group flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-white/10 bg-white/[0.02] py-12 transition-colors hover:border-brand-500/40 hover:bg-brand-500/[0.03]"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/5 transition-transform group-hover:scale-110">
                <Upload className="h-5 w-5 text-brand-400" />
              </div>
              <p className="mt-3 text-sm font-medium">Drop your .zip here or click to browse</p>
              <p className="text-xs text-muted-foreground">Max 50MB · we never store your source</p>
            </div>
          </TabsContent>

          <TabsContent value="paste">
            <textarea
              placeholder="// Paste your source code here…"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="h-40 w-full resize-none rounded-xl border border-white/10 bg-[#0a0a0f] p-4 font-mono text-xs text-foreground/90 outline-none focus:border-brand-500/40"
            />
            <Button onClick={() => onRun(code)} className="mt-3">
              <Sparkles className="h-4 w-4" /> {ctaLabel}
            </Button>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

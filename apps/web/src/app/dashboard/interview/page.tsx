"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessagesSquare, Send, Sparkles, Bot, User, RotateCcw, BookOpen, TrendingUp, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScoreRing } from "@/components/ui/score-ring";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const STACKS = ["React", "Angular", "Node.js", "NestJS", "MongoDB", "JavaScript", "TypeScript"];
const LEVELS = ["Junior", "Mid-level", "Senior"];

const QUESTIONS: Record<string, string[]> = {
  default: [
    "Let's start simple — walk me through what happens, step by step, when a user types a URL and hits enter.",
    "How would you prevent unnecessary re-renders in a large component tree? Be specific about the tools you'd reach for.",
    "Describe a time you had to debug a memory leak. How did you find the root cause?",
    "Design a rate limiter for our public API. What data structure and storage would you use, and why?",
  ],
};

const FEEDBACKS = [
  "Good structure. You covered DNS and TCP — to go deeper, mention TLS handshake and how the browser builds the render tree.",
  "Solid. You named memoization and virtualization. A senior answer would also profile first before optimizing.",
  "Nice use of a real example. Quantifying the impact (e.g. 'heap grew 40MB/hr') would make it stronger.",
];

type Phase = "setup" | "interview" | "results";
interface Msg { role: "ai" | "user"; text: string }

export default function InterviewPage() {
  const [phase, setPhase] = useState<Phase>("setup");
  const [stack, setStack] = useState("React");
  const [level, setLevel] = useState("Senior");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [qIndex, setQIndex] = useState(0);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const questions = QUESTIONS.default;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const startInterview = () => {
    setPhase("interview");
    setMessages([{ role: "ai", text: `Great — a ${level} ${stack} interview. I'll ask 4 questions and score your answers. ${questions[0]}` }]);
    setQIndex(0);
  };

  const submitAnswer = () => {
    if (!input.trim()) return;
    const answer = input.trim();
    setInput("");
    setMessages((m) => [...m, { role: "user", text: answer }]);
    setTyping(true);

    setTimeout(() => {
      const isLast = qIndex >= questions.length - 1;
      const feedback = FEEDBACKS[qIndex] ?? "Thanks — noted.";
      setTyping(false);
      if (isLast) {
        setMessages((m) => [...m, { role: "ai", text: feedback + " That's the last question — generating your scorecard…" }]);
        setTimeout(() => setPhase("results"), 1400);
      } else {
        const next = questions[qIndex + 1];
        setMessages((m) => [...m, { role: "ai", text: `${feedback}\n\nNext: ${next}` }]);
        setQIndex((i) => i + 1);
      }
    }, 1400);
  };

  const reset = () => {
    setPhase("setup");
    setMessages([]);
    setQIndex(0);
    setInput("");
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader
        icon={<MessagesSquare className="h-5 w-5 text-white" />}
        title="AI Interview Simulator"
        description="Pick a stack, run a realistic technical interview, and get a scored breakdown with a study path."
        actions={phase !== "setup" ? <Button variant="secondary" onClick={reset}><RotateCcw className="h-4 w-4" /> New session</Button> : undefined}
      />

      {/* SETUP */}
      {phase === "setup" && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <Card>
            <CardHeader><CardTitle>Choose your stack</CardTitle></CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {STACKS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setStack(s)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                      stack === s ? "border-brand-500/50 bg-brand-500/15 text-brand-200" : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-white/20"
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Difficulty</CardTitle></CardHeader>
            <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-2">
                {LEVELS.map((l) => (
                  <button
                    key={l}
                    onClick={() => setLevel(l)}
                    className={cn(
                      "rounded-lg border px-4 py-2 text-sm font-medium transition-all",
                      level === l ? "border-brand-500/50 bg-brand-500/15 text-brand-200" : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-white/20"
                    )}
                  >
                    {l}
                  </button>
                ))}
              </div>
              <Button size="lg" onClick={startInterview}>
                <Sparkles className="h-4 w-4" /> Start Interview
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* INTERVIEW */}
      {phase === "interview" && (
        <Card className="flex h-[60vh] flex-col">
          <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
            <Badge>{stack}</Badge>
            <Badge variant="secondary">{level}</Badge>
            <span className="ml-auto text-xs text-muted-foreground">Question {Math.min(qIndex + 1, questions.length)} / {questions.length}</span>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={cn("flex gap-3", m.role === "user" && "flex-row-reverse")}>
                <div className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-lg", m.role === "ai" ? "bg-brand-gradient" : "border border-white/10 bg-white/5")}>
                  {m.role === "ai" ? <Bot className="h-4 w-4 text-white" /> : <User className="h-4 w-4 text-muted-foreground" />}
                </div>
                <div className={cn(
                  "max-w-[80%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                  m.role === "ai" ? "rounded-tl-sm bg-white/[0.05] text-foreground/90" : "rounded-tr-sm bg-brand-500/15 text-foreground"
                )}>
                  {m.text}
                </div>
              </motion.div>
            ))}
            {typing && (
              <div className="flex gap-3">
                <div className="grid h-8 w-8 place-items-center rounded-lg bg-brand-gradient"><Bot className="h-4 w-4 text-white" /></div>
                <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-white/[0.05] px-4 py-3">
                  {[0, 1, 2].map((d) => (
                    <motion.span key={d} className="h-1.5 w-1.5 rounded-full bg-muted-foreground" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: d * 0.2 }} />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-white/10 p-3">
            <div className="flex items-end gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submitAnswer(); } }}
                placeholder="Type your answer… (Enter to send)"
                rows={2}
                disabled={typing}
                className="flex-1 resize-none rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm outline-none focus:border-brand-500/40 disabled:opacity-50"
              />
              <Button size="icon" className="h-11 w-11" onClick={submitAnswer} disabled={typing || !input.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* RESULTS */}
      {phase === "results" && (
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="grid gap-4 lg:grid-cols-[auto_1fr]">
            <Card>
              <CardContent className="flex flex-col items-center p-8">
                <ScoreRing score={84} label="Interview" size={150} stroke={12} />
                <Badge variant="success" className="mt-3">Strong hire signal</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Competency Breakdown</CardTitle></CardHeader>
              <CardContent className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {[
                  { l: "Fundamentals", v: 90 },
                  { l: "Problem Solving", v: 82 },
                  { l: "System Design", v: 68 },
                  { l: "Communication", v: 88 },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="mb-1.5 flex justify-between text-sm"><span className="text-muted-foreground">{s.l}</span><span className="font-medium">{s.v}</span></div>
                    <Progress value={s.v} />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><TrendingUp className="h-4 w-4 text-brand-400" /> Weak Areas</CardTitle></CardHeader>
              <CardContent className="space-y-2.5">
                {["System design depth — practice capacity estimation & trade-offs", "Profiling before optimizing — measure, don't guess", "Edge-case handling in concurrent code"].map((w) => (
                  <div key={w} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" /> {w}
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><BookOpen className="h-4 w-4 text-brand-400" /> Suggested Learning Path</CardTitle></CardHeader>
              <CardContent className="space-y-2.5">
                {["Grokking the System Design Interview", "Build a rate limiter with Redis (hands-on)", "Chrome DevTools performance profiling deep-dive"].map((step, i) => (
                  <div key={step} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2.5 text-sm">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-gradient text-xs font-bold text-white">{i + 1}</span>
                    <span className="text-foreground/90">{step}</span>
                    <CheckCircle2 className="ml-auto h-4 w-4 text-muted-foreground/40" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center">
            <Button size="lg" onClick={reset}><RotateCcw className="h-4 w-4" /> Run another interview</Button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

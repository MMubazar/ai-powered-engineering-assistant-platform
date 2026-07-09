"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Network,
  Sparkles,
  Loader2,
  Globe,
  Server,
  Database,
  Boxes,
  Cloud,
  KeyRound,
  Layers,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { useSimulatedRun } from "@/hooks/use-simulated-run";

const STAGES = [
  { label: "Mapping module graph…", duration: 1000 },
  { label: "Inferring service boundaries…", duration: 1100 },
  { label: "Extracting data relations…", duration: 1000 },
  { label: "Rendering diagrams…", duration: 900 },
];

interface Node {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  icon: typeof Server;
  color: string;
}

const NODES: Node[] = [
  { id: "client", label: "Web Client", sub: "Next.js 15", x: 50, y: 8, icon: Globe, color: "#818cf8" },
  { id: "gw", label: "API Gateway", sub: "NestJS", x: 50, y: 34, icon: Server, color: "#22d3ee" },
  { id: "auth", label: "Auth Service", sub: "JWT · OAuth", x: 18, y: 60, icon: KeyRound, color: "#34d399" },
  { id: "core", label: "Analysis Engine", sub: "BullMQ workers", x: 50, y: 60, icon: Boxes, color: "#a78bfa" },
  { id: "ai", label: "AI Providers", sub: "Gemini · GPT · Claude", x: 82, y: 60, icon: Cloud, color: "#f472b6" },
  { id: "db", label: "MongoDB", sub: "Primary store", x: 32, y: 88, icon: Database, color: "#fbbf24" },
  { id: "cache", label: "Redis", sub: "Cache · Queue", x: 68, y: 88, icon: Layers, color: "#fb923c" },
];

const EDGES: [string, string][] = [
  ["client", "gw"], ["gw", "auth"], ["gw", "core"], ["core", "ai"],
  ["auth", "db"], ["core", "db"], ["core", "cache"], ["gw", "cache"],
];

function SystemDiagram() {
  const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
  return (
    <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0f]/60">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        {EDGES.map(([a, b], i) => {
          const na = byId[a], nb = byId[b];
          return (
            <g key={i}>
              <line x1={na.x} y1={na.y} x2={nb.x} y2={nb.y} stroke="rgba(255,255,255,0.12)" strokeWidth={0.4} />
              <motion.circle
                r={0.7}
                fill="#818cf8"
                initial={{ offsetDistance: "0%" }}
                animate={{ cx: [na.x, nb.x], cy: [na.y, nb.y] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }}
              />
            </g>
          );
        })}
      </svg>
      {NODES.map((n, i) => (
        <motion.div
          key={n.id}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1, type: "spring", stiffness: 200, damping: 18 }}
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
        >
          <div className="flex w-32 items-center gap-2 rounded-xl border border-white/10 bg-card/80 px-2.5 py-2 backdrop-blur-xl shadow-card">
            <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg" style={{ background: `${n.color}22` }}>
              <n.icon className="h-4 w-4" style={{ color: n.color }} />
            </div>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold leading-tight">{n.label}</p>
              <p className="truncate text-[9px] text-muted-foreground">{n.sub}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

const ENTITIES = [
  { name: "User", fields: ["_id: ObjectId", "email: string", "plan: enum", "createdAt: Date"], rel: "1 — ∞ Project" },
  { name: "Project", fields: ["_id: ObjectId", "ownerId: ref<User>", "repoUrl: string", "language: string"], rel: "1 — ∞ Analysis" },
  { name: "Analysis", fields: ["_id: ObjectId", "projectId: ref<Project>", "score: number", "findings: Finding[]"], rel: "∞ — 1 Project" },
];

const APIS = [
  { method: "POST", path: "/api/v1/analyses", desc: "Queue a new code analysis job", color: "text-emerald-400" },
  { method: "GET", path: "/api/v1/analyses/:id", desc: "Stream analysis status & results", color: "text-brand-400" },
  { method: "POST", path: "/api/v1/architecture", desc: "Generate system design diagram", color: "text-emerald-400" },
  { method: "POST", path: "/api/v1/auth/refresh", desc: "Rotate JWT access token", color: "text-emerald-400" },
  { method: "GET", path: "/api/v1/projects", desc: "List workspace projects", color: "text-brand-400" },
];

export default function ArchitecturePage() {
  const run = useSimulatedRun(STAGES);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <PageHeader
        icon={<Network className="h-5 w-5 text-white" />}
        title="Architecture Analyzer"
        description="Reverse-engineer system design, component flow, data relations & API structure from your code."
        actions={
          run.status === "idle" ? (
            <Button onClick={run.start}>
              <Sparkles className="h-4 w-4" /> Generate Diagram
            </Button>
          ) : run.status === "done" ? (
            <Button variant="secondary" onClick={run.reset}>Regenerate</Button>
          ) : null
        }
      />

      {run.status === "running" && (
        <Card className="border-gradient">
          <CardContent className="p-8">
            <div className="flex items-center gap-3">
              <Loader2 className="h-5 w-5 animate-spin text-brand-400" />
              <p className="flex-1 font-medium">{run.stage?.label}</p>
              <span className="font-display text-2xl font-bold tabular-nums">{run.progress}%</span>
            </div>
            <Progress value={run.progress} className="mt-5" />
          </CardContent>
        </Card>
      )}

      {run.status === "idle" && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-20 text-center">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-gradient shadow-glow">
              <Network className="h-7 w-7 text-white" />
            </div>
            <p className="mt-4 font-display text-lg font-semibold">No diagram yet</p>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Generate a live system design from your repository — services, data flow, database relations and API surface.
            </p>
            <Button className="mt-5" onClick={run.start}><Sparkles className="h-4 w-4" /> Generate Diagram</Button>
          </CardContent>
        </Card>
      )}

      <AnimatePresence>
        {run.status === "done" && (
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <Tabs defaultValue="system">
              <TabsList>
                <TabsTrigger value="system">System Design</TabsTrigger>
                <TabsTrigger value="db">DB Relations</TabsTrigger>
                <TabsTrigger value="api">API Structure</TabsTrigger>
              </TabsList>

              <TabsContent value="system">
                <Card>
                  <CardHeader className="flex-row items-center justify-between">
                    <CardTitle>System Architecture</CardTitle>
                    <Badge variant="success">7 services detected</Badge>
                  </CardHeader>
                  <CardContent>
                    <SystemDiagram />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="db">
                <div className="grid gap-4 md:grid-cols-3">
                  {ENTITIES.map((e, i) => (
                    <motion.div key={e.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                      <Card>
                        <div className="rounded-t-2xl border-b border-white/10 bg-brand-gradient/10 px-5 py-3">
                          <p className="font-display font-semibold text-brand-300">{e.name}</p>
                        </div>
                        <CardContent className="space-y-1.5 p-5">
                          {e.fields.map((f) => (
                            <p key={f} className="font-mono text-[11px] text-muted-foreground">{f}</p>
                          ))}
                          <p className="mt-3 border-t border-white/10 pt-3 text-[11px] text-brand-400">{e.rel}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="api">
                <Card>
                  <CardContent className="divide-y divide-white/5 p-0">
                    {APIS.map((a, i) => (
                      <motion.div key={a.path} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }} className="flex items-center gap-4 px-5 py-3.5">
                        <span className={`w-12 font-mono text-xs font-bold ${a.color}`}>{a.method}</span>
                        <code className="font-mono text-sm text-foreground/90">{a.path}</code>
                        <span className="ml-auto hidden text-xs text-muted-foreground sm:block">{a.desc}</span>
                      </motion.div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

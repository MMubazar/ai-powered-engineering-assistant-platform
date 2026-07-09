"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, type PointerEvent } from "react";
import { Activity, ShieldCheck, GitBranch, Cpu, CheckCircle2, AlertTriangle } from "lucide-react";

const sparkline = [38, 42, 40, 55, 50, 64, 60, 72, 78, 74, 88, 92];

function MiniBars() {
  return (
    <div className="flex h-16 items-end gap-1">
      {sparkline.map((v, i) => (
        <motion.div
          key={i}
          className="flex-1 rounded-sm bg-gradient-to-t from-brand-600/40 to-brand-400"
          initial={{ height: 0 }}
          animate={{ height: `${v}%` }}
          transition={{ delay: 0.6 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
    </div>
  );
}

function FloatingCard({
  className,
  children,
  delay = 0,
}: {
  className?: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{ transform: "translateZ(60px)" }}
      className={className}
    >
      <div className="animate-float-slow glass-strong rounded-2xl p-3.5 shadow-card">{children}</div>
    </motion.div>
  );
}

export function HeroDashboard() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });

  function handleMove(e: PointerEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function handleLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div className="perspective relative mx-auto w-full max-w-4xl" ref={ref} onPointerMove={handleMove} onPointerLeave={handleLeave}>
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative">
        {/* Main dashboard panel */}
        <div className="border-gradient relative overflow-hidden rounded-3xl shadow-glow-lg">
          <div className="glass-strong">
            {/* Top bar */}
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-400/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              </div>
              <div className="ml-3 flex items-center gap-2 rounded-lg bg-white/5 px-3 py-1 text-xs text-muted-foreground">
                <GitBranch className="h-3 w-3" />
                devpilot/api · main
              </div>
              <div className="ml-auto flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] text-emerald-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Analysis live
              </div>
            </div>

            {/* Body */}
            <div className="grid grid-cols-3 gap-4 p-5">
              {/* Score cards */}
              <div className="col-span-1 space-y-3">
                {[
                  { label: "Code Quality", value: 92, icon: Activity, color: "text-emerald-400" },
                  { label: "Security", value: 88, icon: ShieldCheck, color: "text-brand-400" },
                  { label: "Architecture", value: 81, icon: Cpu, color: "text-violet-400" },
                ].map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.12 }}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                  >
                    <div className="flex items-center justify-between">
                      <s.icon className={`h-4 w-4 ${s.color}`} />
                      <span className="font-display text-lg font-bold tabular-nums">{s.value}</span>
                    </div>
                    <p className="mt-1 text-[11px] text-muted-foreground">{s.label}</p>
                    <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full rounded-full bg-brand-gradient"
                        initial={{ width: 0 }}
                        animate={{ width: `${s.value}%` }}
                        transition={{ delay: 0.6 + i * 0.12, duration: 1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Chart + issues */}
              <div className="col-span-2 space-y-4">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-xs font-medium text-muted-foreground">Quality trend · 12 weeks</p>
                    <span className="text-xs text-emerald-400">▲ 18%</span>
                  </div>
                  <MiniBars />
                </div>
                <div className="space-y-2">
                  {[
                    { t: "SQL injection in auth.service.ts", s: "fixed", icon: CheckCircle2, c: "text-emerald-400" },
                    { t: "N+1 query in projects.repo.ts", s: "high", icon: AlertTriangle, c: "text-amber-400" },
                  ].map((issue, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 + i * 0.15 }}
                      className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5"
                    >
                      <issue.icon className={`h-4 w-4 shrink-0 ${issue.c}`} />
                      <span className="truncate font-mono text-[11px] text-foreground/90">{issue.t}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating accent cards */}
        <FloatingCard className="absolute -left-10 top-24 hidden lg:block" delay={1.1}>
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-500/15">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <p className="font-display text-sm font-bold">+47 fixes</p>
              <p className="text-[10px] text-muted-foreground">applied this week</p>
            </div>
          </div>
        </FloatingCard>

        <FloatingCard className="absolute -right-8 top-10 hidden lg:block" delay={1.3}>
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500/15">
              <Cpu className="h-5 w-5 text-brand-400" />
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground">Model</p>
              <p className="font-display text-sm font-bold">Gemini · Claude</p>
            </div>
          </div>
        </FloatingCard>

        <FloatingCard className="absolute -bottom-8 right-16 hidden lg:block" delay={1.5}>
          <div className="flex items-center gap-3">
            <div className="font-display text-2xl font-bold text-gradient-brand">A+</div>
            <div>
              <p className="text-[10px] text-muted-foreground">Overall grade</p>
              <p className="text-xs font-medium">Production ready</p>
            </div>
          </div>
        </FloatingCard>
      </motion.div>
    </div>
  );
}

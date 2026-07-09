"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Layered animated background: drifting gradient orbs + grid + floating particles.
 * Pure CSS/SVG + Framer Motion — no canvas, keeps it lightweight and SSR-safe.
 */
export function AuroraBackground({ className }: { className?: string }) {
  // Deterministic particle positions (avoids hydration mismatch from Math.random on SSR)
  const particles = Array.from({ length: 28 }, (_, i) => ({
    left: (i * 37) % 100,
    top: (i * 53) % 100,
    size: 1 + (i % 3),
    delay: (i % 7) * 0.6,
    duration: 6 + (i % 5) * 2,
  }));

  return (
    <div className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      {/* Grid */}
      <div className="absolute inset-0 bg-grid mask-radial-faded opacity-60" />

      {/* Drifting orbs */}
      <motion.div
        className="absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full bg-brand-600/30 blur-[120px]"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-0 top-20 h-[26rem] w-[26rem] rounded-full bg-violet-600/25 blur-[120px]"
        animate={{ x: [0, -50, 0], y: [0, 60, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-1/3 top-40 h-[24rem] w-[24rem] rounded-full bg-cyan-500/15 blur-[140px]"
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating particles */}
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-white/40"
          style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size }}
          animate={{ y: [0, -30, 0], opacity: [0.1, 0.6, 0.1] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { Upload, ScanSearch, Network, Sparkles, Rocket, ArrowRight } from "lucide-react";
import { SectionHeading } from "./section-heading";

const STEPS = [
  { title: "Upload Project", desc: "Connect a repo, drop a ZIP, or paste source code.", Icon: Upload, color: "from-brand-500 to-violet-500" },
  { title: "AI Analysis", desc: "Multi-model deep scan across quality, security & perf.", Icon: ScanSearch, color: "from-violet-500 to-fuchsia-500" },
  { title: "Architecture Review", desc: "System design, data flow & API surface extracted.", Icon: Network, color: "from-fuchsia-500 to-pink-500" },
  { title: "Optimization", desc: "Prioritized, mergeable fix suggestions with diffs.", Icon: Sparkles, color: "from-cyan-500 to-sky-500" },
  { title: "Improved Software", desc: "Ship cleaner, safer, faster — with confidence.", Icon: Rocket, color: "from-emerald-500 to-teal-500" },
];

export function Workflow() {
  return (
    <section id="workflow" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-grid mask-b-faded opacity-30" />
      <div className="container">
        <SectionHeading
          eyebrow="How it works"
          title={<>From messy repo to <span className="text-gradient-brand">production-ready</span></>}
          subtitle="A single pipeline that takes your code from raw to refined in minutes, not sprints."
        />

        <div className="relative mt-20">
          {/* Connecting line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/10 to-transparent lg:block" />

          <div className="flex flex-col gap-6 lg:gap-2">
            {STEPS.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex items-center gap-6 lg:w-1/2 ${
                    isLeft ? "lg:self-start lg:pr-12 lg:text-right" : "lg:self-end lg:flex-row-reverse lg:pl-12 lg:text-left"
                  }`}
                >
                  {/* Node */}
                  <div className="relative shrink-0">
                    <div className={`grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br ${step.color} shadow-glow`}>
                      <step.Icon className="h-7 w-7 text-white" />
                    </div>
                    <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full border border-white/20 bg-background text-xs font-bold text-white">
                      {i + 1}
                    </span>
                  </div>

                  <div className={`flex-1 rounded-2xl border border-white/10 bg-card/40 p-5 backdrop-blur-xl ${isLeft ? "lg:text-right" : ""}`}>
                    <h3 className="font-display text-lg font-semibold">{step.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{step.desc}</p>
                  </div>

                  {i < STEPS.length - 1 && (
                    <ArrowRight className="absolute -bottom-4 left-8 h-5 w-5 rotate-90 text-white/20 lg:hidden" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

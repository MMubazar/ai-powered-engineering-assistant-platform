"use client";

import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { FEATURES, type Feature } from "@/lib/site";
import { cn } from "@/lib/utils";

function FeatureCard({ feature, className }: { feature: Feature; className?: string }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const Icon = feature.icon;

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  }

  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(99,102,241,0.12), transparent 70%)`;

  return (
    <RevealItem className={className}>
      <div
        onMouseMove={onMove}
        className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-card/40 p-6 backdrop-blur-xl transition-all duration-300 hover:border-white/20"
      >
        {/* Spotlight */}
        <motion.div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: spotlight }} />

        <div className="relative">
          <div className={cn("mb-5 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br text-white shadow-glow transition-transform duration-300 group-hover:scale-110", feature.gradient)}>
            <Icon className="h-6 w-6" />
          </div>

          <div className="flex items-center gap-2">
            <h3 className="font-display text-lg font-semibold">{feature.title}</h3>
            <ArrowUpRight className="h-4 w-4 -translate-x-1 text-muted-foreground opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
          </div>
          <p className="mt-1 text-sm font-medium text-brand-300">{feature.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>

          <ul className="mt-5 grid grid-cols-2 gap-2">
            {feature.bullets.map((b) => (
              <li key={b} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Check className="h-3.5 w-3.5 shrink-0 text-brand-400" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </RevealItem>
  );
}

export function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Six tools, one cockpit"
          title={<>Everything you need to <span className="text-gradient-brand">engineer better</span></>}
          subtitle="From code review to interview prep — DevPilot is the AI co-pilot for your entire engineering workflow."
        />

        <RevealGroup className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <FeatureCard key={f.slug} feature={f} />
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

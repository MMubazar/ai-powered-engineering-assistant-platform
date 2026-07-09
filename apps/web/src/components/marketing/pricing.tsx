"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Button } from "@/components/ui/button";
import { PRICING } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Pricing"
          title={<>Simple pricing that <span className="text-gradient-brand">scales with you</span></>}
          subtitle="Start free. Upgrade when you're ready. Cancel anytime — no questions asked."
        />

        <div className="mx-auto mt-16 grid max-w-5xl items-stretch gap-6 lg:grid-cols-3">
          {PRICING.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "relative flex flex-col rounded-3xl border p-7 backdrop-blur-xl",
                tier.popular
                  ? "border-gradient scale-[1.02] shadow-glow-lg"
                  : "border-white/10 bg-card/40"
              )}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-brand-gradient px-3 py-1 text-xs font-semibold text-white shadow-glow">
                  <Sparkles className="h-3 w-3" /> Most popular
                </div>
              )}

              <h3 className="font-display text-lg font-semibold">{tier.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{tier.description}</p>

              <div className="mt-5 flex items-baseline gap-1">
                <span className="font-display text-5xl font-bold">${tier.price}</span>
                <span className="text-sm text-muted-foreground">/{tier.period}</span>
              </div>

              <Button asChild variant={tier.popular ? "default" : "secondary"} className="mt-6 w-full">
                <Link href="/dashboard">{tier.cta}</Link>
              </Button>

              <ul className="mt-7 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <span className={cn("mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full", tier.popular ? "bg-brand-500/20" : "bg-white/10")}>
                      <Check className="h-3 w-3 text-brand-400" />
                    </span>
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

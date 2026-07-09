"use client";

import { Star } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { TESTIMONIALS } from "@/lib/site";

function TestimonialCard({ t }: { t: (typeof TESTIMONIALS)[number] }) {
  return (
    <figure className="w-[340px] shrink-0 rounded-2xl border border-white/10 bg-card/50 p-6 backdrop-blur-xl">
      <div className="flex gap-0.5 text-amber-400">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <blockquote className="mt-4 text-sm leading-relaxed text-foreground/90">“{t.quote}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-brand-gradient text-sm font-semibold text-white">
          {t.avatar}
        </div>
        <div>
          <p className="text-sm font-semibold">{t.name}</p>
          <p className="text-xs text-muted-foreground">{t.role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const row = [...TESTIMONIALS, ...TESTIMONIALS];
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Loved by engineers"
          title={<>Trusted by developers at <span className="text-gradient-brand">top companies</span></>}
          subtitle="From staff engineers to indie hackers — DevPilot earns its place in the toolchain."
        />
      </div>

      {/* Marquee */}
      <div className="relative mt-16 flex flex-col gap-5">
        <div className="group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex shrink-0 animate-marquee gap-5 pr-5 group-hover:[animation-play-state:paused]">
            {row.map((t, i) => (
              <TestimonialCard key={i} t={t} />
            ))}
          </div>
        </div>
        <div className="group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex shrink-0 animate-marquee gap-5 pr-5 [animation-direction:reverse] group-hover:[animation-play-state:paused]">
            {row.reverse().map((t, i) => (
              <TestimonialCard key={i} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="relative py-24">
      <div className="container">
        <Reveal>
          <div className="border-gradient relative overflow-hidden rounded-3xl px-8 py-16 text-center shadow-glow-lg sm:px-16">
            <div className="absolute inset-0 -z-10 bg-radial-glow" />
            <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-brand-600/30 blur-[100px]" />
            <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-violet-600/25 blur-[100px]" />

            <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Ready to ship like a <span className="text-gradient-brand">senior engineer?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-balance text-lg text-muted-foreground">
              Join 18,500+ developers using DevPilot to write better code, design better systems, and land better roles.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" asChild className="group">
                <Link href="/dashboard">
                  Start Free Analysis
                  <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#pricing">View pricing</Link>
              </Button>
            </div>
            <p className="mt-5 text-sm text-muted-foreground">No credit card required · Free forever plan</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

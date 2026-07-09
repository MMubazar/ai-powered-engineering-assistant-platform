"use client";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "./section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQS } from "@/lib/site";

export function FAQ() {
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="FAQ"
          title={<>Questions, <span className="text-gradient-brand">answered</span></>}
          subtitle="Everything you need to know about DevPilot. Can't find it? Reach out — we reply fast."
        />

        <Reveal className="mx-auto mt-14 max-w-3xl">
          <Accordion type="single" collapsible className="space-y-3" defaultValue="item-0">
            {FAQS.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

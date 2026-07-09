import { AuroraBackground } from "@/components/marketing/aurora-background";
import { Hero } from "@/components/marketing/hero";
import { Features } from "@/components/marketing/features";
import { Workflow } from "@/components/marketing/workflow";
import { Testimonials } from "@/components/marketing/testimonials";
import { Pricing } from "@/components/marketing/pricing";
import { FAQ } from "@/components/marketing/faq";
import { CTA } from "@/components/marketing/cta";

export default function LandingPage() {
  return (
    <>
      <div className="relative">
        <AuroraBackground />
        <Hero />
      </div>
      <Features />
      <Workflow />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
    </>
  );
}

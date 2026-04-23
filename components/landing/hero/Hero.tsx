import { FeatureHighlightGrid } from "@/components/landing/hero/FeatureHighlightGrid";
import { HeroBackground } from "@/components/landing/hero/HeroBackground";
import { HeroMainGrid } from "@/components/landing/hero/HeroMainGrid";
import { PlansCtaSection } from "@/components/landing/hero/PlansCtaSection";

export function Hero() {
  return (
    <section
      className="relative flex flex-1 flex-col overflow-hidden border-b border-white/[0.06] bg-black"
      aria-labelledby="hero-title"
    >
      <HeroBackground />
      <HeroMainGrid />
      <div
        className="relative border-t border-white/[0.06] bg-black/40"
        id="repertorios"
      >
        <FeatureHighlightGrid />
        <PlansCtaSection />
      </div>
    </section>
  );
}

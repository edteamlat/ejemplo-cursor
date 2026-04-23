/* Creado: 2026-04-23 22:38:37 +0000 | Ultima modificacion: 2026-04-23 22:43:08 +0000 */
import { FeatureHighlightGrid } from "@/components/landing/hero/FeatureHighlightGrid";
import { HeroBackground } from "@/components/landing/hero/HeroBackground";
import { HeroMainGrid } from "@/components/landing/hero/HeroMainGrid";
import { PlansCtaSection } from "@/components/landing/hero/PlansCtaSection";

export function Hero() {
  return (
    <section
      className="relative flex flex-1 flex-col overflow-hidden border-b border-slate-200/80 bg-transparent"
      aria-labelledby="hero-title"
    >
      <HeroBackground />
      <HeroMainGrid />
      <div
        className="relative border-t border-slate-200/80 bg-white/50"
        id="repertorios"
      >
        <FeatureHighlightGrid />
        <PlansCtaSection />
      </div>
    </section>
  );
}

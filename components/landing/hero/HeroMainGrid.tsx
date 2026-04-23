import { HeroCopy } from "@/components/landing/hero/HeroCopy";
import { HeroDemoPreview } from "@/components/landing/hero/HeroDemoPreview";

export function HeroMainGrid() {
  return (
    <div className="relative mx-auto grid max-w-6xl flex-1 gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-8 lg:py-24">
      <HeroCopy />
      <div
        className="relative mx-auto w-full max-w-md lg:max-w-none"
        id="cancionero"
      >
        <HeroDemoPreview />
      </div>
    </div>
  );
}

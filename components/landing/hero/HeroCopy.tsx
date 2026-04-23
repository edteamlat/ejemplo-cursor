import { LaunchCountdown } from "@/components/landing/hero/LaunchCountdown";
import {
  ArrowRight,
  Cloud,
  ListMusic,
  Sparkles,
  Volume2,
} from "lucide-react";

export function HeroCopy() {
  return (
    <div className="flex flex-col gap-8">
      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300">
        <Sparkles className="h-3.5 w-3.5 text-zinc-400" aria-hidden />
        Cancionero colaborativo en la nube
      </div>
      <LaunchCountdown />
      <h1
        id="hero-title"
        className="text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]"
      >
        Tu música,{" "}
        <span className="bg-gradient-to-b from-white via-white to-zinc-500 bg-clip-text font-semibold text-transparent">
          siempre a la mano
        </span>
      </h1>
      <p className="max-w-xl text-lg leading-relaxed text-zinc-400">
        Organiza letras, acordes y partituras en un solo lugar. Sincroniza con
        tu grupo, ensaya sin papel y comparte repertorios con quien quieras.
      </p>
      <div
        id="comenzar"
        className="scroll-mt-28 flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <a
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-black transition hover:bg-zinc-200 sm:h-12 sm:text-base"
          href="#planes"
        >
          Crear cuenta gratis
          <ArrowRight className="h-5 w-5" aria-hidden />
        </a>
        <a
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/15 bg-transparent px-6 text-sm font-medium text-white transition hover:bg-white/[0.06] sm:h-12 sm:text-base"
          href="#demo"
        >
          <Volume2 className="h-5 w-5 text-zinc-400" aria-hidden />
          Ver demostración
        </a>
      </div>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-500">
        <li className="flex items-center gap-2">
          <ListMusic className="h-4 w-4 text-zinc-500" aria-hidden />
          Acordes y letras con transposición
        </li>
        <li className="flex items-center gap-2">
          <Cloud className="h-4 w-4 text-zinc-500" aria-hidden />
          Sincronización en tiempo real
        </li>
      </ul>
    </div>
  );
}

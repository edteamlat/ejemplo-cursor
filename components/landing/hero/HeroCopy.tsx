import { LaunchCountdown } from "@/components/landing/hero/LaunchCountdown";
import { shadowsIntoLight } from "@/lib/fonts";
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
      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/5 px-3 py-1.5 text-xs font-medium text-amber-200/90">
        <Sparkles className="h-3.5 w-3.5 text-amber-400" aria-hidden />
        Cancionero colaborativo en la nube
      </div>
      <LaunchCountdown />
      <h1
        id="hero-title"
        className={`${shadowsIntoLight.className} text-[42px] font-bold leading-[1.1] tracking-tight text-zinc-50`}
      >
        Tu música,{" "}
        <span className="bg-gradient-to-r from-amber-100 via-amber-300 to-orange-300 bg-clip-text font-extrabold text-transparent">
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
          className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-[#fe0000] px-6 text-base font-semibold text-white shadow-[0px_20px_25px_0px_rgba(254,154,0,0.25),0px_8px_10px_0px_rgba(254,154,0,0.25)] transition hover:bg-[#ff1a1a]"
          href="#planes"
        >
          Crear cuenta gratis
          <ArrowRight className="h-5 w-5" aria-hidden />
        </a>
        <a
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/50 px-6 text-base font-medium text-zinc-200 backdrop-blur transition hover:border-amber-500/40 hover:bg-zinc-800/80"
          href="#demo"
        >
          <Volume2 className="h-5 w-5 text-amber-400" aria-hidden />
          Ver demostración
        </a>
      </div>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-500">
        <li className="flex items-center gap-2">
          <ListMusic className="h-4 w-4 text-amber-500/80" aria-hidden />
          Acordes y letras con transposición
        </li>
        <li className="flex items-center gap-2">
          <Cloud className="h-4 w-4 text-amber-500/80" aria-hidden />
          Sincronización en tiempo real
        </li>
      </ul>
    </div>
  );
}

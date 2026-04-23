/* Creado: 2026-04-23 22:38:37 +0000 | Ultima modificacion: 2026-04-23 22:43:08 +0000 */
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
      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700">
        <Sparkles className="h-3.5 w-3.5 text-amber-500" aria-hidden />
        Cancionero colaborativo en la nube
      </div>
      <LaunchCountdown />
      <h1
        id="hero-title"
        className="text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]"
      >
        Tu música,{" "}
        <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-sky-600 bg-clip-text font-semibold text-transparent">
          siempre a la mano
        </span>
      </h1>
      <p className="max-w-xl text-lg leading-relaxed text-slate-600">
        Organiza letras, acordes y partituras en un solo lugar. Sincroniza con
        tu grupo, ensaya sin papel y comparte repertorios con quien quieras.
      </p>
      <div
        id="comenzar"
        className="scroll-mt-28 flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <a
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-slate-950 px-6 text-sm font-medium text-white transition hover:bg-slate-800 sm:h-12 sm:text-base"
          href="#planes"
        >
          Crear cuenta gratis
          <ArrowRight className="h-5 w-5" aria-hidden />
        </a>
        <a
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 sm:h-12 sm:text-base"
          href="#demo"
        >
          <Volume2 className="h-5 w-5 text-slate-400" aria-hidden />
          Ver demostración
        </a>
      </div>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500">
        <li className="flex items-center gap-2">
          <ListMusic className="h-4 w-4 text-amber-500" aria-hidden />
          Acordes y letras con transposición
        </li>
        <li className="flex items-center gap-2">
          <Cloud className="h-4 w-4 text-sky-500" aria-hidden />
          Sincronización en tiempo real
        </li>
      </ul>
    </div>
  );
}

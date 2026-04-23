import { ArrowRight, Check, Zap } from "lucide-react";

import { PLANS_BULLETS } from "@/lib/landing/landing-content";

export function PlansCtaSection() {
  return (
    <div
      id="planes"
      className="scroll-mt-20 border-t border-amber-500/15 bg-gradient-to-b from-zinc-900/90 via-zinc-950 to-zinc-950"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
          <div className="flex flex-col justify-center">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <Zap className="h-3.5 w-3.5" aria-hidden />
              Ahora, no en el próximo ensayo
            </p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-zinc-50 sm:text-4xl">
              Sigue chateando letras en el móvil, o pasa a{" "}
              <span className="text-amber-300">controlar de verdad</span> tu
              repertorio.
            </h2>
            <p className="mt-4 text-lg font-medium text-zinc-300">
              Partitura no es otra app más: es dónde tu grupo deja de perder
              versiones, acordes mal copiados y “el PDF que no era”.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-zinc-400">
              {PLANS_BULLETS.map((line) => (
                <li key={line} className="flex gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-amber-500/15 text-amber-400">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-center">
            <div className="relative overflow-hidden rounded-2xl border border-amber-500/20 bg-zinc-900/60 p-6 shadow-2xl shadow-black/40 sm:p-8">
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-amber-500/20 blur-2xl"
                aria-hidden
              />
              <p className="text-sm font-bold uppercase tracking-wide text-amber-200/90">
                Listo. Entra y empieza.
              </p>
              <p className="mt-2 text-2xl font-bold text-zinc-50 sm:text-3xl">
                Crea el cancionero hoy.{" "}
                <span className="text-zinc-400">Sin tarjeta. Sin comité.</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                No necesitas aprobar nada: sube tu first set, invita a tu gente y
                en el próximo ensayo ya están leyendo la misma versión.
              </p>
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <a
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 text-sm font-bold text-white transition hover:bg-amber-400 sm:flex-none"
                  href="#comenzar"
                >
                  Quiero Partitura ya
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
                <a
                  className="inline-flex h-12 flex-1 items-center justify-center rounded-xl border border-zinc-600 bg-zinc-950/50 px-5 text-sm font-semibold text-zinc-200 transition hover:border-amber-500/40 hover:bg-zinc-800/80"
                  href="#demo"
                >
                  Verlo en 30 s
                </a>
              </div>
              <p className="mt-4 text-center text-xs text-zinc-600">
                Si todavía dudas, mira el demo y luego vuelve: el registro sigue
                acá, esperándote.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

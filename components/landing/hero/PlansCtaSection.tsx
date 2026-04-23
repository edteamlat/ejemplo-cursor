import { ArrowRight, Check, Zap } from "lucide-react";

import { PLANS_BULLETS } from "@/lib/landing/landing-content";

export function PlansCtaSection() {
  return (
    <div
      id="planes"
      className="scroll-mt-20 border-t border-white/[0.06] bg-gradient-to-b from-black via-black to-zinc-950/80"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
          <div className="flex flex-col justify-center">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium uppercase tracking-wider text-zinc-400">
              <Zap className="h-3.5 w-3.5 text-zinc-500" aria-hidden />
              Ahora, no en el próximo ensayo
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              Sigue chateando letras en el móvil, o pasa a{" "}
              <span className="text-zinc-400">controlar de verdad</span> tu
              repertorio.
            </h2>
            <p className="mt-4 text-lg font-normal text-zinc-400">
              Partitura no es otra app más: es dónde tu grupo deja de perder
              versiones, acordes mal copiados y “el PDF que no era”.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-zinc-400">
              {PLANS_BULLETS.map((line) => (
                <li key={line} className="flex gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-center">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 shadow-[0_24px_80px_-28px_rgba(0,0,0,0.9)] sm:p-8">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_65%)] blur-2xl"
                aria-hidden
              />
              <p className="text-sm font-medium uppercase tracking-wide text-zinc-400">
                Listo. Entra y empieza.
              </p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Crea el cancionero hoy.{" "}
                <span className="text-zinc-500">Sin tarjeta. Sin comité.</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                No necesitas aprobar nada: sube tu first set, invita a tu gente y
                en el próximo ensayo ya están leyendo la misma versión.
              </p>
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <a
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-black transition hover:bg-zinc-200 sm:h-12 sm:flex-none"
                  href="#comenzar"
                >
                  Quiero Partitura ya
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
                <a
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-white/15 bg-transparent px-5 text-sm font-medium text-white transition hover:bg-white/[0.06] sm:h-12"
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

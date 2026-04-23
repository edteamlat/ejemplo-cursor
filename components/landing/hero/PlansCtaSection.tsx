/* Creado: 2026-04-23 22:38:37 +0000 | Ultima modificacion: 2026-04-23 22:43:08 +0000 */
import { ArrowRight, Check, Zap } from "lucide-react";

import { PLANS_BULLETS } from "@/lib/landing/landing-content";

export function PlansCtaSection() {
  return (
    <div
      id="planes"
      className="scroll-mt-20 border-t border-slate-200/80 bg-gradient-to-b from-white via-amber-50/30 to-slate-100"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
          <div className="flex flex-col justify-center">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium uppercase tracking-wider text-amber-700">
              <Zap className="h-3.5 w-3.5 text-amber-500" aria-hidden />
              Ahora, no en el próximo ensayo
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl">
              Sigue chateando letras en el móvil, o pasa a{" "}
              <span className="text-amber-600">controlar de verdad</span> tu
              repertorio.
            </h2>
            <p className="mt-4 text-lg font-normal text-slate-600">
              Partitura no es otra app más: es dónde tu grupo deja de perder
              versiones, acordes mal copiados y “el PDF que no era”.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-600">
              {PLANS_BULLETS.map((line) => (
                <li key={line} className="flex gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-amber-200 bg-white text-amber-600 shadow-sm">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-center">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_24px_80px_-28px_rgba(15,23,42,0.16)] sm:p-8">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.18),transparent_65%)] blur-2xl"
                aria-hidden
              />
              <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
                Listo. Entra y empieza.
              </p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                Crea el cancionero hoy.{" "}
                <span className="text-slate-500">Sin tarjeta. Sin comité.</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                No necesitas aprobar nada: sube tu first set, invita a tu gente y
                en el próximo ensayo ya están leyendo la misma versión.
              </p>
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <a
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-slate-950 px-5 text-sm font-medium text-white transition hover:bg-slate-800 sm:h-12 sm:flex-none"
                  href="#comenzar"
                >
                  Quiero Partitura ya
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
                <a
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-slate-300 bg-transparent px-5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 sm:h-12"
                  href="#demo"
                >
                  Verlo en 30 s
                </a>
              </div>
              <p className="mt-4 text-center text-xs text-slate-500">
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

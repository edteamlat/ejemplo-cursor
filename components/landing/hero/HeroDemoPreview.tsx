/* Creado: 2026-04-23 22:38:37 +0000 | Ultima modificacion: 2026-04-23 22:43:08 +0000 */
import { Users } from "lucide-react";

export function HeroDemoPreview() {
  return (
    <>
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-amber-200/60 via-sky-200/35 to-white blur-xl sm:-inset-3 sm:rounded-3xl" />
      <div
        id="demo"
        className="relative scroll-mt-24 overflow-hidden rounded-xl border border-slate-200/80 bg-white/90 shadow-[0_24px_80px_-24px_rgba(15,23,42,0.22)] backdrop-blur-xl sm:rounded-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50/90 px-4 py-2.5 sm:py-3">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/90" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/90" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#28c840]/90" />
          </div>
          <span className="text-xs font-medium text-slate-500">
            domingo_ensayo.setlist
          </span>
        </div>
        <div className="space-y-4 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                En reproducción
              </p>
              <p className="mt-1 text-lg font-medium text-slate-950">
                Amanece en el barrio
              </p>
              <p className="text-sm text-slate-500">Coral Ciudad — La Misa</p>
            </div>
            <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-1 text-xs font-medium text-amber-900">
              Cm
            </span>
          </div>
          <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50/80 p-4 font-mono text-sm leading-relaxed text-slate-700">
            <p>
              <span className="font-semibold text-slate-950">C</span>uando el{" "}
              <span className="font-semibold text-slate-950">G</span>rillo{" "}
              <span className="font-semibold text-slate-950">Am</span>an…
            </p>
            <p className="text-slate-500">…el barrio vuelve a despertar</p>
          </div>
          <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" aria-hidden />
              4 colaboradores en línea
            </span>
            <span className="text-slate-400">última edición: hoy</span>
          </div>
        </div>
      </div>
    </>
  );
}

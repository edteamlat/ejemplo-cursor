import { Users } from "lucide-react";

export function HeroDemoPreview() {
  return (
    <>
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-amber-500/20 to-violet-600/20 blur-2xl" />
      <div
        id="demo"
        className="relative scroll-mt-24 overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/90 shadow-2xl shadow-black/50 backdrop-blur"
      >
        <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-red-500/90" />
            <div className="h-2.5 w-2.5 rounded-full bg-amber-500/90" />
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500/90" />
          </div>
          <span className="text-xs font-medium text-zinc-500">
            domingo_ensayo.setlist
          </span>
        </div>
        <div className="space-y-4 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-wider text-amber-500/90">
                En reproducción
              </p>
              <p className="mt-1 text-lg font-semibold text-zinc-100">
                Amanece en el barrio
              </p>
              <p className="text-sm text-zinc-500">Coral Ciudad — La Misa</p>
            </div>
            <span className="rounded-lg bg-amber-500/15 px-2 py-1 text-xs font-medium text-amber-300">
              Cm
            </span>
          </div>
          <div className="space-y-2 rounded-xl bg-zinc-950/80 p-4 font-mono text-sm leading-relaxed text-zinc-300">
            <p>
              <span className="text-amber-400/90">C</span>uando el{" "}
              <span className="text-amber-400/90">G</span>rillo{" "}
              <span className="text-amber-400/90">Am</span>an…
            </p>
            <p className="text-zinc-500">…el barrio vuelve a despertar</p>
          </div>
          <div className="flex items-center justify-between border-t border-zinc-800 pt-4 text-xs text-zinc-500">
            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" aria-hidden />
              4 colaboradores en línea
            </span>
            <span className="text-amber-500/80">última edición: hoy</span>
          </div>
        </div>
      </div>
    </>
  );
}

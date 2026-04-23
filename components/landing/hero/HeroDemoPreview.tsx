import { Users } from "lucide-react";

export function HeroDemoPreview() {
  return (
    <>
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-white/10 to-white/[0.02] blur-xl sm:-inset-3 sm:rounded-3xl" />
      <div
        id="demo"
        className="relative scroll-mt-24 overflow-hidden rounded-xl border border-white/[0.08] bg-zinc-950/80 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:rounded-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/[0.06] bg-black/40 px-4 py-2.5 sm:py-3">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/90" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/90" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#28c840]/90" />
          </div>
          <span className="text-xs font-medium text-zinc-500">
            domingo_ensayo.setlist
          </span>
        </div>
        <div className="space-y-4 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                En reproducción
              </p>
              <p className="mt-1 text-lg font-medium text-white">
                Amanece en el barrio
              </p>
              <p className="text-sm text-zinc-500">Coral Ciudad — La Misa</p>
            </div>
            <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-xs font-medium text-zinc-300">
              Cm
            </span>
          </div>
          <div className="space-y-2 rounded-lg border border-white/[0.06] bg-black/50 p-4 font-mono text-sm leading-relaxed text-zinc-300">
            <p>
              <span className="text-zinc-100">C</span>uando el{" "}
              <span className="text-zinc-100">G</span>rillo{" "}
              <span className="text-zinc-100">Am</span>an…
            </p>
            <p className="text-zinc-500">…el barrio vuelve a despertar</p>
          </div>
          <div className="flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs text-zinc-500">
            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" aria-hidden />
              4 colaboradores en línea
            </span>
            <span className="text-zinc-400">última edición: hoy</span>
          </div>
        </div>
      </div>
    </>
  );
}

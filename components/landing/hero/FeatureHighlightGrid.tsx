/* Creado: 2026-04-23 22:38:37 +0000 | Ultima modificacion: 2026-04-23 22:43:08 +0000 */
import { FEATURE_HIGHLIGHTS } from "@/lib/landing/landing-content";

export function FeatureHighlightGrid() {
  return (
    <div className="mx-auto grid max-w-6xl gap-3 px-4 py-12 sm:grid-cols-3 sm:gap-4 sm:px-6 lg:px-8">
      {FEATURE_HIGHLIGHTS.map((item) => (
        <div
          key={item.title}
          className="group rounded-xl border border-slate-200 bg-white/90 p-5 shadow-sm shadow-slate-200/70 transition hover:-translate-y-0.5 hover:border-amber-200 hover:bg-white sm:rounded-2xl"
        >
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-amber-50 text-amber-700 transition group-hover:border-amber-200 group-hover:bg-amber-100">
            <item.icon className="h-5 w-5" aria-hidden />
          </div>
          <h2 className="text-base font-medium text-slate-950">{item.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
        </div>
      ))}
    </div>
  );
}

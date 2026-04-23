import { FEATURE_HIGHLIGHTS } from "@/lib/landing/landing-content";

export function FeatureHighlightGrid() {
  return (
    <div className="mx-auto grid max-w-6xl gap-4 px-4 py-10 sm:grid-cols-3 sm:px-6 lg:px-8">
      {FEATURE_HIGHLIGHTS.map((item) => (
        <div
          key={item.title}
          className="group rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5 transition hover:border-amber-500/30 hover:bg-zinc-900/70"
        >
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 transition group-hover:bg-amber-500/20">
            <item.icon className="h-5 w-5" aria-hidden />
          </div>
          <h2 className="text-base font-semibold text-zinc-100">{item.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-500">{item.text}</p>
        </div>
      ))}
    </div>
  );
}

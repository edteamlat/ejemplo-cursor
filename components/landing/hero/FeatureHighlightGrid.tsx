import { FEATURE_HIGHLIGHTS } from "@/lib/landing/landing-content";

export function FeatureHighlightGrid() {
  return (
    <div className="mx-auto grid max-w-6xl gap-3 px-4 py-12 sm:grid-cols-3 sm:gap-4 sm:px-6 lg:px-8">
      {FEATURE_HIGHLIGHTS.map((item) => (
        <div
          key={item.title}
          className="group rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 transition hover:border-white/[0.12] hover:bg-white/[0.04] sm:rounded-2xl"
        >
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 transition group-hover:border-white/15 group-hover:bg-white/[0.07]">
            <item.icon className="h-5 w-5" aria-hidden />
          </div>
          <h2 className="text-base font-medium text-white">{item.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-500">{item.text}</p>
        </div>
      ))}
    </div>
  );
}

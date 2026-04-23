/* Creado: 2026-04-23 22:38:37 +0000 | Ultima modificacion: 2026-04-23 22:43:08 +0000 */
type CountdownUnitProps = {
  label: string;
  value: string;
};

export function CountdownUnit({ label, value }: CountdownUnitProps) {
  return (
    <div className="flex min-w-[3.5rem] flex-col items-center gap-1 rounded-xl border border-amber-100 bg-white/90 px-3 py-2 shadow-sm shadow-slate-200/80 backdrop-blur-sm">
      <span className="font-mono text-2xl font-medium tabular-nums text-slate-950 sm:text-3xl">
        {value}
      </span>
      <span className="text-[0.65rem] font-medium uppercase tracking-wide text-slate-500">
        {label}
      </span>
    </div>
  );
}

type CountdownUnitProps = {
  label: string;
  value: string;
};

export function CountdownUnit({ label, value }: CountdownUnitProps) {
  return (
    <div className="flex min-w-[3.5rem] flex-col items-center gap-1 rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-2 backdrop-blur-sm">
      <span className="font-mono text-2xl font-medium tabular-nums text-white sm:text-3xl">
        {value}
      </span>
      <span className="text-[0.65rem] font-medium uppercase tracking-wide text-zinc-500">
        {label}
      </span>
    </div>
  );
}

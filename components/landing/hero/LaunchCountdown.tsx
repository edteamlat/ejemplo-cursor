"use client";

import { CalendarClock } from "lucide-react";

import { CountdownUnit } from "@/components/landing/hero/CountdownUnit";
import { HERO_LAUNCH_INFO_LINE } from "@/lib/landing/hero-launch-deadline";
import { useLaunchCountdown } from "@/hooks/use-launch-countdown";

const PAD = 2;
function fmtPair(n: number) {
  return n.toString().padStart(PAD, "0");
}

export function LaunchCountdown() {
  const { remaining } = useLaunchCountdown();

  const d = !remaining
    ? "--"
    : remaining.isPast
      ? "0"
      : fmtPair(remaining.days);
  const h = remaining
    ? remaining.isPast
      ? "00"
      : fmtPair(remaining.hours)
    : "--";
  const m = remaining
    ? remaining.isPast
      ? "00"
      : fmtPair(remaining.minutes)
    : "--";
  const s = remaining
    ? remaining.isPast
      ? "00"
      : fmtPair(remaining.seconds)
    : "--";

  return (
    <div className="flex max-w-xl flex-col gap-4">
      <div className="flex items-start gap-2 text-sm text-zinc-300">
        <CalendarClock
          className="mt-0.5 h-4 w-4 shrink-0 text-amber-400/90"
          aria-hidden
        />
        <p className="leading-snug">
          {HERO_LAUNCH_INFO_LINE}
          {remaining?.isPast ? (
            <span className="ml-1 font-medium text-amber-300">
              — ¡Ya está disponible!
            </span>
          ) : null}
        </p>
      </div>
      <div
        className="flex flex-wrap gap-2"
        role="timer"
        aria-live="polite"
        aria-atomic="true"
      >
        <CountdownUnit label="Días" value={d} />
        <CountdownUnit label="Horas" value={h} />
        <CountdownUnit label="Min" value={m} />
        <CountdownUnit label="Seg" value={s} />
      </div>
    </div>
  );
}

import type { RemainingToDeadline } from "@/types/landing/launch-countdown.types";

export function computeRemainingToDeadline(
  targetMs: number,
  nowMs: number,
): RemainingToDeadline {
  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return { isPast: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(diff / 1000);
  return {
    isPast: false,
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

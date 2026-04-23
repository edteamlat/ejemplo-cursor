"use client";

import { useEffect, useState } from "react";

import { getHeroLaunchTargetMs } from "@/lib/landing/hero-launch-deadline";
import { computeRemainingToDeadline } from "@/lib/landing/compute-remaining-to-deadline";
import type { RemainingToDeadline } from "@/types/landing/launch-countdown.types";

const TICK_MS = 1000;

export function useLaunchCountdown() {
  const [remaining, setRemaining] = useState<RemainingToDeadline | null>(null);

  useEffect(() => {
    const targetMs = getHeroLaunchTargetMs();
    const tick = () => {
      setRemaining(computeRemainingToDeadline(targetMs, Date.now()));
    };
    tick();
    const id = window.setInterval(tick, TICK_MS);
    return () => window.clearInterval(id);
  }, []);

  return { remaining };
}

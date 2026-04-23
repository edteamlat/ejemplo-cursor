// Creado: 2026-04-23 17:49:03 -04 | Ultima modificacion: 2026-04-23 22:43:08 +0000
/**
 * Este componente muestra una cuenta regresiva para la pagina de contacto y deja claro que estara disponible el 25 de abril a las 8:00 p. m. (GMT-5), actualizando el tiempo restante cada segundo y mostrando un mensaje final cuando la fecha objetivo ya haya llegado.
 */
"use client";

import { CalendarClock } from "lucide-react";
import { useEffect, useState } from "react";

import { CountdownUnit } from "@/components/landing/hero/CountdownUnit";
import { computeRemainingToDeadline } from "@/lib/landing/compute-remaining-to-deadline";
import type { RemainingToDeadline } from "@/types/landing/launch-countdown.types";

const CONTACT_PAGE_AVAILABLE_AT_ISO = "2026-04-25T20:00:00-05:00" as const;
const CONTACT_PAGE_AVAILABLE_LINE =
  "Disponible el 25 de abril a las 8:00 p. m. (GMT-5)";
const PAD = 2;
const TICK_MS = 1000;

function fmtPair(n: number) {
  return n.toString().padStart(PAD, "0");
}

export function ContactCountdown() {
  const [remaining, setRemaining] = useState<RemainingToDeadline | null>(null);

  useEffect(() => {
    const targetMs = Date.parse(CONTACT_PAGE_AVAILABLE_AT_ISO);
    const tick = () => {
      setRemaining(computeRemainingToDeadline(targetMs, Date.now()));
    };

    tick();
    const id = window.setInterval(tick, TICK_MS);

    return () => window.clearInterval(id);
  }, []);

  const days = !remaining ? "--" : remaining.isPast ? "0" : fmtPair(remaining.days);
  const hours = remaining ? (remaining.isPast ? "00" : fmtPair(remaining.hours)) : "--";
  const minutes = remaining
    ? remaining.isPast
      ? "00"
      : fmtPair(remaining.minutes)
    : "--";
  const seconds = remaining
    ? remaining.isPast
      ? "00"
      : fmtPair(remaining.seconds)
    : "--";

  return (
    <div className="mt-8 flex flex-col items-center gap-4">
      <div className="flex items-start gap-2 text-sm text-slate-600">
        <CalendarClock
          className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
          aria-hidden
        />
        <p className="leading-snug">
          {CONTACT_PAGE_AVAILABLE_LINE}
          {remaining?.isPast ? (
            <span className="ml-1 font-medium text-slate-950">
              Esta pagina ya esta disponible.
            </span>
          ) : null}
        </p>
      </div>
      <div
        className="flex flex-wrap justify-center gap-2"
        role="timer"
        aria-live="polite"
        aria-atomic="true"
      >
        <CountdownUnit label="Dias" value={days} />
        <CountdownUnit label="Horas" value={hours} />
        <CountdownUnit label="Min" value={minutes} />
        <CountdownUnit label="Seg" value={seconds} />
      </div>
    </div>
  );
}

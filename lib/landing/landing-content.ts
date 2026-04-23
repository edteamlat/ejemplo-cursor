import { BookOpen, ListMusic, Shield } from "lucide-react";

import type { FeatureHighlight } from "@/types/landing/feature-highlight.types";

export const FEATURE_HIGHLIGHTS: FeatureHighlight[] = [
  {
    icon: BookOpen,
    title: "Cancioneros vivos",
    text: "Edita y versiona sin perder el hilo con tu coro o banda.",
  },
  {
    icon: Shield,
    title: "Permisos claros",
    text: "Quién ve, quién toca y quién aprueba, sin confusiones.",
  },
  {
    icon: ListMusic,
    title: "Listas y turnos",
    text: "Arma el set del domingo o del concierto en minutos.",
  },
];

export const PLANS_BULLETS = [
  "Suelta el miedo a ensayar con algo desactualizado.",
  "Un solo lugar para el que dirige, el que acompaña y el que canta.",
  "Si mañana cambian un acorde, a todos le llega el cambio.",
] as const;

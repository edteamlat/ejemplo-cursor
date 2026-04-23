/* Creado: 2026-04-23 22:38:37 +0000 | Ultima modificacion: 2026-04-23 22:43:08 +0000 */
import type { Metadata } from "next";

import { Footer } from "@/components/landing/footer/Footer";
import { Header } from "@/components/landing/header/Header";
import { Hero } from "@/components/landing/hero/Hero";

export const metadata: Metadata = {
  title: "Partitura — Cancionero en línea",
  description:
    "Organiza letras, acordes y partituras. Sincroniza con tu grupo y comparte repertorios en la nube.",
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-transparent text-slate-950">
      <Header />
      <Hero />
      <Footer />
    </div>
  );
}

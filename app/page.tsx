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
    <div className="flex min-h-screen flex-col bg-zinc-950 text-zinc-100">
      <Header />
      <Hero />
      <Footer />
    </div>
  );
}

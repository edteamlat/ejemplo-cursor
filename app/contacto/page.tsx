// Creado: 2026-04-23 17:37:19 -04 | Ultima modificacion: 2026-04-23 17:49:03 -04
import type { Metadata } from "next";
import Link from "next/link";

import { ContactCountdown } from "@/components/contact/ContactCountdown";
import { Footer } from "@/components/landing/footer/Footer";
import { Header } from "@/components/landing/header/Header";

export const metadata: Metadata = {
  title: "Contacto | Partitura",
  description: "Pagina de contacto en construccion.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-zinc-100">
      <Header />
      <main className="flex flex-1 items-center justify-center px-4 py-24 sm:px-6 lg:px-8">
        <section className="w-full max-w-2xl rounded-3xl border border-white/10 bg-white/3 p-10 text-center shadow-2xl shadow-black/30 backdrop-blur">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">
            Contacto
          </p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            En construcción
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-400 sm:text-lg">
            Estamos preparando esta pagina. Pronto podras escribirnos desde
            aqui.
          </p>
          <ContactCountdown />
          <div className="mt-10">
            <Link
              href="/"
              className="inline-flex h-11 items-center rounded-full border border-white/15 bg-white px-6 text-sm font-medium text-black transition hover:bg-zinc-200"
            >
              Volver al inicio
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

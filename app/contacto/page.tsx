// Creado: 2026-04-23 17:37:19 -04 | Ultima modificacion: 2026-04-23 22:43:08 +0000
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
    <div className="flex min-h-screen flex-col bg-transparent text-slate-950">
      <Header />
      <main className="flex flex-1 items-center justify-center px-4 py-24 sm:px-6 lg:px-8">
        <section className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white/85 p-10 text-center shadow-xl shadow-slate-200/70 backdrop-blur">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-amber-700">
            Contacto
          </p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            En construcción
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            Estamos preparando esta pagina. Pronto podras escribirnos desde
            aqui.
          </p>
          <ContactCountdown />
          <div className="mt-10">
            <Link
              href="/"
              className="inline-flex h-11 items-center rounded-full border border-amber-300 bg-amber-500 px-6 text-sm font-medium text-slate-950 transition hover:bg-amber-400"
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

// Creado: 2026-04-23 17:56:10 -0400 | Ultima modificacion: 2026-04-23 22:43:08 +0000
/*
Esta pagina existe para comunicar la mision de Partitura de forma directa y sin distracciones, usando un unico parrafo que explique con claridad el proposito de la empresa para musicos, equipos y comunidades que necesitan organizar, compartir y mantener vivo su repertorio en linea.
*/
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nosotros | Partitura",
  description: "Mision de Partitura.",
};

export default function AboutPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-transparent px-6 py-24">
      <div className="w-full max-w-4xl rounded-[2rem] border border-slate-200/80 bg-white/90 p-10 text-center shadow-[0_24px_80px_-48px_rgba(15,23,42,0.45)] backdrop-blur sm:p-14">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-700">
          Nosotros
        </p>
        <p className="mt-6 text-lg leading-8 text-slate-700 sm:text-xl">
          En Partitura, nuestra mision es ayudar a musicos, bandas, ministerios y
          equipos creativos a organizar su repertorio con claridad, colaborar sin
          fricciones y mantener sus canciones, acordes y partituras siempre
          accesibles, para que puedan dedicar menos tiempo al desorden y mas
          tiempo a crear, ensayar y servir con excelencia.
        </p>
      </div>
    </main>
  );
}

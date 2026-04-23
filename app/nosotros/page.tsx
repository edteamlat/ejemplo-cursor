// Creado: 2026-04-23 17:56:10 -0400 | Ultima modificacion: 2026-04-23 17:56:10 -0400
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
    <main className="flex min-h-screen items-center justify-center bg-black px-6 py-24 text-zinc-100">
      <p className="max-w-3xl text-center text-lg leading-8 text-zinc-300 sm:text-xl">
        En Partitura, nuestra mision es ayudar a musicos, bandas, ministerios y
        equipos creativos a organizar su repertorio con claridad, colaborar sin
        fricciones y mantener sus canciones, acordes y partituras siempre
        accesibles, para que puedan dedicar menos tiempo al desorden y mas
        tiempo a crear, ensayar y servir con excelencia.
      </p>
    </main>
  );
}

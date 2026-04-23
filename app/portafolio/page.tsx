// Creado: 2026-04-23 18:40:00 -0400 | Ultima modificacion: 2026-04-23 18:40:00 -0400
/*
Esta pagina existe para reservar la ruta publica de portafolio dentro del sitio y mostrar un unico mensaje breve de disponibilidad futura, manteniendo una presentacion minima, clara y consistente con el estilo oscuro general de la aplicacion.
*/
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portafolio | Partitura",
  description: "Portafolio de Partitura proximamente.",
};

export default function PortfolioPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-6 py-24 text-zinc-100">
      <p className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">
        Proximamente!
      </p>
    </main>
  );
}

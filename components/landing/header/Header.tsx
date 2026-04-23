/* Creado: 2026-04-23 22:38:37 +0000 | Ultima modificacion: 2026-04-23 22:43:08 +0000 */
import Link from "next/link";
import { ArrowRight, Music2 } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md supports-[backdrop-filter]:bg-white/70">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link
          className="group flex items-center gap-2.5 text-slate-950 transition hover:text-amber-700"
          href="/"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-amber-200 bg-amber-50 transition group-hover:border-amber-300 group-hover:bg-amber-100 sm:h-9 sm:w-9 sm:rounded-lg">
            <Music2
              className="h-4 w-4 text-amber-600 sm:h-[18px] sm:w-[18px]"
              aria-hidden
            />
          </span>
          <span className="text-[15px] font-medium tracking-tight sm:text-base">
            Partitura
          </span>
        </Link>
        <nav
          className="hidden items-center gap-1 text-sm text-slate-600 md:flex"
          aria-label="Principal"
        >
          <a
            className="rounded-md px-3 py-2 transition hover:bg-amber-50 hover:text-slate-950"
            href="#cancionero"
          >
            Cancionero
          </a>
          <a
            className="rounded-md px-3 py-2 transition hover:bg-amber-50 hover:text-slate-950"
            href="#repertorios"
          >
            Canciones
          </a>
          <a
            className="rounded-md px-3 py-2 transition hover:bg-amber-50 hover:text-slate-950"
            href="#comunidad"
          >
            Comunidad
          </a>
          <a
            className="rounded-md px-3 py-2 transition hover:bg-amber-50 hover:text-slate-950"
            href="#planes"
          >
            Planes
          </a>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            className="hidden rounded-full px-3 py-2 text-sm text-slate-600 transition hover:bg-amber-50 hover:text-slate-950 sm:inline"
            href="#acceso"
          >
            Ingresar
          </a>
          <a
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-amber-300 bg-amber-500 px-4 text-sm font-medium text-white transition hover:bg-amber-600 sm:h-10 sm:px-5"
            href="#comenzar"
          >
            Registrarse
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </header>
  );
}

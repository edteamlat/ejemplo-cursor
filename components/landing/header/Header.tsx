import Link from "next/link";
import { ArrowRight, Music2 } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-black/70 backdrop-blur-md supports-[backdrop-filter]:bg-black/50">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link
          className="group flex items-center gap-2.5 text-white transition hover:text-zinc-300"
          href="/"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] transition group-hover:border-white/20 group-hover:bg-white/[0.08] sm:h-9 sm:w-9 sm:rounded-lg">
            <Music2 className="h-4 w-4 text-white sm:h-[18px] sm:w-[18px]" aria-hidden />
          </span>
          <span className="text-[15px] font-medium tracking-tight sm:text-base">
            Partitura
          </span>
        </Link>
        <nav
          className="hidden items-center gap-1 text-sm text-zinc-400 md:flex"
          aria-label="Principal"
        >
          <a
            className="rounded-md px-3 py-2 transition hover:bg-white/[0.06] hover:text-white"
            href="#cancionero"
          >
            Cancionero
          </a>
          <a
            className="rounded-md px-3 py-2 transition hover:bg-white/[0.06] hover:text-white"
            href="#repertorios"
          >
            Canciones
          </a>
          <a
            className="rounded-md px-3 py-2 transition hover:bg-white/[0.06] hover:text-white"
            href="#comunidad"
          >
            Comunidad
          </a>
          <a
            className="rounded-md px-3 py-2 transition hover:bg-white/[0.06] hover:text-white"
            href="#planes"
          >
            Planes
          </a>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            className="hidden rounded-full px-3 py-2 text-sm text-zinc-400 transition hover:bg-white/[0.06] hover:text-white sm:inline"
            href="#acceso"
          >
            Ingresar
          </a>
          <a
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white px-4 text-sm font-medium text-black transition hover:bg-zinc-200 sm:h-10 sm:px-5"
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

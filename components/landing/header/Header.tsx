import Link from "next/link";
import { ArrowRight, Music2 } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-amber-500/10 bg-zinc-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          className="group flex items-center gap-2.5 text-zinc-100 transition hover:text-amber-200"
          href="/"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 shadow-lg shadow-amber-500/25 transition group-hover:shadow-amber-500/40">
            <Music2 className="h-5 w-5 text-zinc-950" aria-hidden />
          </span>
          <span className="text-lg font-semibold tracking-tight">Partitura</span>
        </Link>
        <nav
          className="hidden items-center gap-8 text-sm font-medium text-zinc-400 md:flex"
          aria-label="Principal"
        >
          <a className="transition hover:text-amber-200" href="#cancionero">
            Cancionero
          </a>
          <a className="transition hover:text-amber-200" href="#repertorios">
            Repertorios
          </a>
          <a className="transition hover:text-amber-200" href="#comunidad">
            Comunidad
          </a>
          <a className="transition hover:text-amber-200" href="#planes">
            Planes
          </a>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white sm:inline"
            href="#acceso"
          >
            Iniciar sesión
          </a>
          <a
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-amber-500/20 transition hover:bg-amber-400"
            href="#comenzar"
          >
            Probar gratis
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </header>
  );
}

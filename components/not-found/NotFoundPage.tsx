/* Creado: 2026-04-23 22:38:37 +0000 | Ultima modificacion: 2026-04-23 22:43:08 +0000 */
import Link from "next/link";

import { ArrowLeft, SearchX } from "lucide-react";

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col bg-transparent text-slate-950">
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-8 shadow-xl shadow-slate-200/70 backdrop-blur sm:p-10">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 ring-1 ring-amber-200">
              <SearchX className="h-6 w-6 text-amber-600" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-amber-600">
                404
              </p>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                Esta página no existe
              </h1>
            </div>
          </div>

          <p className="mt-6 max-w-prose text-base leading-relaxed text-slate-600">
            Puede que el enlace esté mal escrito o que la página se haya movido.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-200 transition hover:bg-amber-400"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Volver al inicio
            </Link>
            <span className="text-sm text-slate-500">
              Si crees que esto es un error, revisa la URL.
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}


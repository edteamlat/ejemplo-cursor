/* Creado: 2026-04-23 22:38:37 +0000 | Ultima modificacion: 2026-04-23 22:43:08 +0000 */
import { Music2 } from "lucide-react";

export function Footer() {
  return (
    <footer
      className="border-t border-slate-200/80 bg-white/80 backdrop-blur-sm"
      id="comunidad"
    >
      <p id="acceso" className="sr-only">
        Iniciar sesión o recuperar acceso: usa el enlace de acceso en el
        encabezado de la página.
      </p>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 text-slate-950">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-200 bg-amber-50">
                <Music2 className="h-5 w-5 text-amber-600" aria-hidden />
              </span>
              <span className="text-base font-medium tracking-tight">
                Partitura
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">
              El cancionero en línea para equipos que ensayan juntos, aunque no
              compartan el mismo techo.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Producto
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <a
                  className="transition hover:text-slate-950"
                  href="#cancionero"
                >
                  Características
                </a>
              </li>
              <li>
                <a className="transition hover:text-slate-950" href="#planes">
                  Precios
                </a>
              </li>
              <li>
                <a className="transition hover:text-slate-950" href="#demo">
                  Demo
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Recursos
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <a
                  className="transition hover:text-slate-950"
                  href="#cancionero"
                >
                  Guías
                </a>
              </li>
              <li>
                <a
                  className="transition hover:text-slate-950"
                  href="#repertorios"
                >
                  API
                </a>
              </li>
              <li>
                <a
                  className="transition hover:text-slate-950"
                  href="#comunidad"
                >
                  Estado del servicio
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Legal
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <a
                  className="transition hover:text-slate-950"
                  href="#comunidad"
                >
                  Privacidad
                </a>
              </li>
              <li>
                <a
                  className="transition hover:text-slate-950"
                  href="#comunidad"
                >
                  Términos
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Partitura. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

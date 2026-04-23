/* Creado: 2026-04-23 22:38:37 +0000 | Ultima modificacion: 2026-04-23 22:43:08 +0000 */
export function HeroBackground() {
  return (
    <>
      <div
        className="pointer-events-none absolute -left-[20%] -top-[30%] h-[min(90vw,720px)] w-[min(90vw,720px)] rounded-full bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.18),transparent_65%)] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-[25%] top-1/4 h-[min(70vw,560px)] w-[min(70vw,560px)] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.16),transparent_68%)] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-[min(80vw,640px)] w-[min(100vw,900px)] -translate-x-1/2 translate-y-1/3 rounded-full bg-[radial-gradient(circle_at_center,rgba(148,163,184,0.14),transparent_70%)] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_55%_at_50%_-10%,#000_45%,transparent_100%)]"
        aria-hidden
      />
    </>
  );
}

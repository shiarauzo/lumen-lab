"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="contenido" className="editorial-pane">
      <p className="page-kicker">Error</p>
      <h1 className="display-title">No se pudo mostrar esta página</h1>
      <p className="page-lead">
        El error está de este lado. Puedes reintentar, o volver al inicio.
      </p>
      <div className="not-found-links">
        <button type="button" className="pressable" onClick={reset}>
          Reintentar
        </button>
        <Link href="/">Ir al inicio</Link>
      </div>
    </main>
  );
}

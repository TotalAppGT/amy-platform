"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, ShieldAlert } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="contenido-principal" className="grid min-h-screen place-items-center px-5">
      <div className="max-w-md text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-rose/25 bg-rose/10 text-rose">
          <ShieldAlert className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted">Algo salió mal</p>
        <h1 className="display mt-3 text-4xl leading-tight">No pudimos cargar esta vista.</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Intenta recargar. Si el problema continúa, vuelve al inicio y escríbenos a amyoficialfan@gmail.com.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          <button type="button" onClick={() => reset()} className="btn-primary">
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Intentar de nuevo
          </button>
          <Link href="/" className="btn-ghost">Volver al inicio</Link>
        </div>
      </div>
    </main>
  );
}

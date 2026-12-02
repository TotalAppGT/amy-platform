import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <main
      id="contenido-principal"
      className="grid min-h-[60vh] place-items-center px-5"
      aria-label="Cargando AMY"
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-rose/25 bg-rose/10 text-rose">
          <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />
        </span>
        <p className="text-sm text-muted">Cargando AMY…</p>
      </div>
    </main>
  );
}

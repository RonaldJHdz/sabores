"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({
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
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-5 py-28 text-center">
      <span className="text-6xl" aria-hidden="true">
        🔥
      </span>
      <h1 className="font-display text-3xl font-bold">Se nos quemó la olla</h1>
      <p className="text-tinta/70">
        Algo salió mal al cargar esta página. Puedes intentarlo de nuevo o volver
        al inicio.
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <button
          onClick={reset}
          className="rounded-full bg-brasa px-6 py-3 font-semibold text-white transition hover:bg-brasa/90"
        >
          Intentar de nuevo
        </button>
        <Link
          href="/"
          className="rounded-full border border-tinta/20 px-6 py-3 font-semibold transition hover:bg-tinta hover:text-crema"
        >
          Ir al inicio
        </Link>
      </div>
    </div>
  );
}

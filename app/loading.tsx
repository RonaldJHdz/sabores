export default function Loading() {
  return (
    <div
      className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 px-5 py-32"
      role="status"
      aria-label="Cargando"
    >
      <span className="animate-bounce text-5xl" aria-hidden="true">
        🌽
      </span>
      <p className="text-tinta/70">Preparando la cocina…</p>
    </div>
  );
}

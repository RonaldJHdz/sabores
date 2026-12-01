export default function Loading() {
  return (
    <div
      className="animate-pulse space-y-6"
      role="status"
      aria-label="Cargando receta"
    >
      <div className="h-4 w-56 rounded bg-tinta/10" />
      <div className="h-56 rounded-[2rem] bg-tinta/10" />
      <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
        <div className="h-72 rounded-3xl bg-tinta/10" />
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 rounded-3xl bg-tinta/10" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function RecipeGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      role="status"
      aria-label="Cargando recetas"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="animate-pulse overflow-hidden rounded-3xl bg-white ring-1 ring-black/5"
        >
          <div className="h-40 bg-tinta/10" />
          <div className="space-y-3 p-5">
            <div className="h-3 w-1/3 rounded bg-tinta/10" />
            <div className="h-5 w-3/4 rounded bg-tinta/10" />
            <div className="h-3 w-full rounded bg-tinta/10" />
            <div className="h-3 w-2/3 rounded bg-tinta/10" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function PageHeadingSkeleton() {
  return (
    <div className="mb-8 animate-pulse space-y-3">
      <div className="h-4 w-40 rounded bg-tinta/10" />
      <div className="h-9 w-2/3 max-w-md rounded bg-tinta/10" />
      <div className="h-4 w-full max-w-lg rounded bg-tinta/10" />
    </div>
  );
}

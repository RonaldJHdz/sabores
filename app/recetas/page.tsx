import type { Metadata } from "next";
import RecipeCard from "@/components/RecipeCard";
import { searchRecipes } from "@/lib/data";

export const metadata: Metadata = {
  title: "Todas las recetas",
  description: "Explora todas las recetas salvadoreñas del recetario.",
};

type Props = {
  searchParams: Promise<{ q?: string | string[] }>;
};

export default async function RecetasPage({ searchParams }: Props) {
  const sp = await searchParams;
  const q = (Array.isArray(sp.q) ? sp.q[0] : sp.q)?.trim() ?? "";
  const recipes = await searchRecipes(q);

  return (
    <>
      <h1 className="font-display text-4xl font-black">Todas las recetas</h1>
      <p className="mt-2 text-tinta/70">
        {recipes.length} {recipes.length === 1 ? "receta" : "recetas"}
        {q && (
          <>
            {" "}
            para &ldquo;<strong>{q}</strong>&rdquo;
          </>
        )}
      </p>

      {/* Formulario GET: actualiza ?q= y la página se renderiza en el servidor */}
      <form action="/recetas" method="get" role="search" className="mt-6 flex max-w-md gap-2">
        <label htmlFor="q" className="sr-only">
          Buscar receta
        </label>
        <input
          id="q"
          name="q"
          type="search"
          defaultValue={q}
          placeholder="Buscar: pupusas, atol…"
          className="w-full rounded-full border border-black/10 bg-white px-5 py-2.5 shadow-sm"
        />
        <button
          type="submit"
          className="rounded-full bg-brasa px-5 py-2.5 font-semibold text-white transition hover:bg-brasa/90"
        >
          Buscar
        </button>
      </form>

      {recipes.length === 0 ? (
        <p className="mt-12 rounded-3xl bg-white p-10 text-center ring-1 ring-black/5">
          No encontramos recetas con ese nombre. Prueba con otra palabra.
        </p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      )}
    </>
  );
}

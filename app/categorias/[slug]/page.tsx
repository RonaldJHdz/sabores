import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import RecipeCard from "@/components/RecipeCard";
import {
  SORT_OPTIONS,
  getCategories,
  getCategoryBySlug,
  getRecipesByCategory,
  parseSort,
} from "@/lib/data";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ orden?: string | string[] }>;
};

// Pre-genera las rutas de cada categoría conocida.
export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "Categoría no encontrada" };
  return { title: category.name, description: category.description };
}

export default async function CategoriaPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { orden } = await searchParams;

  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const sort = parseSort(orden);
  const recipes = await getRecipesByCategory(category.id, sort);

  return (
    <>
      <nav aria-label="Migas de pan" className="text-sm text-tinta/60">
        <Link href="/" className="hover:text-brasa">
          Inicio
        </Link>{" "}
        / <span className="text-tinta">{category.name}</span>
      </nav>

      <header
        className="mt-6 flex items-center gap-5 rounded-[2rem] p-8 ring-1 ring-black/5"
        style={{
          background: `linear-gradient(135deg, ${category.color}22, ${category.color}77)`,
        }}
      >
        <span className="text-6xl" aria-hidden="true">
          {category.emoji}
        </span>
        <div>
          <h1 className="font-display text-3xl font-black sm:text-4xl">
            {category.name}
          </h1>
          <p className="mt-1 text-tinta/75">{category.description}</p>
        </div>
      </header>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm font-medium text-tinta/60">Ordenar:</span>
        {SORT_OPTIONS.map((o) => (
          <Link
            key={o.key}
            href={`/categorias/${category.slug}?orden=${o.key}`}
            aria-current={sort === o.key ? "true" : undefined}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              sort === o.key
                ? "bg-brasa text-white"
                : "bg-white ring-1 ring-black/10 hover:bg-brasa/10"
            }`}
          >
            {o.label}
          </Link>
        ))}
      </div>

      {recipes.length === 0 ? (
        <p className="mt-10 rounded-3xl bg-white p-10 text-center ring-1 ring-black/5">
          Aún no hay recetas en esta categoría.
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      )}
    </>
  );
}

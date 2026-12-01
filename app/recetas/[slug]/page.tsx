import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import RecipeCard from "@/components/RecipeCard";
import {
  getRecipeBySlug,
  getRecipeSlugs,
  getRelatedRecipes,
} from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

// ISR: cada receta se regenera como máximo cada hora.
export const revalidate = 3600;

// Pre-renderiza todas las recetas en el build.
export async function generateStaticParams() {
  const slugs = await getRecipeSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const recipe = await getRecipeBySlug(slug);
  if (!recipe) return { title: "Receta no encontrada" };
  return { title: recipe.title, description: recipe.description };
}

export default async function RecetaPage({ params }: Props) {
  const { slug } = await params;
  const recipe = await getRecipeBySlug(slug);
  if (!recipe) notFound();

  const related = recipe.category
    ? await getRelatedRecipes(recipe.category.slug, recipe.id)
    : [];
  const color = recipe.category?.color ?? "#c8451d";

  return (
    <article>
      <nav aria-label="Migas de pan" className="text-sm text-tinta/60">
        <Link href="/" className="hover:text-brasa">
          Inicio
        </Link>{" "}
        /{" "}
        <Link href="/recetas" className="hover:text-brasa">
          Recetas
        </Link>{" "}
        / <span className="text-tinta">{recipe.title}</span>
      </nav>

      <header
        className="mt-6 grid items-center gap-6 rounded-[2rem] p-8 ring-1 ring-black/5 md:grid-cols-[auto_1fr] md:p-10"
        style={{
          background: `linear-gradient(135deg, ${color}22, ${color}77)`,
        }}
      >
        <span className="text-7xl md:text-8xl" aria-hidden="true">
          {recipe.emoji}
        </span>
        <div>
          {recipe.category && (
            <Link
              href={`/categorias/${recipe.category.slug}`}
              className="text-xs font-bold uppercase tracking-wide text-brasa hover:underline"
            >
              {recipe.category.name}
            </Link>
          )}
          <h1 className="mt-1 font-display text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
            {recipe.title}
          </h1>
          <p className="mt-3 max-w-2xl text-tinta/80">{recipe.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2 text-sm font-medium">
            <li className="rounded-full bg-white/80 px-4 py-1.5">
              ⏱ {recipe.prep_minutes} min
            </li>
            <li className="rounded-full bg-white/80 px-4 py-1.5">
              🍽 {recipe.servings} porciones
            </li>
            <li className="rounded-full bg-white/80 px-4 py-1.5">
              👩‍🍳 {recipe.difficulty}
            </li>
          </ul>
        </div>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.6fr]">
        <section
          aria-labelledby="ingredientes"
          className="h-fit rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5"
        >
          <h2 id="ingredientes" className="font-display text-2xl font-bold">
            Ingredientes
          </h2>
          <ul className="mt-4 space-y-2.5">
            {recipe.ingredients.map((item, i) => (
              <li key={i} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brasa"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="preparacion">
          <h2 id="preparacion" className="font-display text-2xl font-bold">
            Preparación
          </h2>
          <ol className="mt-4 space-y-4">
            {recipe.steps.map((step, i) => (
              <li
                key={i}
                className="flex gap-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brasa font-bold text-white">
                  {i + 1}
                </span>
                <p className="pt-1">{step}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {related.length > 0 && recipe.category && (
        <section className="mt-16" aria-labelledby="relacionadas">
          <h2 id="relacionadas" className="font-display text-2xl font-bold">
            Más de {recipe.category.name}
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <RecipeCard key={r.id} recipe={r} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

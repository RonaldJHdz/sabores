import Link from "next/link";
import type { Recipe } from "@/lib/types";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  const color = recipe.category?.color ?? "#c8451d";

  return (
    <Link
      href={`/recetas/${recipe.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div
        className="flex h-40 items-center justify-center"
        style={{ background: `linear-gradient(135deg, ${color}22, ${color}99)` }}
        aria-hidden="true"
      >
        <span className="text-6xl transition group-hover:scale-110">
          {recipe.emoji}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        {recipe.category && (
          <span className="text-xs font-semibold uppercase tracking-wide text-brasa">
            {recipe.category.name}
          </span>
        )}
        <h3 className="font-display text-xl font-bold leading-snug">
          {recipe.title}
        </h3>
        <p className="line-clamp-2 text-sm text-tinta/70">{recipe.description}</p>
        <p className="mt-auto pt-2 text-xs font-medium text-tinta/60">
          ⏱ {recipe.prep_minutes} min · 🍽 {recipe.servings} porciones ·{" "}
          {recipe.difficulty}
        </p>
      </div>
    </Link>
  );
}

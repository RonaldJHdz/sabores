import Link from "next/link";
import RecipeCard from "@/components/RecipeCard";
import SubscribeForm from "@/components/SubscribeForm";
import { getCategories, getFeaturedRecipes } from "@/lib/data";

// ISR: la página se regenera como máximo cada hora.
export const revalidate = 3600;

export default async function HomePage() {
  // Lecturas en paralelo desde Supabase, directamente en el servidor.
  const [categories, featured] = await Promise.all([
    getCategories(),
    getFeaturedRecipes(6),
  ]);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-maiz/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brasa/20 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.2fr_1fr] md:py-24">
          <div>
            <p className="mb-4 inline-block rounded-full bg-maiz/30 px-4 py-1 text-sm font-semibold text-tinta">
              Cocina salvadoreña, paso a paso
            </p>
            <h1 className="font-display text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              El sabor de casa,{" "}
              <span className="text-brasa">en tu cocina</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-tinta/75">
              Pupusas, sopas, desayunos y atoles. Recetas tradicionales con
              ingredientes claros e instrucciones fáciles de seguir.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/recetas"
                className="rounded-full bg-brasa px-7 py-3 font-semibold text-white shadow-md transition hover:bg-brasa/90"
              >
                Ver todas las recetas
              </Link>
              <Link
                href="#categorias"
                className="rounded-full border border-tinta/20 px-7 py-3 font-semibold transition hover:bg-tinta hover:text-crema"
              >
                Explorar categorías
              </Link>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="mx-auto grid grid-cols-3 gap-4 text-5xl sm:text-6xl"
          >
            {["🫓", "🌽", "🍲", "🥖", "🍌", "🧀"].map((e, i) => (
              <div
                key={e}
                className={`flex aspect-square items-center justify-center rounded-3xl bg-white shadow-md ring-1 ring-black/5 ${
                  i % 2 ? "translate-y-4" : ""
                }`}
              >
                {e}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section id="categorias" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-12">
        <h2 className="font-display text-3xl font-bold">Explora por categoría</h2>
        <p className="mt-2 text-tinta/70">Elige qué se te antoja hoy.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/categorias/${c.slug}`}
              className="group rounded-3xl p-6 ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${c.color}22, ${c.color}66)`,
              }}
            >
              <span className="text-5xl" aria-hidden="true">
                {c.emoji}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold">{c.name}</h3>
              <p className="mt-1 text-sm text-tinta/75">{c.description}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-brasa transition group-hover:translate-x-1">
                Ver recetas →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* DESTACADAS */}
      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold">Recetas destacadas</h2>
            <p className="mt-2 text-tinta/70">Las favoritas de la casa.</p>
          </div>
          <Link
            href="/recetas"
            className="hidden text-sm font-semibold text-brasa hover:underline sm:block"
          >
            Ver todas →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      </section>

      {/* BOLETÍN */}
      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="rounded-[2rem] bg-white px-6 py-12 text-center shadow-sm ring-1 ring-black/5">
          <h2 className="font-display text-3xl font-bold">
            Recibe nuevas recetas
          </h2>
          <p className="mx-auto mb-6 mt-2 max-w-md text-tinta/70">
            Déjanos tu correo y te avisamos cuando publiquemos algo nuevo.
          </p>
          <SubscribeForm />
        </div>
      </section>
    </>
  );
}

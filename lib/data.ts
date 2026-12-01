import { supabase } from "./supabase";
import type { Category, Recipe, SortKey } from "./types";

// Trae la receta junto con los datos de su categoría (relación 1:N).
const RECIPE_SELECT = "*, category:categories(name, slug, color)";

export const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "recientes", label: "Más recientes" },
  { key: "rapidas", label: "Más rápidas" },
  { key: "nombre", label: "A–Z" },
];

const ORDER: Record<SortKey, { column: string; ascending: boolean }> = {
  recientes: { column: "created_at", ascending: false },
  rapidas: { column: "prep_minutes", ascending: true },
  nombre: { column: "title", ascending: true },
};

export function parseSort(value: string | string[] | undefined): SortKey {
  const v = Array.isArray(value) ? value[0] : value;
  return v === "rapidas" || v === "nombre" ? v : "recientes";
}

function fail(context: string, message: string): never {
  throw new Error(`${context}: ${message}`);
}

export async function getCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("id");
  if (error) fail("No se pudieron cargar las categorías", error.message);
  return data as Category[];
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) fail("No se pudo cargar la categoría", error.message);
  return data as Category | null;
}

export async function getFeaturedRecipes(limit = 6): Promise<Recipe[]> {
  const { data, error } = await supabase
    .from("recipes")
    .select(RECIPE_SELECT)
    .eq("featured", true)
    .order("id")
    .limit(limit);
  if (error) fail("No se pudieron cargar las recetas destacadas", error.message);
  return data as unknown as Recipe[];
}

export async function getRecipesByCategory(
  categoryId: number,
  sort: SortKey,
): Promise<Recipe[]> {
  const { column, ascending } = ORDER[sort];
  const { data, error } = await supabase
    .from("recipes")
    .select(RECIPE_SELECT)
    .eq("category_id", categoryId)
    .order(column, { ascending })
    .order("id");
  if (error) fail("No se pudieron cargar las recetas", error.message);
  return data as unknown as Recipe[];
}

export async function searchRecipes(query: string): Promise<Recipe[]> {
  let request = supabase.from("recipes").select(RECIPE_SELECT).order("title");
  if (query) request = request.ilike("title", `%${query}%`);
  const { data, error } = await request;
  if (error) fail("No se pudo buscar recetas", error.message);
  return data as unknown as Recipe[];
}

export async function getRecipeBySlug(slug: string): Promise<Recipe | null> {
  const { data, error } = await supabase
    .from("recipes")
    .select(RECIPE_SELECT)
    .eq("slug", slug)
    .maybeSingle();
  if (error) fail("No se pudo cargar la receta", error.message);
  return data as unknown as Recipe | null;
}

export async function getRelatedRecipes(
  categorySlug: string,
  excludeId: number,
  limit = 3,
): Promise<Recipe[]> {
  const category = await getCategoryBySlug(categorySlug);
  if (!category) return [];
  const { data, error } = await supabase
    .from("recipes")
    .select(RECIPE_SELECT)
    .eq("category_id", category.id)
    .neq("id", excludeId)
    .order("id")
    .limit(limit);
  if (error) fail("No se pudieron cargar recetas relacionadas", error.message);
  return data as unknown as Recipe[];
}

export async function getRecipeSlugs(): Promise<string[]> {
  const { data, error } = await supabase.from("recipes").select("slug");
  if (error) fail("No se pudieron listar las recetas", error.message);
  return (data ?? []).map((r) => r.slug as string);
}

export type Category = {
  id: number;
  slug: string;
  name: string;
  description: string;
  emoji: string;
  color: string;
};

export type Recipe = {
  id: number;
  slug: string;
  title: string;
  description: string;
  emoji: string;
  prep_minutes: number;
  servings: number;
  difficulty: "Fácil" | "Media" | "Difícil";
  ingredients: string[];
  steps: string[];
  featured: boolean;
  created_at: string;
  category: Pick<Category, "name" | "slug" | "color"> | null;
};

export type SortKey = "recientes" | "rapidas" | "nombre";

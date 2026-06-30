import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRecipeById, getRelatedRecipes } from "@/lib/recipes";
import RecipeDetailContent from "./RecipeDetailContent";

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const recipe = await getRecipeById(Number(id));

  if (!recipe) {
    return {
      title: "Recipe Not Found",
    };
  }

  return {
    title: recipe.title,
    description: recipe.summary,
    openGraph: {
      title: `${recipe.title} | Androniki's Cretan House`,
      description: recipe.summary,
      type: "article",
      ...(recipe.main_photo ? { images: [recipe.main_photo] } : {}),
    },
  };
}

export default async function RecipePage({ params }: Props) {
  const { id } = await params;
  const recipe = await getRecipeById(Number(id));

  if (!recipe) {
    notFound();
  }

  const relatedRecipes = await getRelatedRecipes(recipe.id, 3);

  return <RecipeDetailContent recipe={recipe} relatedRecipes={relatedRecipes} />;
}

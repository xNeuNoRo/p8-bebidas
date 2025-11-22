import type z from "zod";
import type {
  AiPromptSchema,
  RecipeCategorySchema,
  RecipeDetailsAPISchema,
  SearchDrinksAPISchema,
  SearchParametersSchema,
} from "../schemas/recipes";

export type RecipeCategoryType = z.infer<typeof RecipeCategorySchema>;
export type SearchParametersType = z.infer<typeof SearchParametersSchema>;
export type DrinkResultType = z.infer<typeof SearchDrinksAPISchema>;
export type RecipeDetailType = z.infer<typeof RecipeDetailsAPISchema>;
export type AiPromptType = z.infer<typeof AiPromptSchema>;

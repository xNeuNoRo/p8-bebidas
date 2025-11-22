import cocktailApi from "../lib/axios";
import {
  RecipeCategoriesSchema,
  RecipeResultAPISchema,
  SearchAPISchema,
} from "../schemas/recipes";
import type { DrinkResultType, SearchParametersType } from "../types";

export default {
  async getCategories() {
    const url = "/list.php?c=list";
    const { data } = await cocktailApi(url);
    const result = RecipeCategoriesSchema.safeParse(data);
    if (result.success) return result.data;
    else console.error("Respuesta mal formada");
  },

  async getRecipes(params: SearchParametersType) {
    const url = `/filter.php?i=${params.ingredient}&c=${params.category}`;
    const { data } = await cocktailApi(url);
    const result = SearchAPISchema.safeParse(data);
    if (result.success) return result.data;
    else console.error("Respuesta mal formada");
  },

  async getRecipeDetail(id: DrinkResultType["idDrink"]) {
    const url = `/lookup.php?i=${id}`;
    const { data } = await cocktailApi(url);
    const result = RecipeResultAPISchema.safeParse(data);
    if (result.success) return result.data;
    else console.error("Respuesta mal formada");
  },
};

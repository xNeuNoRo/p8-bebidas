import type { StateCreator } from "zustand";
import RecipeService from "../services/RecipeService";
import type {
  DrinkResultType,
  RecipeCategoryType,
  RecipeDetailType,
  SearchParametersType,
} from "../types";

export type RecipesSliceType = {
  categories: RecipeCategoryType[];
  drinkResult: DrinkResultType[];
  recipeResult: RecipeDetailType;
  fetchCategories: () => Promise<void>;
  searchRecipes: (params: SearchParametersType) => Promise<void>;
  selectRecipe: (
    id: DrinkResultType["idDrink"],
    fetch?: boolean
  ) => Promise<void | RecipeDetailType>;
};

export const createRecipesSlice: StateCreator<RecipesSliceType> = (
  set,
  get
) => ({
  categories: [],
  drinkResult: [],
  recipeResult: {} as RecipeDetailType,
  fetchCategories: async () => {
    const categories = await RecipeService.getCategories();
    set(() => ({ categories: categories?.drinks }));
  },
  searchRecipes: async (params) => {
    const result = await RecipeService.getRecipes(params);
    set(() => ({ drinkResult: result?.drinks }));
  },
  selectRecipe: async (id, fetch = false) => {
    const actualResult = get().recipeResult;
    if (actualResult.idDrink === id) {
      if (fetch) return actualResult;
      else return;
    }

    const result = await RecipeService.getRecipeDetail(id);
    set(() => ({ recipeResult: result?.drinks[0] }));

    if (fetch) return result?.drinks[0];
  },
});

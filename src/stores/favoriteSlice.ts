import type { StateCreator } from "zustand";
import type { RecipeDetailType } from "../types";
import { useAppStore } from "./useAppStore";

export type FavoriteSliceType = {
  favorites: RecipeDetailType[];
  addRecipeToFav: (recipe: RecipeDetailType) => void;
  removeRecipeFromFav: (id: RecipeDetailType["idDrink"]) => void;
};

export const createFavoriteSlice: StateCreator<FavoriteSliceType> = (
  set,
  get
) => ({
  favorites: [] as RecipeDetailType[],
  addRecipeToFav: (recipe: RecipeDetailType) => {
    const favArr = get().favorites;
    if (favArr.some((r) => r.idDrink === recipe.idDrink)) return;
    set((state) => ({ favorites: [...state.favorites, recipe] }));
    const { showModal, closeModal, showNotification } = useAppStore.getState();
    if (showModal) closeModal();
    showNotification(
      {
        text: "Se guardo la bebida a favoritos!",
      },
      5000
    );
  },
  removeRecipeFromFav: (id: RecipeDetailType["idDrink"]) => {
    set((state) => ({
      favorites: state.favorites.filter((r) => r.idDrink !== id),
    }));
    const { showModal, closeModal, showNotification } = useAppStore.getState();
    if (showModal) closeModal();
    showNotification(
      {
        text: "Se elimino la bebida de favoritos!",
      },
      5000
    );
  },
});

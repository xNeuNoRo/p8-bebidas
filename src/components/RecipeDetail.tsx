import { DialogTitle } from "@headlessui/react";
import { useAppStore } from "../stores/useAppStore";
import { useMemo, type JSX } from "react";
import type { RecipeDetailType } from "../types";

export default function RecipeDetail() {
  const recipeResult = useAppStore((state) => state.recipeResult);
  const closeModal = useAppStore((state) => state.closeModal);
  const favorites = useAppStore((state) => state.favorites);
  const addRecipeToFav = useAppStore((state) => state.addRecipeToFav);
  const removeRecipeFromFav = useAppStore((state) => state.removeRecipeFromFav);

  const isFavoriteRecipe = useMemo(
    () => favorites.some((r) => r.idDrink === recipeResult.idDrink),
    [favorites, recipeResult]
  );

  const renderIngredients = () => {
    const ingredients: JSX.Element[] = [];

    for (let i = 1; i <= 6; i++) {
      const ingredient =
        recipeResult[`strIngredient${i}` as keyof RecipeDetailType];
      const measure = recipeResult[`strMeasure${i}` as keyof RecipeDetailType];

      if (ingredient && measure) {
        ingredients.push(
          <li key={i} className="text-lg font-normal">
            {ingredient} - {measure}
          </li>
        );
      } else if (ingredient && !measure) {
        ingredients.push(
          <li key={i} className="text-lg font-normal">
            {ingredient}
          </li>
        );
      }
    }

    return ingredients;
  };

  const handleAction = (recipe: RecipeDetailType) => {
    if (isFavoriteRecipe) removeRecipeFromFav(recipe.idDrink);
    else addRecipeToFav(recipe);
  };

  return (
    <>
      <DialogTitle
        as="h3"
        className="text-gray-900 text-4xl font-extrabold my-5 text-center"
      >
        {recipeResult.strDrink}
      </DialogTitle>
      <img
        src={recipeResult.strDrinkThumb}
        alt={`Imagen de ${recipeResult.strDrink}`}
        className="mx-auto w-96"
      />
      <DialogTitle
        as="h3"
        className="text-gray-900 text-2xl font-extrabold my-5"
      >
        Ingredientes y Cantidades
      </DialogTitle>
      {renderIngredients()}
      <DialogTitle
        as="h3"
        className="text-gray-900 text-2xl font-extrabold my-5"
      >
        Instrucciones
      </DialogTitle>
      <p className="text-lg">
        {recipeResult.strInstructionsES ?? recipeResult.strInstructions}
      </p>

      <div className="mt-5 flex justify-between gap-4">
        <button
          type="button"
          className="w-full rounded bg-gray-600 p-3 font-bold uppercase text-white shadow hover:bg-gray-500 transition-colors duration-300 hover:cursor-pointer"
          onClick={closeModal}
        >
          Cerrar
        </button>
        <button
          type="button"
          className="w-full rounded bg-orange-600 p-3 font-bold uppercase text-white shadow hover:bg-orange-500 transition-colors duration-300 hover:cursor-pointer"
          onClick={() => handleAction(recipeResult)}
        >
          {isFavoriteRecipe ? "Remover de Favoritos" : "Agregar a Favoritos"}
        </button>
      </div>
    </>
  );
}

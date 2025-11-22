import { StarIcon as StarIconOutline } from "@heroicons/react/24/outline";
import { StarIcon as StarIconSolid } from "@heroicons/react/24/solid";
import type { DrinkResultType, RecipeDetailType } from "../types";
import { useAppStore } from "../stores/useAppStore";
import { useMemo } from "react";

type DrinkCardProps = {
  drink: DrinkResultType;
};

export default function DrinkCard({ drink }: DrinkCardProps) {
  const selectRecipe = useAppStore((state) => state.selectRecipe);
  const recipeResult = useAppStore((state) => state.recipeResult);
  const openModal = useAppStore((state) => state.openModal);
  const favorites = useAppStore((state) => state.favorites);
  const addRecipeToFav = useAppStore((state) => state.addRecipeToFav);
  const removeRecipeFromFav = useAppStore((state) => state.removeRecipeFromFav);

  const isFavoriteRecipe = useMemo(
    () => favorites.some((r) => r.idDrink === drink.idDrink),
    [favorites, drink.idDrink]
  );

  const handleClick = async (drinkId: DrinkResultType["idDrink"]) => {
    await selectRecipe(drinkId);
    openModal("1");
  };

  const handleSave = async (drinkId: DrinkResultType["idDrink"]) => {
    if (favorites.some((r) => r.idDrink === drink.idDrink)) return;
    else if (recipeResult.idDrink === drink.idDrink)
      return addRecipeToFav(recipeResult);
    const result = (await selectRecipe(drinkId, true)) as RecipeDetailType;
    addRecipeToFav(result);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 max-w-2xl bg-orange-400 rounded-lg gap-3 shadow-2xl">
      <div className="overflow-hidden rounded-lg">
        <img
          className="h-full hover:scale-125 hover:rotate-2 transition duration-200"
          src={drink.strDrinkThumb}
          alt={`Imagen de ${drink}`}
        />
      </div>
      <div className="flex flex-col h-full gap-4 justify-evenly">
        <p className="text-center text-2xl pr-0 sm:text-3xl md:text-xl lg:text-2xl text-white font-extrabold sm:pr-3">
          {drink.strDrink}
        </p>
        <div className="flex justify-evenly my-10 sm:my-0">
          <div className="relative w-10 hover:cursor-pointer">
            <StarIconSolid
              className={`absolute inset-0 w-10 hover:text-gray-400 transition-all duration-300 text-white ${
                isFavoriteRecipe
                  ? "opacity-100 text-white pointer-events-auto"
                  : "opacity-0 text-white pointer-events-none"
              }`}
              onClick={() => removeRecipeFromFav(drink.idDrink)}
            />
            <StarIconOutline
              className={`absolute inset-0 w-10 hover:text-gray-400 transition-all duration-300 text-white ${
                isFavoriteRecipe
                  ? "opacity-0 text-white pointer-events-none"
                  : "opacity-100 text-white pointer-events-auto"
              }`}
              onClick={() => handleSave(drink.idDrink)}
            />
          </div>
          <button
            className="bg-orange-700 hover:bg-orange-800 transition-colors duration-300 hover:cursor-pointer p-2 border-none rounded-lg text-white font-bold"
            onClick={() => {
              handleClick(drink.idDrink);
            }}
          >
            Ver Receta
          </button>
        </div>
      </div>
    </div>
  );
}

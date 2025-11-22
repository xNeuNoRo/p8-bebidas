import { useAppStore } from "../stores/useAppStore";
import { lazy, useMemo } from "react";
const DrinkCard = lazy(() => import("../components/DrinkCard"));

export default function FavoritesPage() {
  const favorites = useAppStore((state) => state.favorites);
  const hasFavorites = useMemo(() => favorites.length, [favorites]);

  return (
    <>
      <h1 className="text-6xl font-extrabold">Favoritos</h1>
      {hasFavorites ? (
        <div className="grid grid-cols-1 my-10 px-14 sm:px-6 gap-10 md:grid-cols-2 xl:grid-cols-3 mx-auto">
          {favorites.map((d) => (
            <DrinkCard key={d.idDrink} drink={d} />
          ))}
        </div>
      ) : (
        <>
          <p className="my-25 text-center text-2xl">
            Aún no tienes bebidas en favoritos. Guarda tus recetas preferidas y
            aparecerán aquí 🍹
          </p>
        </>
      )}
    </>
  );
}

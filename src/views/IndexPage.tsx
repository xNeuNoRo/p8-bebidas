import { useMemo } from "react";
import { useAppStore } from "../stores/useAppStore";
import DrinkCard from "../components/DrinkCard";

export default function IndexPage() {
  const drinkResult = useAppStore((state) => state.drinkResult);

  const hasDrinks = useMemo(() => drinkResult.length, [drinkResult]);

  return (
    <>
      <h1 className="text-6xl text-center font-extrabold">Recetas</h1>

      {hasDrinks ? (
        <div className="grid grid-cols-1 my-10 px-14 sm:px-6 gap-10 md:grid-cols-2 xl:grid-cols-3 mx-auto">
          {drinkResult.map((d) => (
            <DrinkCard key={d.idDrink} drink={d} />
          ))}
        </div>
      ) : (
        <>
          <p className="my-15 text-center text-2xl">
            No hay resultados aun, utiliza el formulario para buscar recetas.
          </p>
        </>
      )}
    </>
  );
}

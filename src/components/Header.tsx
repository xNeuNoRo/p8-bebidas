import { useEffect, useMemo } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useAppStore } from "../stores/useAppStore";
import { useForm, type FieldErrors } from "react-hook-form";
import type { SearchParametersType } from "../types";

export default function Header() {
  const { pathname } = useLocation();
  const { register, handleSubmit } = useForm<SearchParametersType>();

  const isHome = useMemo(() => pathname === "/", [pathname]);
  const fetchCategories = useAppStore((state) => state.fetchCategories);
  const searchRecipes = useAppStore((state) => state.searchRecipes);
  const categories = useAppStore((state) => state.categories);
  const showNotification = useAppStore((state) => state.showNotification);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // Manejar el caso de errores directamente en el submit con React-Hook-Form
  const onError = (errors: FieldErrors<SearchParametersType>) => {
    if (errors.category) {
      showNotification(
        { text: "El campo de categoria es obligatorio!", error: true },
        5000
      );
    }

    if (errors.ingredient) {
      showNotification(
        { text: "El campo de ingrediente es obligatorio!", error: true },
        5000
      );
    }
  };

  const makeSearch = (data: SearchParametersType) => {
    searchRecipes(data);
  };

  return (
    <header
      className={
        isHome ? "bg-[url(/bg.jpg)] bg-center bg-cover" : "bg-slate-800"
      }
    >
      <div className="mx-auto container px-5 py-16">
        <div className="flex justify-between items-center">
          <div>
            <img className="w-32" src="/logo.svg" alt="Logotipo" />
          </div>
          <nav className="flex gap-5">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-orange-500 uppercase font-bold transition-colors duration-300"
                  : "text-white uppercase font-bold transition-colors duration-300"
              }
            >
              Inicio
            </NavLink>
            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                isActive
                  ? "text-orange-500 uppercase font-bold transition-colors duration-300"
                  : "text-white uppercase font-bold transition-colors duration-300"
              }
            >
              Favoritos
            </NavLink>
            <NavLink
              to="/generative-ai"
              className={({ isActive }) =>
                isActive
                  ? "text-orange-500 uppercase font-bold transition-colors duration-300"
                  : "text-white uppercase font-bold transition-colors duration-300"
              }
            >
              IA Generativa
            </NavLink>
          </nav>
        </div>
        {isHome && (
          <form
            className="md:w-1/2 2xl:w-1/3 bg-orange-400 my-32 p-10 rounded-lg shadow space-y-6"
            onSubmit={handleSubmit(makeSearch, onError)}
          >
            <div className="space-y-4 ">
              <label
                htmlFor="ingredient"
                className="block text-white uppercase font-extrabold text-lg"
              >
                Nombre o Ingredientes
              </label>
              <input
                id="ingredient"
                className="bg-white p-3 w-full rounded-lg focus:outline-none"
                type="text"
                placeholder="Nombre o ingrediente. Ej: Vodka, Tequila, Cafe, etc..."
                {...register("ingredient", {
                  required: true,
                })}
              />
            </div>
            <div className="space-y-4 ">
              <label
                htmlFor="category"
                className="block text-white uppercase font-extrabold text-lg"
              >
                Categoria
              </label>
              <select
                id="category"
                className="bg-white p-3 w-full rounded-lg focus:outline-none"
                {...register("category", {
                  required: true,
                })}
              >
                <option value="">-- Seleccione --</option>
                {categories.map((c) => (
                  <option key={c.strCategory}>{c.strCategory}</option>
                ))}
              </select>
            </div>

            <input
              type="submit"
              value="Buscar Recetas"
              className="cursor-pointer bg-orange-800 hover:bg-orange-900 text-white font-extrabold w-full p-2 rounded-lg uppercase"
            />
          </form>
        )}
      </div>
    </header>
  );
}

import { lazy, Suspense } from "react";
import { useForm, type FieldErrors } from "react-hook-form";
import type { AiPromptType } from "../types";
import { useAppStore } from "../stores/useAppStore";
const ReactMarkdown = lazy(() => import("react-markdown"));
import remarkGfm from "remark-gfm";

export default function GenerateAI() {
  const { register, handleSubmit } = useForm<AiPromptType>();
  const showNotification = useAppStore((state) => state.showNotification);
  const generateRecipe = useAppStore((state) => state.generateRecipe);
  const isGenerating = useAppStore((state) => state.isGenerating);
  const recipe = useAppStore((state) => state.recipe);

  const handleAi = async (data: AiPromptType) => {
    await generateRecipe(data);
  };

  const onError = (errors: FieldErrors<AiPromptType>) => {
    if (errors.prompt) {
      showNotification(
        { text: "Debes proporcionar un prompt valido!", error: true },
        5000
      );
    }
  };

  return (
    <>
      <h1 className="text-6xl font-extrabold">Generar Receta con IA</h1>

      <div className="max-w-4xl mx-auto">
        <form
          onSubmit={handleSubmit(handleAi, onError)}
          className="flex flex-col space-y-3 py-15"
        >
          <div className="border-2 bg-white border-slate-800 relative rounded-xl">
            <input
              id="prompt"
              className="rounded-xl p-4 max-w-2xl w-full focus:outline-none bg-white border-none appearance-none"
              placeholder="Genera una receta con ingredientes. Ej. Bebida con Tequila y Fresa"
              {...register("prompt", {
                required: true,
              })}
            />
            <button
              type="submit"
              aria-label="Enviar"
              className={`cursor-pointer absolute top-1/2 right-5 transform -translate-x-1/2 -translate-y-1/2 ${
                isGenerating ? "cursor-not-allowed opacity-50" : ""
              }`}
              disabled={isGenerating}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="w-10 h-10"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m15 11.25-3-3m0 0-3 3m3-3v7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
            </button>
          </div>
        </form>

        {isGenerating && (
          <>
            <div className="relative w-10 h-10 mx-auto pb-5">
              <div className="absolute w-full h-full bg-gray-800 opacity-60 rounded-full animate-bounce"></div>
              <div className="absolute w-full h-full bg-gray-800 opacity-60 rounded-full animate-bounce animation-delay-200"></div>
            </div>
            <p className="text-center animate-blink pb-10">Generando...</p>
          </>
        )}
        {recipe.length > 0 && (
          <div className="relative">
            <a href="https://chatgpt.com/">
              <img
                className="absolute w-10 h-10 rounded-full left-0 transform -translate-x-20 translate-y-6 filter hover:brightness-75 transition-all duration-300 hover:cursor-pointer"
                src="/chatgpt-logo.jpg"
                alt="Logotipo de ChatGPT"
              />
            </a>
            <div className="prose max-w-full overflow-x-auto p-5 bg-slate-200 shadow-2xl rounded-lg border-2 border-black">
              {/* La libreria de ReactMarkdown lo lee como markdown y luego lo lee como html */}
              {/* El plugin remarkGfm transforma los caracteres como ### => h3 # => h1 y asi sucesivamente */}
              <Suspense fallback="Cargando...">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {recipe}
                </ReactMarkdown>
              </Suspense>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

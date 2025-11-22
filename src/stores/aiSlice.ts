import type { StateCreator } from "zustand";
import type { AiPromptType } from "../types";
import AiService from "../services/AiService";

export type AiSliceType = {
  recipe: string;
  isGenerating: boolean;
  generateRecipe: (prompData: AiPromptType) => Promise<void>;
};

export const createAiSlice: StateCreator<AiSliceType> = (set) => ({
  recipe: "",
  isGenerating: false,
  generateRecipe: async (promptData) => {
    set({ recipe: "", isGenerating: true });
    const data = await AiService.generateRecipe(promptData);
    for await (const textPart of data) {
      set((state) => ({ recipe: state.recipe + textPart }));
    }
    set({ isGenerating: false });
  },
});

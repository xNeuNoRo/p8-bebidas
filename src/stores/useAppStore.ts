import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { createRecipesSlice, type RecipesSliceType } from "./recipeSlice";
import { createModalSlice, type ModalSliceType } from "./modalSlice";
import { createFavoriteSlice, type FavoriteSliceType } from "./favoriteSlice";
import {
  createNotificationSlice,
  type NotificationSliceType,
} from "./notificationSlice";
import { createAiSlice, type AiSliceType } from "./aiSlice";

export const useAppStore = create<
  RecipesSliceType &
    ModalSliceType &
    FavoriteSliceType &
    NotificationSliceType &
    AiSliceType
>()(
  devtools(
    persist(
      (...args) => ({
        ...createRecipesSlice(...args),
        ...createModalSlice(...args),
        ...createFavoriteSlice(...args),
        ...createNotificationSlice(...args),
        ...createAiSlice(...args),
      }),
      {
        name: "favoritesStorage",
        partialize: (state) => ({
          favorites: state.favorites,
        }),
      }
    )
  )
);

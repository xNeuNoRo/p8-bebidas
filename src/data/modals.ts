import type { FC } from "react";
import RecipeDetail from "../components/RecipeDetail";

export type Modal = {
  id: string;
  component: FC;
};

export const modalList: Modal[] = [{ id: "1", component: RecipeDetail }];

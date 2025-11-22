import { createOpenRouter } from "@openrouter/ai-sdk-provider";

export const openRouterAPI = createOpenRouter({
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY,
});

import { create } from "zustand";

import type { AIRecommendation }
from "../utils/aiRecommendations";

interface AIStore {

  recommendations: AIRecommendation[];

  setRecommendations: (
    recommendations: AIRecommendation[]
  ) => void;

}

export const useAIStore =
create<AIStore>((set) => ({

  recommendations: [],

  setRecommendations: (
    recommendations
  ) =>
    set({
      recommendations,
    }),

}));
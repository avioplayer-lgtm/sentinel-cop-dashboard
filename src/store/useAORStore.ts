import { create } from "zustand";
import { aors } from "../data/aors";

type AORStore = {
  selectedAOR: typeof aors[number];
  setAOR: (id: number) => void;
};

export const useAORStore =
  create<AORStore>((set) => ({
    selectedAOR: aors[0],

    setAOR: (id) =>
      set(() => ({
        selectedAOR:
          aors.find(
            (aor) => aor.id === id
          ) || aors[0],
      })),
  }));
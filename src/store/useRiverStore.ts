import { create } from "zustand";
import type { FloodGauge } from "../types/FloodGauge";

type RiverStore = {
  selectedGauge: FloodGauge | null;

  setSelectedGauge: (
    gauge: FloodGauge
  ) => void;
};

export const useRiverStore =
  create<RiverStore>((set) => ({

    selectedGauge: null,

    setSelectedGauge: (gauge) =>
      set({
        selectedGauge: gauge,
      }),

  }));
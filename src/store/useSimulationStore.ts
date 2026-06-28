import { create } from "zustand";

interface SimulationStore {

  tick: number;

  running: boolean;

  nextTick: () => void;

  start: () => void;

  stop: () => void;

}

export const useSimulationStore =
create<SimulationStore>((set) => ({

  tick: 0,

  running: true,

  nextTick: () =>

    set(state => ({
      tick: state.tick + 1,
    })),

  start: () =>
    set({
      running: true,
    }),

  stop: () =>
    set({
      running: false,
    }),

}));
import { create } from "zustand";

type LayerStore = {
  showResources: boolean;
  showIncidents: boolean;
  showRoutes: boolean;
  showAOR: boolean;
  showWeather: boolean;

  toggleResources: () => void;
  toggleIncidents: () => void;
  toggleRoutes: () => void;
  toggleAOR: () => void;
  toggleWeather: () => void;
};

export const useLayerStore =
  create<LayerStore>((set) => ({
    showResources: true,
    showIncidents: true,
    showRoutes: true,
    showAOR: true,
    showWeather: true,

    toggleResources: () =>
      set((state) => ({
        showResources: !state.showResources,
      })),

    toggleIncidents: () =>
      set((state) => ({
        showIncidents: !state.showIncidents,
      })),

    toggleRoutes: () =>
      set((state) => ({
        showRoutes: !state.showRoutes,
      })),

    toggleAOR: () =>
      set((state) => ({
        showAOR: !state.showAOR,
      })),

    toggleWeather: () =>
      set((state) => ({
        showWeather: !state.showWeather,
      })),
  }));
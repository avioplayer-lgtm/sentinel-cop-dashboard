import { create } from "zustand";
import { persist } from "zustand/middleware";
import { aors as operationalAORs } from "../data/aors";

export type ManagedAORStatus = "Active" | "Standby";

export type ManagedAOR = {
  id: number;
  name: string;
  responsibleUnit: string;
  state: string;
  districts: string[];
  latitude: number;
  longitude: number;
  defaultZoom: number;
  status: ManagedAORStatus;
};

export type ManagedAORInput = {
  name: string;
  responsibleUnit: string;
  state: string;
  districts: string[];
  latitude: number;
  longitude: number;
  defaultZoom: number;
  status: ManagedAORStatus;
};

type AORManagementStore = {
  aors: ManagedAOR[];
  addAOR: (input: ManagedAORInput) => void;
  updateAOR: (
    id: number,
    input: ManagedAORInput
  ) => void;
  deleteAOR: (id: number) => void;
  getAORById: (id: number) => ManagedAOR | undefined;
  getActiveAORs: () => ManagedAOR[];
};

const seedAORs: ManagedAOR[] =
  operationalAORs.map((aor) => ({
    id: aor.id,
    name: aor.name,
    responsibleUnit: "",
    state: "",
    districts: aor.districts,
    latitude: aor.center[0],
    longitude: aor.center[1],
    defaultZoom: aor.zoom,
    status: "Active",
  }));

const cleanInput = (
  id: number,
  input: ManagedAORInput
): ManagedAOR => ({
  id,
  name: input.name.trim(),
  responsibleUnit:
    input.responsibleUnit.trim(),
  state: input.state.trim(),
  districts: input.districts
    .map((district) => district.trim())
    .filter(Boolean),
  latitude: input.latitude,
  longitude: input.longitude,
  defaultZoom: input.defaultZoom,
  status: input.status,
});

const canSaveAOR = (
  aors: ManagedAOR[],
  input: ManagedAORInput,
  currentId?: number
) => {
  const name = input.name
    .trim()
    .toLowerCase();

  const hasDistricts =
    input.districts.some(
      (district) =>
        district.trim().length > 0
    );

  const hasDuplicateName =
    aors.some(
      (aor) =>
        aor.id !== currentId &&
        aor.name.trim().toLowerCase() === name
    );

  return (
    name.length > 0 &&
    hasDistricts &&
    !hasDuplicateName
  );
};

export const useAORManagementStore =
  create<AORManagementStore>()(
    persist(
      (set, get) => ({
        aors: seedAORs,

        addAOR: (input) =>
          set((state) => {
            if (
              !canSaveAOR(state.aors, input)
            ) {
              return state;
            }

            const nextId =
              Math.max(
                0,
                ...state.aors.map(
                  (aor) => aor.id
                )
              ) + 1;

            return {
              aors: [
                ...state.aors,
                cleanInput(nextId, input),
              ],
            };
          }),

        updateAOR: (id, input) =>
          set((state) => {
            if (
              !canSaveAOR(
                state.aors,
                input,
                id
              )
            ) {
              return state;
            }

            return {
              aors: state.aors.map((aor) =>
                aor.id === id
                  ? cleanInput(id, input)
                  : aor
              ),
            };
          }),

        deleteAOR: (id) =>
          set((state) => ({
            aors: state.aors.filter(
              (aor) => aor.id !== id
            ),
          })),

        getAORById: (id) =>
          get().aors.find(
            (aor) => aor.id === id
          ),

        getActiveAORs: () =>
          get().aors.filter(
            (aor) =>
              aor.status === "Active"
          ),
      }),
      {
        name: "sentinel-aor-management",
      }
    )
  );

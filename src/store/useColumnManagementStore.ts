import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ColumnStatus =
  | "Ready"
  | "Moving"
  | "Staged"
  | "Halted"
  | "Completed";

export type ColumnLocation = {
  latitude: number;
  longitude: number;
  label: string;
};

export type ManagedColumn = {
  id: number;
  name: string;
  parentUnit: string;
  commander: string;
  contactNumber: string;
  strength: number;
  status: ColumnStatus;
  mission: string;
  fuelPercent: number;
  rationsPercent: number;
  medicalPercent: number;
  vehicleServiceabilityPercent: number;
  equipment: string[];
  vehicles: string[];
  currentLocation: ColumnLocation | null;
  destination: ColumnLocation | null;
};

export type ManagedColumnInput = Omit<
  ManagedColumn,
  "id"
>;

type ColumnManagementStore = {
  columns: ManagedColumn[];
  selectedColumnId: number | null;
  setSelectedColumnId: (
    id: number | null
  ) => void;
  addColumn: (
    input: ManagedColumnInput
  ) => void;
  updateColumn: (
    id: number,
    input: ManagedColumnInput
  ) => void;
  deployColumn: (
    id: number,
    destination: ColumnLocation
  ) => void;
  updateColumnStatus: (
    id: number,
    status: ColumnStatus
  ) => void;
  deleteColumn: (id: number) => void;
  getColumnById: (
    id: number
  ) => ManagedColumn | undefined;
};

const seedColumns: ManagedColumn[] = [
  {
    id: 1,
    name: "Relief Column Alpha",
    parentUnit: "32 Infantry Brigade",
    commander: "Maj Avilesh",
    contactNumber: "+91 90000 11001",
    strength: 84,
    status: "Ready",
    mission:
      "Flood relief and evacuation support",
    fuelPercent: 82,
    rationsPercent: 76,
    medicalPercent: 88,
    vehicleServiceabilityPercent: 91,
    equipment: [
      "Inflatable Boats",
      "Generators",
      "Medical Kits",
    ],
    vehicles: [
      "2 x ALS",
      "1 x Ambulance",
      "1 x Recovery Vehicle",
    ],
    currentLocation: {
      latitude: 25.98,
      longitude: 84.11,
      label: "Siwan Staging Area",
    },
    destination: {
      latitude: 25.78,
      longitude: 84.74,
      label: "Saran Relief Node",
    },
  },
  {
    id: 2,
    name: "Engineer Column Bravo",
    parentUnit: "Eastern Command Cell",
    commander: "Capt Rao",
    contactNumber: "+91 90000 11002",
    strength: 52,
    status: "Staged",
    mission:
      "Bridge inspection and route opening",
    fuelPercent: 68,
    rationsPercent: 72,
    medicalPercent: 64,
    vehicleServiceabilityPercent: 79,
    equipment: [
      "Bailey Bridge Stores",
      "JCB",
      "Chainsaws",
    ],
    vehicles: [
      "1 x JCB",
      "2 x Engineer Trucks",
    ],
    currentLocation: {
      latitude: 23.36,
      longitude: 85.33,
      label: "Ranchi Transit Camp",
    },
    destination: {
      latitude: 23.8,
      longitude: 85.8,
      label: "Forward Bridge Site",
    },
  },
];

const cleanList = (items: string[]) =>
  items
    .map((item) => item.trim())
    .filter(Boolean);

const cleanColumnInput = (
  id: number,
  input: ManagedColumnInput
): ManagedColumn => ({
  ...input,
  id,
  name: input.name.trim(),
  parentUnit: input.parentUnit.trim(),
  commander: input.commander.trim(),
  contactNumber: input.contactNumber.trim(),
  strength: Math.max(0, input.strength),
  mission: input.mission.trim(),
  fuelPercent: input.fuelPercent,
  rationsPercent: input.rationsPercent,
  medicalPercent: input.medicalPercent,
  vehicleServiceabilityPercent:
    input.vehicleServiceabilityPercent,
  equipment: cleanList(input.equipment),
  vehicles: cleanList(input.vehicles),
});

export const useColumnManagementStore =
  create<ColumnManagementStore>()(
    persist(
      (set, get) => ({
        columns: seedColumns,
        selectedColumnId:
          seedColumns[0]?.id ?? null,

        setSelectedColumnId: (id) =>
          set({
            selectedColumnId: id,
          }),

        addColumn: (input) =>
          set((state) => {
            const nextId =
              Math.max(
                0,
                ...state.columns.map(
                  (column) => column.id
                )
              ) + 1;

            return {
              columns: [
                ...state.columns,
                cleanColumnInput(
                  nextId,
                  input
                ),
              ],
            };
          }),

        updateColumn: (id, input) =>
          set((state) => ({
            columns: state.columns.map(
              (column) =>
                column.id === id
                  ? cleanColumnInput(
                      id,
                      input
                    )
                  : column
            ),
          })),

        deployColumn: (id, destination) =>
          set((state) => ({
            columns: state.columns.map((column) =>
              column.id === id
                ? {
                    ...column,
                    destination,
                    status: "Moving",
                  }
                : column
            ),
            selectedColumnId: id,
          })),

        updateColumnStatus: (id, status) =>
          set((state) => ({
            columns: state.columns.map((column) =>
              column.id === id
                ? { ...column, status }
                : column
            ),
          })),

        deleteColumn: (id) =>
          set((state) => {
            const nextColumns =
              state.columns.filter(
              (column) => column.id !== id
            );

            return {
              columns: nextColumns,
              selectedColumnId:
                state.selectedColumnId === id
                  ? nextColumns[0]?.id ?? null
                  : state.selectedColumnId,
            };
          }),

        getColumnById: (id) =>
          get().columns.find(
            (column) => column.id === id
          ),
      }),
      {
        name: "sentinel-column-management",
      }
    )
  );

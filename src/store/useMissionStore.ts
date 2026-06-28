import { create } from "zustand";
import { useEventLogStore } from "./useEventLogStore";
import { missions as initialMissions } from "../data/missions";

export interface Mission {
  id: number;
  incidentId: number;
  resourceId: number;
  commander: string;
  status: "Assigned" | "Moving" | "On Scene" | "Completed";
  priority: "Low" | "Medium" | "High" | "Critical";
  assignedAt: string;
}

interface MissionStore {
  missions: Mission[];

  updateMissionStatus: (
    id: number,
    status: Mission["status"]
  ) => void;

  simulateTick: () => void;
}

export const useMissionStore =
create<MissionStore>((set) => ({

  missions: initialMissions,

  updateMissionStatus: (id, status) => {

    useEventLogStore
      .getState()
      .addEvent(
        "Mission",
        `Mission #${id} → ${status}`
      );

    set((state) => ({

      missions: state.missions.map((mission) =>
        mission.id === id
          ? {
              ...mission,
              status,
            }
          : mission
      ),

    }));

  },

  simulateTick: () =>

    set((state) => ({

      missions:

        state.missions.map((mission) => {

          let nextStatus = mission.status;

          switch (mission.status) {

            case "Assigned":
              nextStatus = "Moving";
              break;

            case "Moving":
              nextStatus = "On Scene";
              break;

            case "On Scene":
              nextStatus = "Completed";
              break;

            default:
              break;

          }

          if (nextStatus !== mission.status) {

            useEventLogStore
              .getState()
              .addEvent(
                "Mission",
                `Mission #${mission.id} → ${nextStatus}`
              );

          }

          return {
            ...mission,
            status: nextStatus,
          };

        }),

    })),

}));
import { create } from "zustand";

import { logistics as initialLogistics } from "../data/logistics";
import { consumeLogistics } from "../utils/resourceConsumption";
import { missions } from "../data/missions";

import type { Logistics } from "../types/Logistics";

interface LogisticsStore {

  logistics: Logistics[];

  simulateTick: () => void;

}

export const useLogisticsStore =
create<LogisticsStore>((set) => ({

  logistics: initialLogistics,

  simulateTick: () =>

    set((state) => ({

      logistics:

        state.logistics.map((item) => {

          const mission =
            missions.find(
              m =>
                m.resourceId ===
                item.resourceId
            );

          if (!mission)
            return item;

          return consumeLogistics(
            item,
            mission
          );

        }),

    })),

}));
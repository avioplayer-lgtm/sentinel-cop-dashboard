import { create } from "zustand";
import type { EventLog } from "../types/EventLog";

interface EventLogStore {

  events: EventLog[];

  addEvent: (
    type: EventLog["type"],
    message: string
  ) => void;

}

export const useEventLogStore =
create<EventLogStore>((set) => ({

  events: [],

  addEvent: (
    type,
    message
  ) =>

    set((state) => ({

      events: [

        {
          id: Date.now(),

          time:
            new Date().toLocaleTimeString(),

          type,

          message,

        },

        ...state.events,

      ],

    })),

}));
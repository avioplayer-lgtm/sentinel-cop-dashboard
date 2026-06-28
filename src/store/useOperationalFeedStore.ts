import { create } from "zustand";
import { persist } from "zustand/middleware";

export type OperationalFeedCategory =
  | "Flood"
  | "Weather"
  | "Mission"
  | "Logistics"
  | "Law & Order"
  | "Traffic"
  | "Infrastructure"
  | "Intelligence";

export type OperationalFeedSeverity =
  | "Critical"
  | "High"
  | "Medium"
  | "Low";

export type OperationalFeedEvent = {
  id: number;
  timestamp: string;
  category: OperationalFeedCategory;
  severity: OperationalFeedSeverity;
  title: string;
  description: string;
  source: string;
  latitude: number;
  longitude: number;
};

type OperationalFeedStore = {
  events: OperationalFeedEvent[];
  addEvent: (
    event: Omit<OperationalFeedEvent, "id">
  ) => void;
  clearEvents: () => void;
};

const demoEvents: OperationalFeedEvent[] = [
  {
    id: 1,
    timestamp: "2026-06-26T16:45:00+05:30",
    category: "Flood",
    severity: "Critical",
    title: "River gauge crossed danger mark",
    description:
      "Water level reported above danger mark near low-lying habitations. Evacuation liaison requested.",
    source: "CWC Gauge Network",
    latitude: 25.78,
    longitude: 84.74,
  },
  {
    id: 2,
    timestamp: "2026-06-26T16:31:00+05:30",
    category: "Mission",
    severity: "High",
    title: "Relief Column Alpha staged",
    description:
      "Column has completed loading and is ready to move towards Saran relief node.",
    source: "Ops Room",
    latitude: 25.98,
    longitude: 84.11,
  },
  {
    id: 3,
    timestamp: "2026-06-26T16:12:00+05:30",
    category: "Weather",
    severity: "High",
    title: "Heavy rainfall cell detected",
    description:
      "Convective rainfall activity developing over northern sector with elevated runoff risk.",
    source: "IMD Nowcast",
    latitude: 26.18,
    longitude: 84.38,
  },
  {
    id: 4,
    timestamp: "2026-06-26T15:58:00+05:30",
    category: "Infrastructure",
    severity: "Medium",
    title: "Bridge inspection pending",
    description:
      "Bailey bridge approach road requires engineer assessment before heavy vehicle movement.",
    source: "Engineer Cell",
    latitude: 23.8,
    longitude: 85.8,
  },
  {
    id: 5,
    timestamp: "2026-06-26T15:42:00+05:30",
    category: "Logistics",
    severity: "Medium",
    title: "Fuel stock below planning threshold",
    description:
      "Forward fuel point reports 62 percent stock. Replenishment convoy recommended before night movement.",
    source: "Logistics Desk",
    latitude: 23.36,
    longitude: 85.33,
  },
  {
    id: 6,
    timestamp: "2026-06-26T15:25:00+05:30",
    category: "Traffic",
    severity: "Medium",
    title: "Civilian traffic slowing route",
    description:
      "Mixed civilian traffic and stalled vehicles reported along primary movement corridor.",
    source: "Traffic Police Feed",
    latitude: 25.91,
    longitude: 84.45,
  },
  {
    id: 7,
    timestamp: "2026-06-26T15:08:00+05:30",
    category: "Law & Order",
    severity: "Low",
    title: "Crowd forming near distribution point",
    description:
      "Local police requested crowd control support near relief distribution queue.",
    source: "District Control Room",
    latitude: 25.86,
    longitude: 84.2,
  },
  {
    id: 8,
    timestamp: "2026-06-26T14:51:00+05:30",
    category: "Intelligence",
    severity: "Medium",
    title: "Social media distress cluster",
    description:
      "Multiple public posts indicate stranded families near river embankment village cluster.",
    source: "Open Source Cell",
    latitude: 26.02,
    longitude: 84.62,
  },
  {
    id: 9,
    timestamp: "2026-06-26T14:36:00+05:30",
    category: "Mission",
    severity: "Low",
    title: "Medical team arrived at camp",
    description:
      "Medical detachment reached temporary camp and established triage point.",
    source: "Medical Liaison",
    latitude: 25.7,
    longitude: 84.88,
  },
  {
    id: 10,
    timestamp: "2026-06-26T14:20:00+05:30",
    category: "Flood",
    severity: "High",
    title: "Embankment seepage reported",
    description:
      "Village volunteer network reports seepage on western embankment. Engineer verification tasked.",
    source: "Flood Hub",
    latitude: 26.11,
    longitude: 84.72,
  },
  {
    id: 11,
    timestamp: "2026-06-26T14:03:00+05:30",
    category: "Weather",
    severity: "Medium",
    title: "Wind gust advisory",
    description:
      "Gusty winds expected during storm passage. Temporary shelters advised to secure loose roofing.",
    source: "Weather Provider",
    latitude: 25.64,
    longitude: 84.55,
  },
  {
    id: 12,
    timestamp: "2026-06-26T13:47:00+05:30",
    category: "Logistics",
    severity: "Low",
    title: "Rations convoy departed",
    description:
      "Rations convoy departed logistics node with dry ration packets and potable water.",
    source: "Supply Column",
    latitude: 25.52,
    longitude: 84.31,
  },
  {
    id: 13,
    timestamp: "2026-06-26T13:29:00+05:30",
    category: "Infrastructure",
    severity: "High",
    title: "Helipad surface degraded",
    description:
      "Forward helipad reported soft surface after rainfall. Landing suitability downgraded pending inspection.",
    source: "Aviation Liaison",
    latitude: 34.53,
    longitude: 74.26,
  },
  {
    id: 14,
    timestamp: "2026-06-26T13:12:00+05:30",
    category: "Traffic",
    severity: "High",
    title: "Route obstruction confirmed",
    description:
      "Fallen tree and stranded bus blocking single-lane bridge approach on secondary route.",
    source: "Highway Patrol",
    latitude: 34.68,
    longitude: 74.41,
  },
  {
    id: 15,
    timestamp: "2026-06-26T12:56:00+05:30",
    category: "Intelligence",
    severity: "Low",
    title: "Satellite image queued",
    description:
      "Fresh Bhuvan imagery requested for suspected inundation expansion near river bend.",
    source: "Bhuvan Tasking",
    latitude: 25.9,
    longitude: 84.9,
  },
  {
    id: 16,
    timestamp: "2026-06-26T12:41:00+05:30",
    category: "Mission",
    severity: "Medium",
    title: "Boat team redeployed",
    description:
      "Boat team shifted from standby to rescue tasking after distress call verification.",
    source: "Rescue Coordination Cell",
    latitude: 25.83,
    longitude: 84.66,
  },
  {
    id: 17,
    timestamp: "2026-06-26T12:18:00+05:30",
    category: "Law & Order",
    severity: "Medium",
    title: "Access control requested",
    description:
      "Police requested barricading support to keep civilians away from weakened embankment.",
    source: "Police Control",
    latitude: 25.74,
    longitude: 84.59,
  },
  {
    id: 18,
    timestamp: "2026-06-26T11:59:00+05:30",
    category: "Flood",
    severity: "Low",
    title: "Water level stable",
    description:
      "Upstream gauge stable for two readings, but continued monitoring advised.",
    source: "River Intelligence Panel",
    latitude: 25.61,
    longitude: 84.17,
  },
  {
    id: 19,
    timestamp: "2026-06-26T11:42:00+05:30",
    category: "Logistics",
    severity: "Critical",
    title: "Ambulance unavailable",
    description:
      "Assigned ambulance reported mechanical fault. Alternate medical evacuation asset required.",
    source: "Medical Logistics",
    latitude: 23.62,
    longitude: 85.49,
  },
  {
    id: 20,
    timestamp: "2026-06-26T11:20:00+05:30",
    category: "Weather",
    severity: "Low",
    title: "Rainfall intensity reducing",
    description:
      "Radar trend indicates rainfall weakening over southern approach routes.",
    source: "IMD Radar",
    latitude: 23.28,
    longitude: 85.22,
  },
];

export const operationalFeedCategories: OperationalFeedCategory[] = [
  "Flood",
  "Weather",
  "Mission",
  "Logistics",
  "Law & Order",
  "Traffic",
  "Infrastructure",
  "Intelligence",
];

export const useOperationalFeedStore =
  create<OperationalFeedStore>()(
    persist(
      (set) => ({
        events: demoEvents,

        addEvent: (event) =>
          set((state) => {
            const nextId =
              Math.max(
                0,
                ...state.events.map(
                  (item) => item.id
                )
              ) + 1;

            return {
              events: [
                {
                  ...event,
                  id: nextId,
                },
                ...state.events,
              ],
            };
          }),

        clearEvents: () =>
          set({ events: [] }),
      }),
      {
        name: "sentinel-operational-feed",
      }
    )
  );

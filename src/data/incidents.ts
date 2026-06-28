import type { Incident } from "../types/Incident";

export const incidents: Incident[] = [
  {
    id: 1,
    aorId: 1,
    district: "Siwan",

    name: "Flood Report - Darauli",

    type: "Flood",

    severity: "High",

    lat: 25.98,
    lng: 84.11,

    status: "Open",

    timestamp: new Date().toISOString(),
  },

  {
    id: 2,
    aorId: 2,
    district: "Kupwara",

    name: "Bridge Collapse",

    type: "Bridge Damage",

    severity: "Critical",

    lat: 34.60,
    lng: 74.40,

    status: "Open",

    timestamp: new Date().toISOString(),
  },
];
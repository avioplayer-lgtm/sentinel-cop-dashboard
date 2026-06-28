export interface Incident {

  id: number;

  name: string;

  type:
    | "Flood"
    | "Road Block"
    | "Medical"
    | "Law & Order"
    | "Bridge Damage";

  severity:
    | "Low"
    | "Medium"
    | "High"
    | "Critical";

  district: string;

  aorId: number;

  lat: number;

  lng: number;

  status:
    | "Open"
    | "Assigned"
    | "Resolved";

  timestamp: string;

}
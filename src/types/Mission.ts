export interface Mission {

  id: number;

  incidentId: number;

  resourceId: number;

  commander: string;

  status:
    | "Assigned"
    | "Moving"
    | "On Scene"
    | "Completed";

  priority:
    | "Low"
    | "Medium"
    | "High"
    | "Critical";

  assignedAt: string;

}
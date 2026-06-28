export interface EventLog {

  id: number;

  time: string;

  type:
    | "Mission"
    | "Flood"
    | "Incident"
    | "System";

  message: string;

}
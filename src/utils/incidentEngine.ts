import type { Incident } from "../types/Incident";

export function getIncidentPriority(
  incident: Incident
): number {

  let score = 0;

  switch (incident.severity) {

    case "Critical":
      score += 100;
      break;

    case "High":
      score += 75;
      break;

    case "Medium":
      score += 50;
      break;

    case "Low":
      score += 25;
      break;

  }

  if (incident.status === "Open")
    score += 20;

  if (incident.type === "Flood")
    score += 20;

  return score;

}

export function rankIncidents(
  incidents: Incident[]
) {

  return [...incidents].sort(
    (a, b) =>
      getIncidentPriority(b) -
      getIncidentPriority(a)
  );

}
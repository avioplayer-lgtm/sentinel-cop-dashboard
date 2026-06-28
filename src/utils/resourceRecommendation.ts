import { resources } from "../data/resources";
import type { Incident } from "../types/Incident";

export function recommendResource(incident: Incident) {
  const candidates = resources.filter(
    (resource) =>
      resource.available &&
      resource.aorId === incident.aorId
  );

  if (candidates.length === 0) {
    return null;
  }

  const scoredResources = candidates.map((resource) => {
    const distance = Math.sqrt(
      Math.pow(resource.lat - incident.lat, 2) +
      Math.pow(resource.lng - incident.lng, 2)
    );

    let score = 0;
    
    // Capability Match

switch (incident.type) {

  case "Flood":

    if (resource.type === "troop")
      score += 35;

    if (resource.type === "engineer")
      score += 20;

    break;

  case "Bridge Damage":

    if (resource.type === "engineer")
      score += 50;

    break;

  case "Medical":

    if (resource.type === "medical")
      score += 50;

    break;

  case "Law & Order":

    if (resource.type === "troop")
      score += 50;

    break;

}

    // Operational Readiness
    score += resource.readiness * 0.25;

    // Personnel Strength
    score += resource.personnel * 0.20;

    // Equipment Availability
    score += resource.equipment * 0.20;

    // Mobility
    score += resource.mobility * 0.15;

    // Fuel State
    score += resource.fuel * 0.10;

    // Lower fatigue is better
    score += (100 - resource.fatigue) * 0.10;

    // Penalize distance
    score -= distance * 10;

    return {
      resource,
      score,
      distance,
    };
  });

  scoredResources.sort(
    (a, b) => b.score - a.score
  );

  return scoredResources[0];
}
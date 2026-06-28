import { resources } from "../data/resources";
import { calculateDistance } from "./distance";

export function findNearestResource(
  lat: number,
  lng: number
) {
  let nearest = resources[0];

  let minDistance =
    calculateDistance(
      lat,
      lng,
      nearest.lat,
      nearest.lng
    );

  for (const resource of resources) {
    const distance =
      calculateDistance(
        lat,
        lng,
        resource.lat,
        resource.lng
      );

    if (distance < minDistance) {
      minDistance = distance;
      nearest = resource;
    }
  }

  return {
    resource: nearest,
    distance: minDistance.toFixed(1),
  };
}
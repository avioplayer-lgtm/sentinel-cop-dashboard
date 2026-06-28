export function calculateETA(
  distanceKm: number,
  speedKmPerHour: number
) {
  const hours =
    distanceKm / speedKmPerHour;

  const minutes =
    Math.round(hours * 60);

  return minutes;
}
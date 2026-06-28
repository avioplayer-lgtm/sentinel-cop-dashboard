import type { ColumnLocation } from "../store/useColumnManagementStore";

const AVERAGE_COLUMN_SPEED_KPH = 35;

export type ColumnRouteMetrics = {
  distanceKm: number;
  eta: string;
};

export function calculateColumnRouteDistanceKm(
  start: ColumnLocation,
  end: ColumnLocation
) {
  const earthRadiusKm = 6371;
  const toRadians = (value: number) => (value * Math.PI) / 180;
  const lat1 = toRadians(start.latitude);
  const lat2 = toRadians(end.latitude);
  const deltaLat = toRadians(end.latitude - start.latitude);
  const deltaLng = toRadians(end.longitude - start.longitude);
  const a =
    Math.sin(deltaLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLng / 2) ** 2;

  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function estimateColumnTravelTime(distanceKm: number) {
  const totalMinutes = Math.max(
    1,
    Math.round((distanceKm / AVERAGE_COLUMN_SPEED_KPH) * 60)
  );
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return hours === 0 ? `${minutes} min` : `${hours} hr ${minutes} min`;
}

export function getColumnRouteMetrics(
  start: ColumnLocation | null,
  end: ColumnLocation | null
): ColumnRouteMetrics | null {
  if (!start || !end) {
    return null;
  }

  const distanceKm = calculateColumnRouteDistanceKm(start, end);
  return { distanceKm, eta: estimateColumnTravelTime(distanceKm) };
}

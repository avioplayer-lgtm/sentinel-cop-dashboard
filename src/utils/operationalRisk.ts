export function calculateOperationalRisk(
  floodScore: number,
  civilRisk: number,
  routeRisk: number
) {
  return Math.round(
    (
      floodScore +
      civilRisk +
      routeRisk
    ) / 3
  );
}
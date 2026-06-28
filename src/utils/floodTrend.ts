export interface FloodTrend {
  direction: "up" | "down" | "steady";
  change: number;
}

export function getFloodTrend(
  currentWL: number,
  previousWL: number
): FloodTrend {
  const change = Number(
    (currentWL - previousWL).toFixed(2)
  );

  if (change > 0) {
    return {
      direction: "up",
      change,
    };
  }

  if (change < 0) {
    return {
      direction: "down",
      change,
    };
  }

  return {
    direction: "steady",
    change: 0,
  };
}
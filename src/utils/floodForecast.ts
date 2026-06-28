export interface FloodForecast {
  hoursToDanger: number | null;
  status: string;
}

export function getFloodForecast(
  currentWL: number,
  previousWL: number,
  dangerWL: number
): FloodForecast {

  const riseRate =
    currentWL - previousWL;

  // Already above danger level
  if (currentWL >= dangerWL) {
    return {
      hoursToDanger: 0,
      status: "Already Above DL",
    };
  }

  // Falling or steady
  if (riseRate <= 0) {
    return {
      hoursToDanger: null,
      status: "No Immediate Threat",
    };
  }

  const hours =
    (dangerWL - currentWL) /
    riseRate;

  return {
    hoursToDanger:
      Number(hours.toFixed(1)),
    status:
      hours < 6
        ? "Likely Today"
        : hours < 24
        ? "Within 24 hrs"
        : "Monitor",
  };
}
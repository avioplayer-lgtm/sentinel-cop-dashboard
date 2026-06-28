import { floodGauges } from "../data/floodGauges";
import { getFloodScore } from "./floodEngine";

export function getDistrictFloodRisk(
  district: string
) {
  const gauges =
    floodGauges.filter(
      (gauge) =>
        gauge.district === district
    );

  if (!gauges.length)
    return 0;

  const total =
    gauges.reduce(
      (sum, gauge) =>
        sum +
        getFloodScore(
          gauge.currentWL,
          gauge.dangerWL
        ),
      0
    );

  return Math.round(
    total / gauges.length
  );
}
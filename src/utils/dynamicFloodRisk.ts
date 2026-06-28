import { floodGauges } from "../data/floodGauges";
import { getFloodScore } from "./floodEngine";
import { riverNetwork } from "../data/riverNetwork";

export function getDynamicFloodRisk(
  district: string
) {

  const gauges =
    floodGauges.filter(
      gauge =>
        gauge.district === district
    );

  let score = 0;

  if (gauges.length) {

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

    score =
      total /
      gauges.length;

  }

  floodGauges.forEach(
    gauge => {

      const affected =
        riverNetwork[
          gauge.name as keyof typeof riverNetwork
        ];

      if (
        affected &&
        affected.includes(
          district
        )
      ) {

        const upstream =
          getFloodScore(
            gauge.currentWL,
            gauge.dangerWL
          );

        score +=
          upstream * 0.25;

      }

    }
  );

  return Math.min(
    100,
    Math.round(score)
  );

}
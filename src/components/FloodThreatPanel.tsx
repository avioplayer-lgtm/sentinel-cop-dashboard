import {
  floodGauges,
} from "../data/floodGauges";

import {
  getFloodStatus,
} from "../utils/floodRisk";

import {
  getHighestThreat,
  getAverageFloodScore,
} from "../utils/floodEngine";

import {
  useAORStore,
} from "../store/useAORStore";

import {
  getFloodTrend,
} from "../utils/floodTrend";

export default function FloodThreatPanel() {

  const { selectedAOR } =
    useAORStore();

  const gauges =
    floodGauges.filter(
      (gauge) =>
        gauge.aorId ===
        selectedAOR.id
    );

  if (!gauges.length)
    return null;

  const highest =
    getHighestThreat(
      gauges
    );

  const floodScore =
    getAverageFloodScore(
      gauges
    );

  return (
    <div
      className="
      bg-slate-900
      border
      border-slate-800
      rounded-xl
      p-4
      mb-4
      "
    >
      <h3
        className="
        font-semibold
        mb-3
        "
      >
        Flood Threat
      </h3>

      {gauges.map((gauge) => {

        const trend =
          getFloodTrend(
            gauge.currentWL,
            gauge.previousWL
          );

        return (
          <div
            key={gauge.id}
            className="
            flex
            justify-between
            text-sm
            py-1
            "
          >
            <span>
              {gauge.name}
            </span>

            <span>
              {
                getFloodStatus(
                  gauge.currentWL,
                  gauge.dangerWL
                )
              }

              {" "}

              {trend.direction === "up"
  ? "▲"
  : trend.direction === "down"
  ? "▼"
  : "▬"}

{" "}

({trend.change > 0 ? "+" : ""}
{trend.change}m)
            </span>
          </div>
        );
      })}

      <hr className="my-3 border-slate-700" />

      <p>
        Highest Threat:
      </p>

      <p
        className="
        text-red-400
        "
      >
        {highest.name}
      </p>

      <p className="mt-3">
        Flood Score:
      </p>

      <p
        className="
        text-cyan-400
        text-xl
        font-bold
        "
      >
        {floodScore}
      </p>

    </div>
  );
}
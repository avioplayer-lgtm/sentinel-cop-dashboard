import { useRiverStore } from "../store/useRiverStore";

export default function RiverIntelligencePanel() {

  const { selectedGauge } =
    useRiverStore();

  if (!selectedGauge) {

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

        <h3 className="font-semibold mb-3">
          River Intelligence
        </h3>

        <p className="text-slate-400 text-sm">
          Select a river gauge on the map.
        </p>

      </div>

    );

  }

  const gap =
    (
      selectedGauge.currentWL -
      selectedGauge.dangerWL
    ).toFixed(2);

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

      <h3 className="font-semibold mb-3">
        River Intelligence
      </h3>

      <div className="space-y-2 text-sm">

        <p>
          <strong>
            {selectedGauge.name}
          </strong>
        </p>

        <p>
          District:
          {" "}
          {selectedGauge.district}
        </p>

        <p>
          Current WL:
          {" "}
          {selectedGauge.currentWL} m
        </p>

        <p>
          Danger WL:
          {" "}
          {selectedGauge.dangerWL} m
        </p>

        <p>
          Gap:
          {" "}
          {gap} m
        </p>

        <p>
          Previous WL:
          {" "}
          {selectedGauge.previousWL} m
        </p>

      </div>

    </div>

  );

}
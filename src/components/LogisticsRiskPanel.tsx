import { useAORStore } from "../store/useAORStore";
import { getLogisticsRisk } from "../utils/logisticsRisk";

export default function LogisticsRiskPanel() {

  const { selectedAOR } =
    useAORStore();

  const risk =
    getLogisticsRisk(
      selectedAOR.id
    );
    console.log("Logistics Risk:", risk);
  const color =
    risk > 70
      ? "text-red-400"
      : risk > 40
      ? "text-yellow-400"
      : "text-green-400";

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

      <h3 className="font-semibold">
        Logistics Risk
      </h3>

      <p
        className={`text-3xl font-bold ${color}`}
      >
        {risk}
      </p>

      <p className={color}>

        {risk > 70
          ? "HIGH"
          : risk > 40
          ? "MEDIUM"
          : "LOW"}

      </p>

    </div>

  );

}
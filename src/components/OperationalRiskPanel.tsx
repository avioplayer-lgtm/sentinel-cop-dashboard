interface Props {
  overallRisk: number;
  riskStatus: string;
  riskColor: string;
  floodScore: number;
  civilRisk: number;
  routeRisk: number;
}

export default function OperationalRiskPanel({
  overallRisk,
  riskStatus,
  riskColor,
  floodScore,
  civilRisk,
  routeRisk,
}: Props) {
  return (
    <div
      className="
      bg-slate-900
      border
      border-slate-800
      rounded-xl
      p-4
      mt-4
      mb-4
      "
    >
      <h3 className="font-semibold">
        Operational Risk
      </h3>

      <p
        className={`
        text-2xl
        font-bold
        ${riskColor}
        `}
      >
        {overallRisk}
      </p>

      <p className={riskColor}>
        {riskStatus}
      </p>

      <div className="mt-2 text-sm">
        <p>Flood: {floodScore}</p>

        <p>Civil: {civilRisk}</p>

        <p>Route: {routeRisk}</p>
      </div>
    </div>
  );
}
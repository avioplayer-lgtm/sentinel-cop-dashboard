import { getAlerts } from "../utils/alertEngine";
import { floodGauges } from "../data/floodGauges";
import { useAORStore } from "../store/useAORStore";

export default function AlertsPanel() {
  const { selectedAOR } = useAORStore();

  const gauges =
    floodGauges.filter(
      (gauge) =>
        gauge.aorId ===
        selectedAOR.id
    );

  const alerts =
    getAlerts(gauges);

  return (
    <>
      <h2 className="text-lg font-semibold mb-4">
        Alerts & Intelligence
      </h2>

      <div className="space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`
              rounded-xl
              p-4
              border
              ${
                alert.severity === "critical"
                  ? "bg-red-950 border-red-800"
                  : alert.severity === "warning"
                  ? "bg-amber-950 border-amber-800"
                  : "bg-slate-900 border-slate-800"
              }
            `}
          >
            {alert.title}
          </div>
        ))}
      </div>
    </>
  );
}
import { useColumnManagementStore } from "../store/useColumnManagementStore";
import { getColumnRouteMetrics } from "../utils/columnRoute";

export default function ActiveDeploymentsPanel() {
  const columns =
  useColumnManagementStore(
    (state) => state.columns
  );

const movingColumns =
  columns.filter(
    (column) =>
      column.status === "Moving"
  );

  return (
    <section className="mb-4 rounded-xl border border-slate-800 bg-slate-900 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold">Active Deployments</h3>
        <span className="text-xs font-semibold text-cyan-300">
          {movingColumns.length} MOVING
        </span>
      </div>

      {movingColumns.length === 0 ? (
        <p className="text-sm text-slate-400">
          No columns currently moving.
        </p>
      ) : (
        <div className="space-y-2">
          {movingColumns.map((column) => {
            const metrics = getColumnRouteMetrics(
              column.currentLocation,
              column.destination
            );

            return (
              <div
                key={column.id}
                className="rounded-lg border border-slate-700 p-3 text-sm"
              >
                <p className="font-medium text-slate-100">{column.name}</p>
                <p className="mt-1 truncate text-amber-300">
                  {column.destination?.label ?? "Destination pending"}
                </p>
                <div className="mt-2 flex justify-between text-xs text-slate-400">
                  <span>
                    {metrics
                      ? `${metrics.distanceKm.toFixed(1)} km`
                      : "Route pending"}
                  </span>
                  <span>{metrics?.eta ?? "ETA pending"}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

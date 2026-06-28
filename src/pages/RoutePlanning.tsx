import { useMemo } from "react";
import L from "leaflet";
import {
  MapContainer,
  Marker,
  Polyline,
  TileLayer,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import {
  type ColumnLocation,
  type ManagedColumn,
  useColumnManagementStore,
} from "../store/useColumnManagementStore";
import { getColumnRouteMetrics } from "../utils/columnRoute";

type RouteAssessment = {
  roadCondition: string;
  traffic: string;
  floodRisk: string;
  bridgeStatus: string;
  alternativeRouteAvailable: string;
};

const currentMarkerIcon = L.divIcon({
  className: "",
  html: '<div style="width:18px;height:18px;border-radius:9999px;background:#22d3ee;border:3px solid #083344;box-shadow:0 0 0 2px rgba(34,211,238,.35);"></div>',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

const destinationMarkerIcon = L.divIcon({
  className: "",
  html: '<div style="width:18px;height:18px;border-radius:9999px;background:#f59e0b;border:3px solid #451a03;box-shadow:0 0 0 2px rgba(245,158,11,.35);"></div>',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

const routeAssessment: RouteAssessment = {
  roadCondition: "Partially serviceable",
  traffic: "Moderate military movement",
  floodRisk: "Elevated near low-lying crossings",
  bridgeStatus: "One bridge requires inspection",
  alternativeRouteAvailable: "Yes, northern bypass available",
};

function formatLocation(
  location: ColumnLocation | null
) {
  if (!location) {
    return "Not assigned";
  }

  return location.label || `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`;
}

function getRouteStatus(
  column: ManagedColumn | undefined
) {
  if (!column) {
    return "No column selected";
  }

  if (
    !column.currentLocation ||
    !column.destination
  ) {
    return "Route incomplete";
  }

  if (column.status === "Halted") {
    return "Movement halted";
  }

  if (column.status === "Completed") {
    return "Movement complete";
  }

  return "Route available";
}

function RouteMap({
  currentLocation,
  destination,
  compact = false,
}: {
  currentLocation: ColumnLocation | null;
  destination: ColumnLocation | null;
  compact?: boolean;
}) {
  const centerLocation =
    currentLocation || destination;

  const center: [number, number] =
    centerLocation
      ? [
          centerLocation.latitude,
          centerLocation.longitude,
        ]
      : [25.98, 84.11];

  const routePositions:
    | [number, number][]
    | null =
    currentLocation && destination
      ? [
          [
            currentLocation.latitude,
            currentLocation.longitude,
          ],
          [
            destination.latitude,
            destination.longitude,
          ],
        ]
      : null;

  return (
    <div
      className={`${compact ? "h-64" : "h-[520px]"} overflow-hidden border border-slate-800 bg-slate-900`}
    >
      <MapContainer
        key={`${currentLocation?.latitude ?? "none"}-${destination?.latitude ?? "none"}`}
        center={center}
        zoom={routePositions ? 8 : 6}
        className="h-full w-full"
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {routePositions && (
          <Polyline
            positions={routePositions}
            pathOptions={{
              color: "#22d3ee",
              weight: 4,
              opacity: 0.9,
            }}
          />
        )}
        {currentLocation && (
          <Marker
            position={[
              currentLocation.latitude,
              currentLocation.longitude,
            ]}
            icon={currentMarkerIcon}
          />
        )}
        {destination && (
          <Marker
            position={[
              destination.latitude,
              destination.longitude,
            ]}
            icon={destinationMarkerIcon}
          />
        )}
      </MapContainer>
    </div>
  );
}

function RoutePlanning({
  embedded = false,
}: {
  embedded?: boolean;
}) {
  const {
    columns,
    selectedColumnId,
    setSelectedColumnId,
  } =
    useColumnManagementStore();

  const selectedColumn = columns.find(
    (column) =>
      column.id === selectedColumnId
  );

  const routeMetrics = useMemo(() => {
    if (
      !selectedColumn?.currentLocation ||
      !selectedColumn.destination
    ) {
      return null;
    }

    return getColumnRouteMetrics(
      selectedColumn.currentLocation,
      selectedColumn.destination
    );
  }, [selectedColumn]);

  const routeStatus =
    getRouteStatus(selectedColumn);

  return (
    <div
      className={`${embedded ? "min-h-0" : "min-h-screen"} bg-slate-950 text-white`}
    >
      <header
        className={`border-b border-slate-800 ${
          embedded ? "px-4 py-4" : "px-6 py-5"
        }`}
      >
        <div
          className={
            embedded
              ? "flex flex-col gap-3"
              : "flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
          }
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-400">
              Sentinel COP Route Cell
            </p>

            <h1
              className={`mt-2 font-bold ${
                embedded ? "text-xl" : "text-3xl"
              }`}
            >
              Route Planning
            </h1>

            <p
              className={`mt-2 max-w-3xl text-sm text-slate-400 ${
                embedded ? "hidden" : ""
              }`}
            >
              Review column movement routes, destination posture and route risk indicators.
            </p>
          </div>

          <label className="block w-full max-w-sm">
            <span className="text-xs uppercase tracking-[0.18em] text-slate-500">
              Select Column
            </span>
            <select
              value={selectedColumnId ?? ""}
              onChange={(event) =>
                setSelectedColumnId(
                  event.target.value
                    ? Number(event.target.value)
                    : null
                )
              }
              className="mt-2 h-11 w-full border border-slate-700 bg-slate-900 px-3 text-sm text-white outline-none focus:border-cyan-600"
            >
              <option value="">
                Select deployment column
              </option>
              {columns.map((column) => (
                <option
                  key={column.id}
                  value={column.id}
                >
                  {column.name}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>

      <main
        className={
          embedded
            ? "space-y-4 px-4 py-4"
            : "grid gap-5 px-6 py-6 xl:grid-cols-[1fr_380px]"
        }
      >
        <section className="min-w-0 space-y-5">
          <div
            className={`grid gap-3 ${
              embedded ? "grid-cols-1" : "md:grid-cols-3"
            }`}
          >
            <div className="border border-slate-800 bg-slate-900 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Distance
              </p>
              <p className="mt-2 text-2xl font-bold text-cyan-300">
                {routeMetrics
                  ? `${routeMetrics.distanceKm.toFixed(1)} km`
                  : "N/A"}
              </p>
            </div>

            <div className="border border-slate-800 bg-slate-900 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Estimated Travel Time
              </p>
              <p className="mt-2 text-2xl font-bold text-amber-300">
                {routeMetrics
                  ? routeMetrics.eta
                  : "N/A"}
              </p>
            </div>

            <div className="border border-slate-800 bg-slate-900 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Route Status
              </p>
              <p className="mt-2 text-2xl font-bold text-emerald-300">
                {routeStatus}
              </p>
            </div>
          </div>

          <RouteMap
            currentLocation={
              selectedColumn?.currentLocation ?? null
            }
            destination={
              selectedColumn?.destination ?? null
            }
            compact={embedded}
          />
        </section>

        <aside className="space-y-5">
          <section className="border border-slate-800 bg-slate-900 p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500">
              Column Movement
            </p>

            <h2 className="mt-1 text-xl font-bold text-slate-100">
              {selectedColumn?.name ??
                "No Column Selected"}
            </h2>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-slate-500">
                  Current Location
                </p>
                <p className="mt-1 text-cyan-300">
                  {formatLocation(
                    selectedColumn?.currentLocation ?? null
                  )}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-slate-500">
                  Destination
                </p>
                <p className="mt-1 text-amber-300">
                  {formatLocation(
                    selectedColumn?.destination ?? null
                  )}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-slate-500">
                  Commander
                </p>
                <p className="mt-1 text-slate-300">
                  {selectedColumn?.commander ?? "N/A"}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-slate-500">
                  Mission
                </p>
                <p className="mt-1 text-slate-300">
                  {selectedColumn?.mission ?? "N/A"}
                </p>
              </div>
            </div>
          </section>

          <section className="border border-slate-800 bg-slate-900 p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500">
              Route Intelligence
            </p>

            <div className="mt-4 space-y-3 text-sm">
              {[
                [
                  "Road Condition",
                  routeAssessment.roadCondition,
                ],
                [
                  "Traffic",
                  routeAssessment.traffic,
                ],
                [
                  "Flood Risk",
                  routeAssessment.floodRisk,
                ],
                [
                  "Bridge Status",
                  routeAssessment.bridgeStatus,
                ],
                [
                  "Alternative Route Available",
                  routeAssessment.alternativeRouteAvailable,
                ],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="border border-slate-800 bg-slate-950 px-3 py-2"
                >
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-500">
                    {label}
                  </p>
                  <p className="mt-1 text-slate-200">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </main>
    </div>
  );
}

export default RoutePlanning;

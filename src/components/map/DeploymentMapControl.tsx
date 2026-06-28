import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import L from "leaflet";
import { Marker, Polyline, useMapEvents } from "react-leaflet";
import {
  type ColumnLocation,
  useColumnManagementStore,
} from "../../store/useColumnManagementStore";
import { useOperationalFeedStore } from "../../store/useOperationalFeedStore";
import { getColumnRouteMetrics } from "../../utils/columnRoute";

const currentLocationIcon = L.divIcon({
  className: "",
  html: '<div style="width:16px;height:16px;border-radius:9999px;background:#22d3ee;border:3px solid #083344;box-shadow:0 0 0 2px rgba(34,211,238,.35)"></div>',
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

const destinationIcon = L.divIcon({
  className: "",
  html: '<div style="width:16px;height:16px;border-radius:9999px;background:#f59e0b;border:3px solid #451a03;box-shadow:0 0 0 2px rgba(245,158,11,.35)"></div>',
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

function formatLocation(location: ColumnLocation | null) {
  if (!location) {
    return "Not assigned";
  }

  return (
    location.label ||
    `${location.latitude.toFixed(5)}, ${location.longitude.toFixed(5)}`
  );
}

export default function DeploymentMapControl() {
  const controlRef = useRef<HTMLDivElement | null>(null);
  const [isAwaitingDestination, setIsAwaitingDestination] =
    useState(false);

  const columns = useColumnManagementStore((state) => state.columns);
  const selectedColumnId = useColumnManagementStore(
    (state) => state.selectedColumnId
  );
  const setSelectedColumnId = useColumnManagementStore(
    (state) => state.setSelectedColumnId
  );
  const deployColumn = useColumnManagementStore(
    (state) => state.deployColumn
  );
  const addEvent = useOperationalFeedStore((state) => state.addEvent);

  const selectedColumn = columns.find(
    (column) => column.id === selectedColumnId
  );

  const routeMetrics = useMemo(
    () =>
      getColumnRouteMetrics(
        selectedColumn?.currentLocation ?? null,
        selectedColumn?.destination ?? null
      ),
    [selectedColumn?.currentLocation, selectedColumn?.destination]
  );

  const map = useMapEvents({
    click: ({ latlng }) => {
      if (!isAwaitingDestination || !selectedColumn) {
        return;
      }

      const destination: ColumnLocation = {
        latitude: latlng.lat,
        longitude: latlng.lng,
        label: `${latlng.lat.toFixed(5)}, ${latlng.lng.toFixed(5)}`,
      };

      deployColumn(selectedColumn.id, destination);
      addEvent({
        timestamp: new Date().toISOString(),
        category: "Mission",
        severity: "High",
        title: "Column Deployed",
        description: `Column ${selectedColumn.name} deployed towards selected destination.`,
        source: "Sentinel COP",
        latitude: destination.latitude,
        longitude: destination.longitude,
      });
      setIsAwaitingDestination(false);
    },
  });

  useEffect(() => {
    const control = controlRef.current;

    if (!control) {
      return;
    }

    L.DomEvent.disableClickPropagation(control);
    L.DomEvent.disableScrollPropagation(control);
  }, []);

  useEffect(() => {
    setIsAwaitingDestination(false);
  }, [selectedColumnId]);

  const routePositions: [number, number][] | null =
    selectedColumn?.currentLocation && selectedColumn.destination
      ? [
          [
            selectedColumn.currentLocation.latitude,
            selectedColumn.currentLocation.longitude,
          ],
          [
            selectedColumn.destination.latitude,
            selectedColumn.destination.longitude,
          ],
        ]
      : null;

  return (
    <>
      {createPortal(
        <div
          ref={controlRef}
          className="absolute right-3 top-3 z-[1000] w-[min(22rem,calc(100%-1.5rem))] border border-slate-700 bg-slate-950/95 p-3 text-white shadow-2xl backdrop-blur"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-400">
                Deployment Control
              </p>
              <p className="mt-1 text-sm font-bold text-slate-100">
                Mission Movement
              </p>
            </div>
            <span
              className={
                isAwaitingDestination
                  ? "text-xs font-semibold text-amber-300"
                  : "text-xs font-semibold text-slate-500"
              }
            >
              {isAwaitingDestination ? "TARGETING" : "STANDBY"}
            </span>
          </div>

          <select
            aria-label="Deployment column"
            value={selectedColumnId ?? ""}
            onChange={(event) =>
              setSelectedColumnId(
                event.target.value ? Number(event.target.value) : null
              )
            }
            className="mt-3 h-9 w-full border border-slate-700 bg-slate-900 px-2 text-sm outline-none focus:border-cyan-600"
          >
            <option value="">Select column</option>
            {columns.map((column) => (
              <option key={column.id} value={column.id}>
                {column.name}
              </option>
            ))}
          </select>

          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div className="border border-slate-800 bg-slate-900 p-2">
              <p className="uppercase tracking-[0.14em] text-slate-500">
                Destination
              </p>
              <p className="mt-1 truncate text-amber-300">
                {formatLocation(selectedColumn?.destination ?? null)}
              </p>
            </div>
            <div className="border border-slate-800 bg-slate-900 p-2">
              <p className="uppercase tracking-[0.14em] text-slate-500">
                Route
              </p>
              <p className="mt-1 text-cyan-300">
                {routeMetrics
                  ? `${routeMetrics.distanceKm.toFixed(1)} km / ${routeMetrics.eta}`
                  : "Not calculated"}
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={!selectedColumn?.currentLocation}
            onClick={() =>
              setIsAwaitingDestination((current) => !current)
            }
            className="mt-3 h-9 w-full border border-cyan-700 bg-cyan-950 text-sm font-bold text-cyan-100 hover:bg-cyan-900 disabled:cursor-not-allowed disabled:border-slate-700 disabled:bg-slate-900 disabled:text-slate-600"
          >
            {isAwaitingDestination ? "Cancel Deployment" : "Deploy"}
          </button>
        </div>,
        map.getContainer()
      )}

      {routePositions && (
        <Polyline
          positions={routePositions}
          pathOptions={{ color: "#22d3ee", weight: 4, opacity: 0.9 }}
        />
      )}

      {selectedColumn?.currentLocation && (
        <Marker
          position={[
            selectedColumn.currentLocation.latitude,
            selectedColumn.currentLocation.longitude,
          ]}
          icon={currentLocationIcon}
        />
      )}

      {selectedColumn?.destination && (
        <Marker
          position={[
            selectedColumn.destination.latitude,
            selectedColumn.destination.longitude,
          ]}
          icon={destinationIcon}
        />
      )}
    </>
  );
}

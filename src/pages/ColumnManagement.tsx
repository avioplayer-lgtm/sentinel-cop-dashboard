import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import L from "leaflet";
import {
  MapContainer,
  Marker,
  Polyline,
  TileLayer,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import {
  type ColumnLocation,
  type ColumnStatus,
  type ManagedColumn,
  type ManagedColumnInput,
  useColumnManagementStore,
} from "../store/useColumnManagementStore";
import { getColumnRouteMetrics } from "../utils/columnRoute";

type ColumnFormState = {
  name: string;
  parentUnit: string;
  commander: string;
  contactNumber: string;
  strength: string;
  status: ColumnStatus;
  mission: string;
  fuelPercent: string;
  rationsPercent: string;
  medicalPercent: string;
  vehicleServiceabilityPercent: string;
  equipment: string[];
  vehicles: string[];
  currentLocation: ColumnLocation | null;
  destination: ColumnLocation | null;
};

type PickerMode = "current" | "destination";

const statusOptions: ColumnStatus[] = [
  "Ready",
  "Moving",
  "Staged",
  "Halted",
  "Completed",
];

const emptyForm: ColumnFormState = {
  name: "",
  parentUnit: "",
  commander: "",
  contactNumber: "",
  strength: "",
  status: "Ready",
  mission: "",
  fuelPercent: "100",
  rationsPercent: "100",
  medicalPercent: "100",
  vehicleServiceabilityPercent: "100",
  equipment: [""],
  vehicles: [""],
  currentLocation: null,
  destination: null,
};

const columnMarkerIcon = L.divIcon({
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

function toFormState(
  column: ManagedColumn
): ColumnFormState {
  return {
    name: column.name,
    parentUnit: column.parentUnit,
    commander: column.commander,
    contactNumber: column.contactNumber,
    strength: String(column.strength),
    status: column.status,
    mission: column.mission,
    fuelPercent: String(column.fuelPercent),
    rationsPercent: String(
      column.rationsPercent
    ),
    medicalPercent: String(
      column.medicalPercent
    ),
    vehicleServiceabilityPercent: String(
      column.vehicleServiceabilityPercent
    ),
    equipment:
      column.equipment.length > 0
        ? column.equipment
        : [""],
    vehicles:
      column.vehicles.length > 0
        ? column.vehicles
        : [""],
    currentLocation: column.currentLocation,
    destination: column.destination,
  };
}

function formatLocation(
  location: ColumnLocation | null
) {
  if (!location) {
    return "Not set";
  }

  return location.label || `${location.latitude.toFixed(2)}, ${location.longitude.toFixed(2)}`;
}

function MapClickHandler({
  onPick,
}: {
  onPick: (
    location: ColumnLocation
  ) => void;
}) {
  useMapEvents({
    click: (event) => {
      onPick({
        latitude: event.latlng.lat,
        longitude: event.latlng.lng,
        label: `${event.latlng.lat.toFixed(5)}, ${event.latlng.lng.toFixed(5)}`,
      });
    },
  });

  return null;
}

function LocationPickerModal({
  mode,
  location,
  onPick,
  onClose,
}: {
  mode: PickerMode;
  location: ColumnLocation | null;
  onPick: (
    location: ColumnLocation
  ) => void;
  onClose: () => void;
}) {
  const center: [number, number] = location
    ? [
        location.latitude,
        location.longitude,
      ]
    : [25.98, 84.11];

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-950/85 p-4">
      <div className="w-full max-w-5xl border border-slate-700 bg-slate-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-cyan-400">
              Location Picker
            </p>
            <h2 className="text-lg font-bold text-slate-100">
              {mode === "current"
                ? "Pick Current Location"
                : "Pick Destination"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-300 hover:border-cyan-600 hover:text-cyan-300"
          >
            Close
          </button>
        </div>

        <div className="h-[520px]">
          <MapContainer
            center={center}
            zoom={location ? 10 : 6}
            className="h-full w-full"
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <MapClickHandler onPick={onPick} />
            {location && (
              <Marker
                position={[
                  location.latitude,
                  location.longitude,
                ]}
                icon={
                  mode === "current"
                    ? columnMarkerIcon
                    : destinationMarkerIcon
                }
              />
            )}
          </MapContainer>
        </div>

        <div className="flex items-center justify-between border-t border-slate-800 px-4 py-3 text-sm text-slate-400">
          <span>
            Click on the map to set the selected point.
          </span>
          {location && (
            <span className="font-mono text-cyan-300">
              {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function RoutePreview({
  currentLocation,
  destination,
}: {
  currentLocation: ColumnLocation | null;
  destination: ColumnLocation | null;
}) {
  if (!currentLocation && !destination) {
    return null;
  }

  const centerLocation =
    currentLocation || destination;

  if (!centerLocation) {
    return null;
  }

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
    <div className="h-48 overflow-hidden border border-slate-700">
      <MapContainer
        key={`${currentLocation?.latitude ?? "none"}-${destination?.latitude ?? "none"}`}
        center={[
          centerLocation.latitude,
          centerLocation.longitude,
        ]}
        zoom={9}
        dragging={false}
        scrollWheelZoom={false}
        doubleClickZoom={false}
        zoomControl={false}
        attributionControl={false}
        className="h-full w-full"
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {routePositions && (
          <Polyline
            positions={routePositions}
            pathOptions={{
              color: "#22d3ee",
              weight: 4,
            }}
          />
        )}
        {currentLocation && (
          <Marker
            position={[
              currentLocation.latitude,
              currentLocation.longitude,
            ]}
            icon={columnMarkerIcon}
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

function ColumnManagement() {
  const {
    columns,
    addColumn,
    updateColumn,
    deleteColumn,
  } = useColumnManagementStore();

  const [form, setForm] =
    useState<ColumnFormState>(emptyForm);
  const [editingId, setEditingId] =
    useState<number | null>(null);
  const [isFormOpen, setIsFormOpen] =
    useState(false);
  const [pickerMode, setPickerMode] =
    useState<PickerMode | null>(null);
  const [formError, setFormError] =
    useState("");

  const movingCount = useMemo(
    () =>
      columns.filter(
        (column) =>
          column.status === "Moving"
      ).length,
    [columns]
  );

  const routeMetrics = getColumnRouteMetrics(
    form.currentLocation,
    form.destination
  );

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setIsFormOpen(false);
    setPickerMode(null);
    setFormError("");
  };

  const openCreateForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setIsFormOpen(true);
    setFormError("");
  };

  const openEditForm = (
    column: ManagedColumn
  ) => {
    setForm(toFormState(column));
    setEditingId(column.id);
    setIsFormOpen(true);
    setFormError("");
  };

  const updateListItem = (
    field: "equipment" | "vehicles",
    index: number,
    value: string
  ) => {
    setForm((current) => ({
      ...current,
      [field]: current[field].map(
        (item, itemIndex) =>
          itemIndex === index
            ? value
            : item
      ),
    }));
  };

  const addListItem = (
    field: "equipment" | "vehicles"
  ) => {
    setForm((current) => ({
      ...current,
      [field]: [
        ...current[field],
        "",
      ],
    }));
  };

  const removeListItem = (
    field: "equipment" | "vehicles",
    index: number
  ) => {
    setForm((current) => {
      const nextItems =
        current[field].filter(
          (_, itemIndex) =>
            itemIndex !== index
        );

      return {
        ...current,
        [field]:
          nextItems.length > 0
            ? nextItems
            : [""],
      };
    });
  };

  const handleLocationPick = (
    location: ColumnLocation
  ) => {
    setForm((current) => ({
      ...current,
      [pickerMode === "destination"
        ? "destination"
        : "currentLocation"]: location,
    }));
  };

  const submitForm = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (
      !form.currentLocation ||
      !form.destination
    ) {
      setFormError(
        "Pick both current location and destination before saving."
      );
      return;
    }

    const input: ManagedColumnInput = {
      name: form.name,
      parentUnit: form.parentUnit,
      commander: form.commander,
      contactNumber: form.contactNumber,
      strength: Number(form.strength),
      status: form.status,
      mission: form.mission,
      fuelPercent: Number(form.fuelPercent),
      rationsPercent: Number(
        form.rationsPercent
      ),
      medicalPercent: Number(
        form.medicalPercent
      ),
      vehicleServiceabilityPercent: Number(
        form.vehicleServiceabilityPercent
      ),
      equipment: form.equipment,
      vehicles: form.vehicles,
      currentLocation: form.currentLocation,
      destination: form.destination,
    };

    if (editingId === null) {
      addColumn(input);
    } else {
      updateColumn(editingId, input);
    }

    resetForm();
  };

  const handleDelete = (
    column: ManagedColumn
  ) => {
    const confirmed = window.confirm(
      `Delete ${column.name}?`
    );

    if (confirmed) {
      deleteColumn(column.id);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 px-6 py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-400">
              Sentinel COP Administration
            </p>

            <h1 className="mt-2 text-3xl font-bold">
              Column Management
            </h1>

            <p className="mt-2 max-w-3xl text-sm text-slate-400">
              Manage deployment columns, commanders, readiness, logistics endurance and planned movement routes.
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateForm}
            className="h-11 border border-cyan-700 bg-cyan-950 px-5 text-sm font-bold text-cyan-100 transition hover:bg-cyan-900"
          >
            Add Column
          </button>
        </div>
      </header>

      <main className="grid gap-5 px-6 py-6 2xl:grid-cols-[1fr_460px]">
        <section className="min-w-0">
          <div className="mb-4 grid gap-3 sm:grid-cols-3">
            <div className="border border-slate-800 bg-slate-900 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Total Columns
              </p>
              <p className="mt-2 text-2xl font-bold text-cyan-300">
                {columns.length}
              </p>
            </div>

            <div className="border border-slate-800 bg-slate-900 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Moving
              </p>
              <p className="mt-2 text-2xl font-bold text-emerald-300">
                {movingCount}
              </p>
            </div>

            <div className="border border-slate-800 bg-slate-900 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Strength
              </p>
              <p className="mt-2 text-2xl font-bold text-amber-300">
                {columns.reduce(
                  (total, column) =>
                    total + column.strength,
                  0
                )}
              </p>
            </div>
          </div>

          <div className="overflow-hidden border border-slate-800 bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <div>
                <h2 className="font-semibold text-slate-100">
                  Deployment Column Registry
                </h2>
                <p className="text-xs text-slate-500">
                  Persisted movement and readiness configuration
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[1180px] text-left text-sm">
                <thead className="bg-slate-950 text-xs uppercase tracking-[0.18em] text-slate-500">
                  <tr>
                    <th className="px-4 py-3">
                      Column Name
                    </th>
                    <th className="px-4 py-3">
                      Parent Unit
                    </th>
                    <th className="px-4 py-3">
                      Commander
                    </th>
                    <th className="px-4 py-3">
                      Strength
                    </th>
                    <th className="px-4 py-3">
                      Current Location
                    </th>
                    <th className="px-4 py-3">
                      Destination
                    </th>
                    <th className="px-4 py-3">
                      Status
                    </th>
                    <th className="px-4 py-3">
                      ETA
                    </th>
                    <th className="px-4 py-3 text-right">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-800">
                  {columns.map((column) => {
                    const metrics =
                      getColumnRouteMetrics(
                        column.currentLocation,
                        column.destination
                      );

                    return (
                      <tr
                        key={column.id}
                        className="hover:bg-slate-800/50"
                      >
                        <td className="px-4 py-4 font-semibold text-slate-100">
                          {column.name}
                          <p className="mt-1 text-xs font-normal text-slate-500">
                            {column.mission}
                          </p>
                        </td>
                        <td className="px-4 py-4 text-slate-300">
                          {column.parentUnit}
                        </td>
                        <td className="px-4 py-4 text-slate-300">
                          {column.commander}
                        </td>
                        <td className="px-4 py-4 text-slate-300">
                          {column.strength}
                        </td>
                        <td className="px-4 py-4 text-slate-300">
                          {formatLocation(
                            column.currentLocation
                          )}
                        </td>
                        <td className="px-4 py-4 text-slate-300">
                          {formatLocation(
                            column.destination
                          )}
                        </td>
                        <td className="px-4 py-4">
                          <span className="border border-cyan-800 bg-slate-950 px-2 py-1 text-xs font-semibold text-cyan-300">
                            {column.status}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-slate-300">
                          {metrics
                            ? metrics.eta
                            : "Not set"}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                openEditForm(column)
                              }
                              className="border border-slate-700 px-3 py-2 text-xs font-semibold text-cyan-300 hover:border-cyan-600"
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(column)
                              }
                              className="border border-red-900 px-3 py-2 text-xs font-semibold text-red-300 hover:border-red-600"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <aside className="border border-slate-800 bg-slate-900 p-5">
          <div className="mb-5 flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-500">
                Column Form
              </p>
              <h2 className="mt-1 text-xl font-bold text-slate-100">
                {editingId === null
                  ? "Create Column"
                  : "Edit Column"}
              </h2>
            </div>

            {!isFormOpen && (
              <span className="border border-slate-700 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-slate-500">
                Closed
              </span>
            )}
          </div>

          {isFormOpen ? (
            <form
              onSubmit={submitForm}
              className="space-y-4"
            >
              {formError && (
                <div className="border border-red-900 bg-red-950 px-3 py-2 text-sm text-red-200">
                  {formError}
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.16em] text-slate-500">
                    Column Name
                  </span>
                  <input
                    required
                    value={form.name}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        name: event.target.value,
                      })
                    }
                    className="mt-2 h-10 w-full border border-slate-700 bg-slate-950 px-3 text-sm outline-none focus:border-cyan-600"
                  />
                </label>

                <label className="block">
                  <span className="text-xs uppercase tracking-[0.16em] text-slate-500">
                    Parent Unit
                  </span>
                  <input
                    required
                    value={form.parentUnit}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        parentUnit:
                          event.target.value,
                      })
                    }
                    className="mt-2 h-10 w-full border border-slate-700 bg-slate-950 px-3 text-sm outline-none focus:border-cyan-600"
                  />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.16em] text-slate-500">
                    Commander
                  </span>
                  <input
                    required
                    value={form.commander}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        commander:
                          event.target.value,
                      })
                    }
                    className="mt-2 h-10 w-full border border-slate-700 bg-slate-950 px-3 text-sm outline-none focus:border-cyan-600"
                  />
                </label>

                <label className="block">
                  <span className="text-xs uppercase tracking-[0.16em] text-slate-500">
                    Contact Number
                  </span>
                  <input
                    required
                    value={form.contactNumber}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        contactNumber:
                          event.target.value,
                      })
                    }
                    className="mt-2 h-10 w-full border border-slate-700 bg-slate-950 px-3 text-sm outline-none focus:border-cyan-600"
                  />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.16em] text-slate-500">
                    Strength
                  </span>
                  <input
                    required
                    type="number"
                    min="0"
                    value={form.strength}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        strength:
                          event.target.value,
                      })
                    }
                    className="mt-2 h-10 w-full border border-slate-700 bg-slate-950 px-3 text-sm outline-none focus:border-cyan-600"
                  />
                </label>

                <label className="block">
                  <span className="text-xs uppercase tracking-[0.16em] text-slate-500">
                    Current Status
                  </span>
                  <select
                    value={form.status}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        status: event.target
                          .value as ColumnStatus,
                      })
                    }
                    className="mt-2 h-10 w-full border border-slate-700 bg-slate-950 px-3 text-sm outline-none focus:border-cyan-600"
                  >
                    {statusOptions.map(
                      (status) => (
                        <option
                          key={status}
                          value={status}
                        >
                          {status}
                        </option>
                      )
                    )}
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="text-xs uppercase tracking-[0.16em] text-slate-500">
                  Mission
                </span>
                <textarea
                  required
                  value={form.mission}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      mission: event.target.value,
                    })
                  }
                  className="mt-2 min-h-20 w-full border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-cyan-600"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                {[
                  ["fuelPercent", "Current Fuel %"],
                  ["rationsPercent", "Current Rations %"],
                  ["medicalPercent", "Medical %"],
                  [
                    "vehicleServiceabilityPercent",
                    "Vehicle Serviceability %",
                  ],
                ].map(([field, label]) => (
                  <label
                    key={field}
                    className="block"
                  >
                    <span className="text-xs uppercase tracking-[0.16em] text-slate-500">
                      {label}
                    </span>
                    <input
                      required
                      type="number"
                      min="0"
                      max="100"
                      value={
                        form[
                          field as keyof Pick<
                            ColumnFormState,
                            | "fuelPercent"
                            | "rationsPercent"
                            | "medicalPercent"
                            | "vehicleServiceabilityPercent"
                          >
                        ]
                      }
                      onChange={(event) =>
                        setForm({
                          ...form,
                          [field]:
                            event.target.value,
                        })
                      }
                      className="mt-2 h-10 w-full border border-slate-700 bg-slate-950 px-3 text-sm outline-none focus:border-cyan-600"
                    />
                  </label>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() =>
                    setPickerMode("current")
                  }
                  className="h-10 border border-cyan-800 bg-slate-950 px-3 text-sm font-semibold text-cyan-300 hover:border-cyan-600"
                >
                  Pick Current Location
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setPickerMode("destination")
                  }
                  className="h-10 border border-amber-800 bg-slate-950 px-3 text-sm font-semibold text-amber-300 hover:border-amber-600"
                >
                  Pick Destination
                </button>
              </div>

              {(form.currentLocation ||
                form.destination) && (
                <div className="space-y-2">
                  <div className="grid gap-2 text-xs text-slate-500 sm:grid-cols-2">
                    <p>
                      Current:{" "}
                      <span className="text-cyan-300">
                        {formatLocation(
                          form.currentLocation
                        )}
                      </span>
                    </p>
                    <p>
                      Destination:{" "}
                      <span className="text-amber-300">
                        {formatLocation(
                          form.destination
                        )}
                      </span>
                    </p>
                  </div>
                  <RoutePreview
                    currentLocation={
                      form.currentLocation
                    }
                    destination={
                      form.destination
                    }
                  />
                </div>
              )}

              {routeMetrics && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="border border-slate-800 bg-slate-950 px-3 py-2">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                      Distance
                    </p>
                    <p className="mt-1 font-bold text-cyan-300">
                      {routeMetrics.distanceKm.toFixed(1)} km
                    </p>
                  </div>

                  <div className="border border-slate-800 bg-slate-950 px-3 py-2">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                      Estimated Travel Time
                    </p>
                    <p className="mt-1 font-bold text-amber-300">
                      {routeMetrics.eta}
                    </p>
                  </div>
                </div>
              )}

              {(
                [
                  ["equipment", "Equipment"],
                  ["vehicles", "Vehicles"],
                ] as const
              ).map(([field, label]) => (
                <div key={field}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.16em] text-slate-500">
                      {label}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        addListItem(field)
                      }
                      className="text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                    >
                      Add {label.slice(0, -1)}
                    </button>
                  </div>

                  <div className="mt-2 space-y-2">
                    {form[field].map(
                      (item, index) => (
                        <div
                          key={`${field}-${index}`}
                          className="flex gap-2"
                        >
                          <input
                            value={item}
                            onChange={(event) =>
                              updateListItem(
                                field,
                                index,
                                event.target.value
                              )
                            }
                            className="h-10 min-w-0 flex-1 border border-slate-700 bg-slate-950 px-3 text-sm outline-none focus:border-cyan-600"
                          />

                          <button
                            type="button"
                            onClick={() =>
                              removeListItem(
                                field,
                                index
                              )
                            }
                            className="w-20 border border-slate-700 text-xs font-semibold text-slate-300 hover:border-red-700 hover:text-red-300"
                          >
                            Remove
                          </button>
                        </div>
                      )
                    )}
                  </div>
                </div>
              ))}

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="h-10 flex-1 border border-cyan-700 bg-cyan-950 text-sm font-bold text-cyan-100 hover:bg-cyan-900"
                >
                  {editingId === null
                    ? "Create Column"
                    : "Save Changes"}
                </button>

                <button
                  type="button"
                  onClick={resetForm}
                  className="h-10 border border-slate-700 px-4 text-sm font-semibold text-slate-300 hover:border-slate-500"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="border border-dashed border-slate-700 bg-slate-950 p-5 text-sm text-slate-400">
              Select Add Column or Edit from the registry to open the management form.
            </div>
          )}
        </aside>
      </main>

      {pickerMode && (
        <LocationPickerModal
          mode={pickerMode}
          location={
            pickerMode === "current"
              ? form.currentLocation
              : form.destination
          }
          onPick={handleLocationPick}
          onClose={() => setPickerMode(null)}
        />
      )}
    </div>
  );
}

export default ColumnManagement;

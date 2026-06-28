import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import L from "leaflet";
import {
  MapContainer,
  Marker,
  TileLayer,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import {
  type ManagedAOR,
  type ManagedAORInput,
  type ManagedAORStatus,
  useAORManagementStore,
} from "../store/useAORManagementStore";

type AORFormState = {
  name: string;
  responsibleUnit: string;
  state: string;
  districts: string[];
  latitude: string;
  longitude: string;
  defaultZoom: string;
  status: ManagedAORStatus;
};

type Position = {
  latitude: number;
  longitude: number;
};

const emptyForm: AORFormState = {
  name: "",
  responsibleUnit: "",
  state: "",
  districts: [""],
  latitude: "",
  longitude: "",
  defaultZoom: "8",
  status: "Active",
};

const markerIcon = L.divIcon({
  className: "",
  html: '<div style="width:18px;height:18px;border-radius:9999px;background:#22d3ee;border:3px solid #083344;box-shadow:0 0 0 2px rgba(34,211,238,.35);"></div>',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

function toFormState(
  aor: ManagedAOR
): AORFormState {
  return {
    name: aor.name,
    responsibleUnit: aor.responsibleUnit,
    state: aor.state,
    districts:
      aor.districts.length > 0
        ? aor.districts
        : [""],
    latitude: String(aor.latitude),
    longitude: String(aor.longitude),
    defaultZoom: String(aor.defaultZoom),
    status: aor.status,
  };
}

function MapClickHandler({
  onPick,
}: {
  onPick: (position: Position) => void;
}) {
  useMapEvents({
    click: (event) => {
      onPick({
        latitude: event.latlng.lat,
        longitude: event.latlng.lng,
      });
    },
  });

  return null;
}

function LocationPickerModal({
  position,
  onPick,
  onClose,
}: {
  position: Position | null;
  onPick: (position: Position) => void;
  onClose: () => void;
}) {
  const center: [number, number] = position
    ? [
        position.latitude,
        position.longitude,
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
              Pick AOR Command Position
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
            zoom={position ? 10 : 6}
            className="h-full w-full"
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <MapClickHandler onPick={onPick} />
            {position && (
              <Marker
                position={[
                  position.latitude,
                  position.longitude,
                ]}
                icon={markerIcon}
              />
            )}
          </MapContainer>
        </div>

        <div className="flex items-center justify-between border-t border-slate-800 px-4 py-3 text-sm text-slate-400">
          <span>
            Click on the map to populate latitude and longitude.
          </span>
          {position && (
            <span className="font-mono text-cyan-300">
              {position.latitude.toFixed(5)}, {position.longitude.toFixed(5)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function LocationPreview({
  position,
}: {
  position: Position;
}) {
  return (
    <div className="h-44 overflow-hidden border border-slate-700">
      <MapContainer
        center={[
          position.latitude,
          position.longitude,
        ]}
        zoom={10}
        dragging={false}
        scrollWheelZoom={false}
        doubleClickZoom={false}
        zoomControl={false}
        attributionControl={false}
        className="h-full w-full"
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker
          position={[
            position.latitude,
            position.longitude,
          ]}
          icon={markerIcon}
        />
      </MapContainer>
    </div>
  );
}

function AORManagement() {
  const {
    aors,
    addAOR,
    updateAOR,
    deleteAOR,
  } = useAORManagementStore();

  const [form, setForm] =
    useState<AORFormState>(emptyForm);
  const [editingId, setEditingId] =
    useState<number | null>(null);
  const [isFormOpen, setIsFormOpen] =
    useState(false);
  const [isMapOpen, setIsMapOpen] =
    useState(false);
  const [formError, setFormError] =
    useState("");

  const activeCount = useMemo(
    () =>
      aors.filter(
        (aor) => aor.status === "Active"
      ).length,
    [aors]
  );

  const selectedPosition =
    form.latitude && form.longitude
      ? {
          latitude: Number(form.latitude),
          longitude: Number(form.longitude),
        }
      : null;

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setIsFormOpen(false);
    setIsMapOpen(false);
    setFormError("");
  };

  const openCreateForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setIsFormOpen(true);
    setFormError("");
  };

  const openEditForm = (aor: ManagedAOR) => {
    setForm(toFormState(aor));
    setEditingId(aor.id);
    setIsFormOpen(true);
    setFormError("");
  };

  const updateDistrict = (
    index: number,
    value: string
  ) => {
    setForm((current) => ({
      ...current,
      districts: current.districts.map(
        (district, districtIndex) =>
          districtIndex === index
            ? value
            : district
      ),
    }));
  };

  const addDistrict = () => {
    setForm((current) => ({
      ...current,
      districts: [
        ...current.districts,
        "",
      ],
    }));
  };

  const removeDistrict = (index: number) => {
    setForm((current) => {
      const districts =
        current.districts.filter(
          (_, districtIndex) =>
            districtIndex !== index
        );

      return {
        ...current,
        districts:
          districts.length > 0
            ? districts
            : [""],
      };
    });
  };

  const handleLocationPick = (
    position: Position
  ) => {
    setForm((current) => ({
      ...current,
      latitude: position.latitude.toFixed(6),
      longitude:
        position.longitude.toFixed(6),
    }));
  };

  const submitForm = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const hasDistricts =
      form.districts.some(
        (district) =>
          district.trim().length > 0
      );

    const hasDuplicateName =
      aors.some(
        (aor) =>
          aor.id !== editingId &&
          aor.name.trim().toLowerCase() ===
            form.name.trim().toLowerCase()
      );

    if (!hasDistricts) {
      setFormError(
        "At least one district is required."
      );
      return;
    }

    if (hasDuplicateName) {
      setFormError(
        "An AOR with this name already exists."
      );
      return;
    }

    if (!selectedPosition) {
      setFormError(
        "Pick a location on the map before saving."
      );
      return;
    }

    const input: ManagedAORInput = {
      name: form.name,
      responsibleUnit: form.responsibleUnit,
      state: form.state,
      districts: form.districts,
      latitude: Number(form.latitude),
      longitude: Number(form.longitude),
      defaultZoom: Number(form.defaultZoom),
      status: form.status,
    };

    if (editingId === null) {
      addAOR(input);
    } else {
      updateAOR(editingId, input);
    }

    resetForm();
  };

  const handleDelete = (aor: ManagedAOR) => {
    const confirmed = window.confirm(
      `Delete ${aor.name}?`
    );

    if (confirmed) {
      deleteAOR(aor.id);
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
              AOR Management
            </h1>

            <p className="mt-2 max-w-3xl text-sm text-slate-400">
              Maintain operational Areas of Responsibility, command ownership, district coverage and default map posture.
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateForm}
            className="h-11 border border-cyan-700 bg-cyan-950 px-5 text-sm font-bold text-cyan-100 transition hover:bg-cyan-900"
          >
            Add AOR
          </button>
        </div>
      </header>

      <main className="grid gap-5 px-6 py-6 xl:grid-cols-[1fr_420px]">
        <section className="min-w-0">
          <div className="mb-4 grid gap-3 sm:grid-cols-3">
            <div className="border border-slate-800 bg-slate-900 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Total AORs
              </p>
              <p className="mt-2 text-2xl font-bold text-cyan-300">
                {aors.length}
              </p>
            </div>

            <div className="border border-slate-800 bg-slate-900 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Active
              </p>
              <p className="mt-2 text-2xl font-bold text-emerald-300">
                {activeCount}
              </p>
            </div>

            <div className="border border-slate-800 bg-slate-900 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Districts
              </p>
              <p className="mt-2 text-2xl font-bold text-amber-300">
                {aors.reduce(
                  (total, aor) =>
                    total + aor.districts.length,
                  0
                )}
              </p>
            </div>
          </div>

          <div className="overflow-hidden border border-slate-800 bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <div>
                <h2 className="font-semibold text-slate-100">
                  Operational AOR Registry
                </h2>
                <p className="text-xs text-slate-500">
                  Local persisted command configuration
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px] text-left text-sm">
                <thead className="bg-slate-950 text-xs uppercase tracking-[0.18em] text-slate-500">
                  <tr>
                    <th className="px-4 py-3">
                      AOR Name
                    </th>
                    <th className="px-4 py-3">
                      Responsible Unit
                    </th>
                    <th className="px-4 py-3">
                      State
                    </th>
                    <th className="px-4 py-3">
                      District Count
                    </th>
                    <th className="px-4 py-3">
                      Status
                    </th>
                    <th className="px-4 py-3 text-right">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-800">
                  {aors.map((aor) => (
                    <tr
                      key={aor.id}
                      className="hover:bg-slate-800/50"
                    >
                      <td className="px-4 py-4 font-semibold text-slate-100">
                        {aor.name}
                        <p className="mt-1 text-xs font-normal text-slate-500">
                          {aor.latitude.toFixed(2)}, {aor.longitude.toFixed(2)} / Z{aor.defaultZoom}
                        </p>
                      </td>
                      <td className="px-4 py-4 text-slate-300">
                        {aor.responsibleUnit || "Unassigned"}
                      </td>
                      <td className="px-4 py-4 text-slate-300">
                        {aor.state || "Not set"}
                      </td>
                      <td className="px-4 py-4 text-slate-300">
                        {aor.districts.length}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`border px-2 py-1 text-xs font-semibold ${
                            aor.status === "Active"
                              ? "border-emerald-700 bg-emerald-950 text-emerald-300"
                              : "border-amber-700 bg-amber-950 text-amber-300"
                          }`}
                        >
                          {aor.status}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              openEditForm(aor)
                            }
                            className="border border-slate-700 px-3 py-2 text-xs font-semibold text-cyan-300 hover:border-cyan-600"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleDelete(aor)
                            }
                            className="border border-red-900 px-3 py-2 text-xs font-semibold text-red-300 hover:border-red-600"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <aside className="border border-slate-800 bg-slate-900 p-5">
          <div className="mb-5 flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-500">
                AOR Form
              </p>
              <h2 className="mt-1 text-xl font-bold text-slate-100">
                {editingId === null
                  ? "Create AOR"
                  : "Edit AOR"}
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

              <label className="block">
                <span className="text-xs uppercase tracking-[0.16em] text-slate-500">
                  AOR Name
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
                  Responsible Unit
                </span>
                <input
                  required
                  value={form.responsibleUnit}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      responsibleUnit:
                        event.target.value,
                    })
                  }
                  className="mt-2 h-10 w-full border border-slate-700 bg-slate-950 px-3 text-sm outline-none focus:border-cyan-600"
                />
              </label>

              <label className="block">
                <span className="text-xs uppercase tracking-[0.16em] text-slate-500">
                  State
                </span>
                <input
                  required
                  value={form.state}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      state: event.target.value,
                    })
                  }
                  className="mt-2 h-10 w-full border border-slate-700 bg-slate-950 px-3 text-sm outline-none focus:border-cyan-600"
                />
              </label>

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.16em] text-slate-500">
                    Districts
                  </span>
                  <button
                    type="button"
                    onClick={addDistrict}
                    className="text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                  >
                    Add District
                  </button>
                </div>

                <div className="mt-2 space-y-2">
                  {form.districts.map(
                    (district, index) => (
                      <div
                        key={`${index}-${district}`}
                        className="flex gap-2"
                      >
                        <input
                          required
                          value={district}
                          onChange={(event) =>
                            updateDistrict(
                              index,
                              event.target.value
                            )
                          }
                          className="h-10 min-w-0 flex-1 border border-slate-700 bg-slate-950 px-3 text-sm outline-none focus:border-cyan-600"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            removeDistrict(index)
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

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <span className="text-xs uppercase tracking-[0.16em] text-slate-500">
                    Location
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setIsMapOpen(true)
                    }
                    className="mt-2 h-10 w-full border border-cyan-800 bg-slate-950 px-3 text-sm font-semibold text-cyan-300 hover:border-cyan-600"
                  >
                    Pick on Map
                  </button>
                </div>

                <label className="block">
                  <span className="text-xs uppercase tracking-[0.16em] text-slate-500">
                    Default Zoom
                  </span>
                  <input
                    required
                    type="number"
                    min="1"
                    max="18"
                    value={form.defaultZoom}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        defaultZoom:
                          event.target.value,
                      })
                    }
                    className="mt-2 h-10 w-full border border-slate-700 bg-slate-950 px-3 text-sm outline-none focus:border-cyan-600"
                  />
                </label>
              </div>

              {selectedPosition && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="uppercase tracking-[0.16em]">
                      Selected Position
                    </span>
                    <span className="font-mono text-cyan-300">
                      {selectedPosition.latitude.toFixed(5)}, {selectedPosition.longitude.toFixed(5)}
                    </span>
                  </div>
                  <LocationPreview
                    position={selectedPosition}
                  />
                </div>
              )}

              <label className="block">
                <span className="text-xs uppercase tracking-[0.16em] text-slate-500">
                  Status
                </span>
                <select
                  value={form.status}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      status: event.target
                        .value as ManagedAORStatus,
                    })
                  }
                  className="mt-2 h-10 w-full border border-slate-700 bg-slate-950 px-3 text-sm outline-none focus:border-cyan-600"
                >
                  <option value="Active">
                    Active
                  </option>
                  <option value="Standby">
                    Standby
                  </option>
                </select>
              </label>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="h-10 flex-1 border border-cyan-700 bg-cyan-950 text-sm font-bold text-cyan-100 hover:bg-cyan-900"
                >
                  {editingId === null
                    ? "Create AOR"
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
              Select Add AOR or Edit from the registry to open the management form.
            </div>
          )}
        </aside>
      </main>

      {isMapOpen && (
        <LocationPickerModal
          position={selectedPosition}
          onPick={handleLocationPick}
          onClose={() => setIsMapOpen(false)}
        />
      )}
    </div>
  );
}

export default AORManagement;

import { useLayerStore }
from "../store/useLayerStore";

export default function LayerPanel() {

  const {
  showResources,
  showIncidents,
  showRoutes,
  showAOR,
  showWeather,

  toggleResources,
  toggleIncidents,
  toggleRoutes,
  toggleAOR,
  toggleWeather,
} = useLayerStore();

  return (
    <div
      className="
      bg-slate-900
      border
      border-slate-800
      rounded-xl
      p-4
      "
    >
      <h3
        className="
        font-semibold
        mb-3
        "
      >
        Layers
      </h3>

      <div className="space-y-2">

        <label className="block">
          <input
            type="checkbox"
            checked={showResources}
            onChange={toggleResources}
          />
          {" "}
          Resources
        </label>

        <label className="block">
          <input
            type="checkbox"
            checked={showIncidents}
            onChange={toggleIncidents}
          />
          {" "}
          Incidents
        </label>

        <label className="block">
          <input
            type="checkbox"
            checked={showRoutes}
            onChange={toggleRoutes}
          />
          {" "}
          Routes
        </label>

        <label className="block">
          <input
            type="checkbox"
            checked={showAOR}
            onChange={toggleAOR}
          />
          {" "}
          AOR Boundary
        </label>
        <label className="block">
  <input
    type="checkbox"
    checked={showWeather}
    onChange={toggleWeather}
  />
  {" "}
  Weather
</label>
      </div>
    </div>
  );
}
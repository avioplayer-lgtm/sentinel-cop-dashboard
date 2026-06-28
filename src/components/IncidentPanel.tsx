import { incidents } from "../data/incidents";
import { useAORStore } from "../store/useAORStore";
import {
  rankIncidents,
  getIncidentPriority,
} from "../utils/incidentEngine";

export default function IncidentPanel() {

  const { selectedAOR } =
    useAORStore();

  const ranked =
    rankIncidents(
      incidents.filter(
        i =>
          i.aorId ===
          selectedAOR.id
      )
    );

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
        Incident Priority
      </h3>

      {ranked.map(
        incident => (

          <div
            key={incident.id}
            className="
            flex
            justify-between
            py-2
            text-sm
            "
          >

            <span>
              {incident.name}
            </span>

            <span className="text-cyan-400">
              {getIncidentPriority(
                incident
              )}
            </span>

          </div>

        )
      )}

    </div>

  );

}
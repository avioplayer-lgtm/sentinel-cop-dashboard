import { useMissionStore } from "../store/useMissionStore";
import { incidents } from "../data/incidents";
import { resources } from "../data/resources";
import { useAORStore } from "../store/useAORStore";

export default function MissionPanel() {

  const { selectedAOR } = useAORStore();

  const { missions, updateMissionStatus } =
  useMissionStore();

    const activeMissions =
     missions.filter((mission) => {

    const incident =
      incidents.find(
        (i) => i.id === mission.incidentId
      );

    return (
      incident &&
      incident.aorId === selectedAOR.id
    );

  });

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
        Active Missions
      </h3>

      {activeMissions.length === 0 && (

        <p className="text-slate-400 text-sm">
          No Active Missions
        </p>

      )}

      {activeMissions.map((mission) => {

        const incident =
          incidents.find(
            i => i.id === mission.incidentId
          );

        const resource =
          resources.find(
            r => r.id === mission.resourceId
          );

        return (

          <div
            key={mission.id}
            className="
            border
            border-slate-700
            rounded-lg
            p-3
            mb-2
            "
          >

            <h4 className="font-medium">
              {incident?.name}
            </h4>

            <p className="text-sm text-slate-300">
              Resource:
              {" "}
              {resource?.name}
            </p>

            <p className="text-sm">
              Commander:
              {" "}
              {mission.commander}
            </p>

            <div className="mt-2">

  <p className="text-sm mb-1">
    Status:
  </p>

  <select
    value={mission.status}
    onChange={(e) =>
      updateMissionStatus(
        mission.id,
        e.target.value as any
      )
    }
    className="
      w-full
      bg-slate-800
      border
      border-slate-700
      rounded
      p-1
      text-sm
    "
  >

    <option>Assigned</option>
    <option>Moving</option>
    <option>On Scene</option>
    <option>Completed</option>

  </select>

</div>

            <p className="text-sm">
              Priority:
              {" "}
              {mission.priority}
            </p>

          </div>

        );

      })}

    </div>

  );

}
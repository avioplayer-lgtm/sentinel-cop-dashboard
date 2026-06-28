import {
  Polyline,
} from "react-leaflet";

import { incidents } from "../../data/incidents";
import { resources } from "../../data/resources";

import { useMissionStore } from "../../store/useMissionStore";
import { useAORStore } from "../../store/useAORStore";

import {
  missionAssignedIcon,
  missionMovingIcon,
  missionOnSceneIcon,
  missionCompletedIcon,
} from "./icons";

import {
  getMissionPosition,
} from "../../utils/getMissionPosition";

import AnimatedMissionMarker
  from "./AnimatedMissionMarker";

export default function MissionLayer() {

  const { selectedAOR } =
    useAORStore();

  const { missions } =
    useMissionStore();

  const active =
    missions.filter((mission) => {

      const incident =
        incidents.find(
          i => i.id === mission.incidentId
        );

      return (
        incident &&
        incident.aorId ===
          selectedAOR.id
      );

    });

  return (
    <>

      {active.map((mission) => {

        const incident =
          incidents.find(
            i => i.id === mission.incidentId
          );

        const resource =
          resources.find(
            r => r.id === mission.resourceId
          );

        if (
          !incident ||
          !resource
        )
          return null;

        const route: [number, number][] = [
          [resource.lat, resource.lng],
          [incident.lat, incident.lng],
        ];

        return (

  <>
    {mission.status !== "Completed" && (

      <Polyline
        positions={route}
        pathOptions={{
          color:
            mission.status === "Assigned"
              ? "#94a3b8"
              : mission.status === "Moving"
              ? "#3b82f6"
              : "#f97316",
          weight: 4,
          dashArray:
            mission.status === "Assigned"
              ? "6 6"
              : undefined,
        }}
      />

    )}

    <AnimatedMissionMarker
  start={[
    resource.lat,
    resource.lng,
  ]}
  end={getMissionPosition(
    mission.status,
    resource.lat,
    resource.lng,
    incident.lat,
    incident.lng
  )}
  icon={
    mission.status === "Assigned"
      ? missionAssignedIcon
      : mission.status === "Moving"
      ? missionMovingIcon
      : mission.status === "On Scene"
      ? missionOnSceneIcon
      : missionCompletedIcon
  }
>

  <h3>
    Mission #{mission.id}
  </h3>

  <p>
    Resource: {resource.name}
  </p>

  <p>
    Incident: {incident.name}
  </p>

  <p>
    Status: {mission.status}
  </p>

</AnimatedMissionMarker>

  </>

);

          })}

    </>
  );

}

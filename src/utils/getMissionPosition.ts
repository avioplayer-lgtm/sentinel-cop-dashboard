export function getMissionPosition(
  status: string,
  resourceLat: number,
  resourceLng: number,
 incidentLat: number,
  incidentLng: number
): [number, number] {

  switch (status) {

    case "Assigned":
      return [
        resourceLat,
        resourceLng,
      ];

    case "Moving":
      return [
        (resourceLat + incidentLat) / 2,
        (resourceLng + incidentLng) / 2,
      ];

    case "On Scene":
      return [
        incidentLat,
        incidentLng,
      ];

    case "Completed":
      return [
        incidentLat,
        incidentLng,
      ];

    default:
      return [
        resourceLat,
        resourceLng,
      ];

  }

}
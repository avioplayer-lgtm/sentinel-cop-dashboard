import type { Mission } from "../store/useMissionStore";
import type { Logistics } from "../types/Logistics";

export function consumeLogistics(

  logistics: Logistics,

  mission: Mission

): Logistics {

  let fuel = logistics.fuel;
  let rations = logistics.rations;
  let medical = logistics.medical;
  let engineeringStores =
    logistics.engineeringStores;
  let batteries =
    logistics.batteries;
  let vehicleServiceability =
    logistics.vehicleServiceability;

  switch (mission.status) {

    case "Moving":

      fuel -= 2;
      batteries -= 1;

      break;

    case "On Scene":

      fuel -= 1;
      rations -= 1;
      batteries -= 1;
      vehicleServiceability -= 1;

      break;

    case "Completed":

      break;

  }

  return {

    ...logistics,

    fuel: Math.max(0, fuel),

    rations: Math.max(0, rations),

    medical: Math.max(0, medical),

    engineeringStores: Math.max(
      0,
      engineeringStores
    ),

    batteries: Math.max(
      0,
      batteries
    ),

    vehicleServiceability: Math.max(
      0,
      vehicleServiceability
    ),

  };

}
import { logistics } from "../data/logistics";
import { missions } from "../data/missions";
import { consumeLogistics } from "./resourceConsumption";

export function simulateLogistics() {

  return logistics.map(item => {

    const mission = missions.find(
      m => m.resourceId === item.resourceId
    );

    if (!mission)
      return item;

    return consumeLogistics(
      item,
      mission
    );

  });

}
import { logistics } from "../data/logistics";
import { resources } from "../data/resources";

export function getLogisticsRisk(
  aorId: number
): number {

  const active = logistics.filter(item => {

    const resource = resources.find(
      r => r.id === item.resourceId
    );

    return (
      resource &&
      resource.aorId === aorId
    );

  });

  if (!active.length)
    return 0;

  const average = (
    key: keyof typeof active[number]
  ) =>
    active.reduce(
      (sum, item) =>
        sum + Number(item[key]),
      0
    ) / active.length;

  const fuel = average("fuel");

  const vehicles =
    average("vehicleServiceability");

  const engineer =
    average("engineeringStores");

  const medical =
    average("medical");

  const batteries =
    average("batteries");

  const rations =
    average("rations");

  let score =

      fuel * 0.25
    + vehicles * 0.25
    + engineer * 0.20
    + medical * 0.15
    + batteries * 0.10
    + rations * 0.05;

  let risk =
    100 - score;

  if (fuel < 25)
    risk += 20;

  if (vehicles < 30)
    risk += 15;

  if (engineer < 20)
    risk += 20;

  if (medical < 30)
    risk += 15;

  if (batteries < 25)
    risk += 10;

  if (rations < 20)
    risk += 10;

  return Math.min(
    100,
    Math.round(risk)
  );

}
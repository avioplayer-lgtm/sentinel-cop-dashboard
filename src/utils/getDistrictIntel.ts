import { floodGauges } from "../data/floodGauges";
import { incidents } from "../data/incidents";
import { resources } from "../data/resources";
import { aors } from "../data/aors";
import { districtRisk } from "../data/districtRisk";
import { calculateOverallRisk } from "./riskEngine";
import { getDistrictFloodRisk } from "./districtFloodRisk";

export function getDistrictIntel(
  district: string
) {
  const districtAOR = aors.find(
    (aor) => aor.districts.includes(district)
  );

  const risk =
    districtRisk[
      district as keyof typeof districtRisk
    ];

  const floodRisk =
    getDistrictFloodRisk(district);

  const overallRisk =
    calculateOverallRisk(
      floodRisk,
      risk.civilRisk,
      risk.routeRisk
    );

  return {

    floodRisk,

    civilRisk:
      risk.civilRisk,

    routeRisk:
      risk.routeRisk,

    overallRisk,

    gauges:
      floodGauges.filter(
        g =>
          g.district === district
      ),

    incidents:
      incidents.filter(
        i =>
          i.district === district
      ),

    resources:
      resources.filter(
        r =>
          r.aorId === districtAOR?.id
      ),

  };

}

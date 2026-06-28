import { useAORStore } from "../store/useAORStore";
import { useMissionStore } from "../store/useMissionStore";

import { incidents } from "../data/incidents";
import { floodGauges } from "../data/floodGauges";
import { riskData } from "../data/riskData";
import { districtRisk } from "../data/districtRisk";

import { getAverageFloodScore } from "../utils/floodEngine";
import { calculateOperationalRisk } from "../utils/operationalRisk";
import { calculateOverallRisk } from "../utils/riskEngine";
import { getDynamicFloodRisk } from "../utils/dynamicFloodRisk";
import { getLogisticsRisk } from "../utils/logisticsRisk";
import { getAIRecommendations } from "../utils/aiRecommendations";

export function useOperationalContext() {

  const { selectedAOR } = useAORStore();

  const { missions } = useMissionStore();

  const sectorRisk =
    riskData[
      selectedAOR.id as keyof typeof riskData
    ];

  const filteredIncidents =
    incidents.filter(
      incident =>
        incident.aorId === selectedAOR.id
    );

  const activeGauges =
    floodGauges.filter(
      gauge =>
        gauge.aorId === selectedAOR.id
    );

  const floodScore =
    activeGauges.length
      ? getAverageFloodScore(activeGauges)
      : sectorRisk.floodRisk;

  const logisticsRisk =
    getLogisticsRisk(selectedAOR.id);

  const overallRisk =
    calculateOperationalRisk(
      floodScore,
      sectorRisk.civilRisk,
      sectorRisk.routeRisk
    );

  const rankedDistricts =
    selectedAOR.districts
      .map((district) => {

        const risk =
          districtRisk[
            district as keyof typeof districtRisk
          ];

        const floodRisk =
          getDynamicFloodRisk(
            district
          );

        const score =
          calculateOverallRisk(
            floodRisk,
            risk.civilRisk,
            risk.routeRisk
          );

        return {
          district,
          score,
        };

      })
      .sort(
        (a, b) =>
          b.score - a.score
      );

  const aiRecommendations =
    getAIRecommendations({

      operationalRisk:
        overallRisk,

      floodRisk:
        floodScore,

      logisticsRisk,

      activeIncidents:
        filteredIncidents.length,

      activeMissions:
        missions.filter(
          mission =>
            mission.status !== "Completed"
        ).length,

      districts:
        selectedAOR.districts,

    });

  return {

    selectedAOR,

    missions,

    filteredIncidents,

    sectorRisk,

    floodScore,

    logisticsRisk,

    overallRisk,

    rankedDistricts,

    aiRecommendations,

  };

}
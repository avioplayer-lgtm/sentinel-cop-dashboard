export interface AIRecommendation {
  priority: 1 | 2 | 3 | 4;

  title: string;

  action: string;

  reason: string;
}

interface AIContext {

  operationalRisk: number;

  floodRisk: number;

  logisticsRisk: number;

  activeIncidents: number;

  activeMissions: number;

  districts: string[];

}

export function getAIRecommendations(
  context: AIContext
): AIRecommendation[] {

  const recommendations: AIRecommendation[] = [];

  if (context.operationalRisk >= 80) {

    recommendations.push({

  priority: 1,

  title: "Critical Response",

  action:
    "Activate Incident Response Team and notify Higher Headquarters.",

  reason:
    `Operational Risk is ${context.operationalRisk}.`,

});

  }

  if (context.floodRisk >= 75) {

    recommendations.push({

      priority: 2,

      title: "Flood Response",

      action:
  `Position Engineer Column for ${context.districts.join(", ")} and prepare evacuation if required.`,

    reason:
  `Flood Risk is ${context.floodRisk}.`,

    });

  }

  if (context.activeIncidents >= 3) {

    recommendations.push({

      priority: 3,

      title: "Operational Readiness",

      action:
  `Increase Quick Reaction Team readiness across ${context.districts.length} districts.`,

        reason:
  `${context.activeIncidents} active incidents detected.`,

    });

  }

  if (context.activeMissions >= 3) {

    recommendations.push({

      priority: 4,

      title: "Mission Management",

      action:
        "Monitor ongoing missions and prepare relief rotation.",

    reason:
  `${context.activeMissions} active missions are underway.`,

    });

  }

  if (recommendations.length === 0) {

    recommendations.push({

      priority: 4,

      title: "Routine Operations",

      action:
        "Continue routine monitoring.",

    reason:
  "No significant operational threats detected.",

    });

  }

  if (context.logisticsRisk >= 60) {

  recommendations.push({

    priority: 2,

    title: "Logistics Sustainment",

    action:
      "Prioritize fuel replenishment and vehicle maintenance before committing additional forces.",

    reason:
      `Logistics Risk is ${context.logisticsRisk}.`,

  });

}

  return recommendations.sort(
    (a, b) =>
      a.priority - b.priority
  );

}
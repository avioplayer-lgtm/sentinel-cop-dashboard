export interface Recommendation {

  priority: number;

  title: string;

  action: string;

}

export function getRecommendations(

  floodRisk: number,

  civilRisk: number,

  routeRisk: number,

) {

  const recommendations:
    Recommendation[] = [];

  if (floodRisk >= 75) {

    recommendations.push({

      priority: 1,

      title: "Major Flood Threat",

      action:
        "Deploy engineer column and activate flood relief camps.",

    });

  }

  if (civilRisk >= 60) {

    recommendations.push({

      priority: 2,

      title: "Law & Order",

      action:
        "Coordinate with district police and reserve forces.",

    });

  }

  if (routeRisk >= 60) {

    recommendations.push({

      priority: 3,

      title: "Route Disruption",

      action:
        "Identify alternate routes and pre-position logistics.",

    });

  }

  if (
    recommendations.length === 0
  ) {

    recommendations.push({

      priority: 99,

      title: "Normal",

      action:
        "Continue monitoring.",

    });

  }

  return recommendations.sort(
    (a, b) =>
      a.priority -
      b.priority
  );

}
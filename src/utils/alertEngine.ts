import type { FloodGauge } from "../types/FloodGauge";

import {
  getFloodForecast,
} from "./floodForecast";

export interface AlertItem {
  id: string;
  title: string;
  severity: "critical" | "warning" | "info";
}

export function getAlerts(
  gauges: FloodGauge[]
): AlertItem[] {

  const alerts: AlertItem[] = [];

  gauges.forEach((gauge) => {

    const forecast =
      getFloodForecast(
        gauge.currentWL,
        gauge.previousWL,
        gauge.dangerWL
      );

    if (forecast.status === "Already Above DL") {

      alerts.push({
        id: gauge.id.toString(),
        title: `Flood Warning: ${gauge.name}`,
        severity: "critical",
      });

    } else if (
      forecast.hoursToDanger !== null &&
      forecast.hoursToDanger <= 6
    ) {

      alerts.push({
        id: gauge.id.toString(),
        title: `${gauge.name} may cross DL in ${forecast.hoursToDanger} hrs`,
        severity: "warning",
      });

    }

  });

  alerts.push({
    id: "traffic",
    title: "Heavy Traffic Detected",
    severity: "warning",
  });

  alerts.push({
    id: "engineer",
    title: "Engineer Column Available",
    severity: "info",
  });
  alerts.sort((a, b) => {

  const priority = {
    critical: 3,
    warning: 2,
    info: 1,
  };

  return (
    priority[b.severity] -
    priority[a.severity]
  );

});
  return alerts;
}
import { floodGauges } from "../../data/floodGauges";
import type { FloodGauge } from "../../types/FloodGauge";

export async function getLocalFloodData(): Promise<FloodGauge[]> {
  return floodGauges;
}
import type { FloodGauge } from "../../types/FloodGauge";
import { floodGauges } from "../../data/floodGauges";

export async function getMockLiveFloodData(): Promise<FloodGauge[]> {

  return floodGauges.map((gauge) => ({

    ...gauge,

    currentWL:
      Number(
        (
          gauge.currentWL +
          (Math.random() * 0.08 - 0.04)
        ).toFixed(2)
      ),

  }));

}
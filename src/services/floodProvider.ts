import type { FloodGauge } from "../types/FloodGauge";

import { FLOOD_PROVIDER }
from "./providers/providerConfig";

import {
  getLocalFloodData,
}
from "./providers/localProvider";

import {
  getMockLiveFloodData,
}
from "./providers/mockLiveProvider";

export async function getFloodData(): Promise<FloodGauge[]> {

  switch (FLOOD_PROVIDER) {

    case "mock":
      return getMockLiveFloodData();

    case "local":
    default:
      return getLocalFloodData();

  }

}
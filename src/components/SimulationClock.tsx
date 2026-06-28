import { useEffect } from "react";
import { useSimulationStore } from "../store/useSimulationStore";
import { useLogisticsStore } from "../store/useLogisticsStore";
import { useMissionStore } from "../store/useMissionStore";

export default function SimulationClock() {

  const {
  running,
  nextTick,
} = useSimulationStore();

const {
  simulateTick,
} = useLogisticsStore();

const {
  simulateTick: simulateMissionTick,
} = useMissionStore();

  useEffect(() => {

    if (!running)
      return;

    const timer = setInterval(() => {

  nextTick();

  simulateTick();

  simulateMissionTick();

  console.log(
  "Simulation Tick:",
  new Date().toLocaleTimeString()
);

}, 10000);

    return () =>
      clearInterval(timer);

  }, [running, nextTick]);

  return null;

}
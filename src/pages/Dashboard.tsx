import { useState } from "react";
import OperationalRiskPanel from "../components/OperationalRiskPanel";
import TopRiskDistrictsPanel from "../components/TopRiskDistrictsPanel";
import { useOperationalContext } from "../hooks/useOperationalContext";

import AORSelector from "../components/AORSelector";
import LayerPanel from "../components/LayerPanel";
import MapView from "../components/map/MapView";
import { districtRisk } from "../data/districtRisk";
import { districtTrend } from "../data/districtTrend";
import { getDynamicFloodRisk } from "../utils/dynamicFloodRisk";

import AlertsPanel from "../components/AlertsPanel";
import FloodThreatPanel from "../components/FloodThreatPanel";
import IncidentPanel from "../components/IncidentPanel";


import MissionPanel from "../components/MissionPanel";
import OperationalTimeline from "../components/OperationalTimeline";
import OperationalFeed from "../components/OperationalFeed";
import ActiveDeploymentsPanel from "../components/ActiveDeploymentsPanel";
import SimulationClock from "../components/SimulationClock";
import WeatherPanel from "../components/WeatherPanel";
import RiverIntelligencePanel
from "../components/RiverIntelligencePanel";

import {
  calculateOverallRisk,
  getRiskColor,
  getRiskStatus,
} from "../utils/riskEngine";

import AIRecommendationPanel from "../components/AIRecommendationPanel";

import LogisticsPanel from "../components/LogisticsPanel";

import LogisticsRiskPanel from "../components/LogisticsRiskPanel";
import RoutePlanning from "./RoutePlanning";

function Dashboard() {
  const [isRoutePlanningOpen, setIsRoutePlanningOpen] =
    useState(false);

  const context =
  useOperationalContext();

const {
  selectedAOR,
  sectorRisk,
  floodScore,
  overallRisk,
  logisticsRisk,
  rankedDistricts,
  aiRecommendations,
} = context;

console.log("Dashboard Logistics Risk:", logisticsRisk);

  const riskStatus =
    getRiskStatus(overallRisk);

  const riskColor =
    getRiskColor(overallRisk);


  return (
    <div className="h-screen bg-slate-950 text-white flex flex-col">
    <SimulationClock />

      {/* TOP COMMAND BAR */}
      <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6">

        <h1 className="text-xl font-bold text-cyan-400">
          SENTINEL COP
        </h1>

        <div className="flex gap-10 text-sm">

          <div>
            <p className="text-slate-400">AOR</p>
            <AORSelector />
          </div>

          <div>
            <p className="text-slate-400">Weather</p>
            <p>28°C</p>
          </div>

          <div>
            <p className="text-slate-400">Alerts</p>
            <p className="text-red-400">
              3 Critical
            </p>
          </div>

          <div>
            <p className="text-slate-400">Time</p>
            <p>
              {new Date().toLocaleTimeString()}
            </p>
          </div>

        </div>

      </header>

      {/* MAIN AREA */}
      <div className="flex flex-1 overflow-hidden">

        {/* LEFT PANEL */}
        <aside className=" w-80 border-r border-slate-800 p-4 overflow-y-auto">

          <LayerPanel />
<WeatherPanel />
<FloodThreatPanel />
<RiverIntelligencePanel />

<IncidentPanel />

<MissionPanel />

<ActiveDeploymentsPanel />

<AIRecommendationPanel
  recommendations={
    aiRecommendations
  }
/>

<LogisticsPanel />

<LogisticsRiskPanel />

<OperationalRiskPanel
  overallRisk={overallRisk}
  riskStatus={riskStatus}
  riskColor={riskColor}
  floodScore={floodScore}
  civilRisk={sectorRisk.civilRisk}
  routeRisk={sectorRisk.routeRisk}
/>

<TopRiskDistrictsPanel
  rankedDistricts={rankedDistricts}
/>
          <h2 className="text-lg font-semibold mt-4 mb-4">
            District Status
          </h2>

          <div className="space-y-4">

                  {/* DISTRICTS */}
            {selectedAOR.districts.map(
  (district) => {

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

    const status =
      getRiskStatus(score);

    const color =
      getRiskColor(score);

    const trend =
      districtTrend[
      district as keyof typeof districtTrend
      ];

    return (
      <div
        key={district}
        className="
        bg-slate-900
        p-4
        rounded-xl
        border
        border-slate-800
        "
      >
        <h3 className="font-semibold">
          {district}
        </h3>

        <p
          className={`
          text-xl
          font-bold
          ${color}
          `}
        >
          {score}
        </p>

        <p className={color}>
          {status}

          {" "}

          {trend === "up"
            ? "▲"
            : trend === "down"
            ? "▼"
            : "▬"}
        </p>

        <div
          className="
          mt-2
          text-xs
          text-slate-400
          "
        >
          <p>
            Flood:
            {floodRisk}
          </p>

          <p>
            Civil:
            {" "}
            {risk.civilRisk}
          </p>

          <p>
            Route:
            {" "}
            {risk.routeRisk}
          </p>
        </div>
      </div>
    );
  }
)}

          </div>

        </aside>

        {/* MAP PANEL */}
        <main className="flex-1 p-4">

          <p className="text-cyan-400 mb-2">
            Active AOR: {selectedAOR.name}
          </p>

          <div className="h-full rounded-xl border border-slate-800 bg-slate-900 overflow-hidden">
            <MapView />
          </div>

        </main>

        {/* RIGHT PANEL */}
        <aside className="w-96 overflow-y-auto border-l border-slate-800 p-4">
  <AlertsPanel />

  <button
    type="button"
    onClick={() =>
      setIsRoutePlanningOpen((current) => !current)
    }
    aria-expanded={isRoutePlanningOpen}
    className="mt-4 flex h-10 w-full items-center justify-between border border-slate-700 bg-slate-900 px-3 text-sm font-semibold text-cyan-300 hover:border-cyan-600"
  >
    <span>Route Planning</span>
    <span aria-hidden="true">
      {isRoutePlanningOpen ? "−" : "+"}
    </span>
  </button>

  {isRoutePlanningOpen && (
    <div className="mt-3 border border-slate-800">
      <RoutePlanning embedded />
    </div>
  )}
</aside>

      </div>

      {/* BOTTOM PANEL */}
      <footer
  className="
    h-72
    border-t
    border-slate-800
    p-4
    overflow-hidden
  "
>
  <div className="grid h-full min-h-0 grid-cols-1 gap-4 lg:grid-cols-[minmax(280px,0.6fr)_minmax(0,1.4fr)]">
    <div className="min-h-0 overflow-y-auto">
      <OperationalTimeline />
    </div>
    <div className="min-h-0">
      <OperationalFeed compact />
    </div>
  </div>

</footer>

    </div>
  );
}

export default Dashboard;

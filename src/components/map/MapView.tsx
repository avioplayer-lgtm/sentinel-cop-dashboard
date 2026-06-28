import React from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";
import {
  recommendResource,
} from "../../utils/resourceRecommendation";

import {
  getFloodRecommendations,
} from "../../utils/floodRecommendations";

import DistrictBoundaryLayer from "./DistrictBoundaryLayer";
import "leaflet/dist/leaflet.css";
import { getFloodStatus } from "../../utils/floodRisk";
import type { FloodGauge } from "../../types/FloodGauge";
import {
  getFloodTrend,
} from "../../utils/floodTrend";

import {
  getFloodForecast,
} from "../../utils/floodForecast";

import {
  troopIcon,
  incidentIcon,
  campIcon,
  helipadIcon,
  floodSafeIcon,
  floodWatchIcon,
  floodWarningIcon,
  floodCriticalIcon,
} from "./icons";

import MapFlyTo from "./MapFlyTo";
import WeatherMarker from "./WeatherMarker";
import MissionLayer from "./MissionLayer";
import DeploymentMapControl from "./DeploymentMapControl";

import { useAORStore } from "../../store/useAORStore";
import { useLayerStore } from "../../store/useLayerStore";
import { useRiverStore } from "../../store/useRiverStore";

import { incidents } from "../../data/incidents";
import { resources } from "../../data/resources";

import { findNearestResource } from "../../utils/findNearestResource";
import { calculateETA } from "../../utils/calculateETA";

import { useState, useEffect } from "react";

import {
  getFloodData,
} from "../../services/floodProvider";
import {
  getWeatherData,
} from "../../services/weatherProvider";

export default function MapView() {
  const { selectedAOR } = useAORStore();
   const [gauges, setGauges] =
  useState<FloodGauge[]>([]);

  const [gaugeWeather, setGaugeWeather] =
  useState<
    Record<number, Awaited<ReturnType<typeof getWeatherData>>>
  >({});

  const {
  showResources,
  showIncidents,
  showRoutes,
  showAOR,
  showWeather,
} = useLayerStore();

const {
  setSelectedGauge,
} = useRiverStore();

  useEffect(() => {

  getFloodData().then(async (data) => {

  setGauges(data);

  const weatherMap: Record<number, Awaited<ReturnType<typeof getWeatherData>>> = {};

  for (const gauge of data) {
    try {
      weatherMap[gauge.id] =
        await getWeatherData(
          gauge.lat,
          gauge.lng
        );
    } catch {
      // Ignore individual weather failures
    }
  }

  setGaugeWeather(weatherMap);

});

  const timer =
    setInterval(() => {

      getFloodData()
        .then(setGauges);

    }, 300000);

  return () =>
    clearInterval(timer);

}, []);

  const filteredResources =
  resources.filter(
    (resource) =>
      resource.aorId ===
      selectedAOR.id
  );

const filteredIncidents =
  incidents.filter(
    (incident) =>
      incident.aorId ===
      selectedAOR.id
  );
  


  return (
    <div style={{ height: "100%", width: "100%" }}>
      <MapContainer
        center={selectedAOR.center}
        zoom={selectedAOR.zoom}
        style={{
          height: "100%",
          width: "100%",
        }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapFlyTo
  center={selectedAOR.center}
  zoom={selectedAOR.zoom}
/>

<DeploymentMapControl />

{showWeather &&
  gauges.map((gauge) => (

    <WeatherMarker
      key={`weather-${gauge.id}`}
      lat={gauge.lat}
      lng={gauge.lng}
      title={gauge.name}
    />

))}

{showAOR && (
  <DistrictBoundaryLayer />
)}
        <MissionLayer />
        {showAOR && (
        <DistrictBoundaryLayer />
      )}

        {/* FLOOD GAUGES */}
{gauges.map((gauge) => {
  const status = getFloodStatus(
    gauge.currentWL,
    gauge.dangerWL
  );

  const trend =
  getFloodTrend(
    gauge.currentWL,
    gauge.previousWL
  );

  const forecast =
  getFloodForecast(
    gauge.currentWL,
    gauge.previousWL,
    gauge.dangerWL
  );

  const recommendations =
  getFloodRecommendations(
    forecast.status,
    forecast.hoursToDanger
  );

  let floodMarkerIcon =
  floodSafeIcon;

if (status === "WATCH") {
  floodMarkerIcon =
    floodWatchIcon;
}

if (status === "ALERT") {
  floodMarkerIcon =
    floodWarningIcon;
}

if (status === "CRITICAL") {
  floodMarkerIcon =
    floodCriticalIcon;
}

  const gap = (
    gauge.currentWL -
    gauge.dangerWL
  ).toFixed(2);

  const weather =
  gaugeWeather[gauge.id];

  return (
    <Marker
  key={gauge.id}
  position={[
    gauge.lat,
    gauge.lng,
  ]}
  icon={floodMarkerIcon}
  eventHandlers={{
    click: () =>
      setSelectedGauge(gauge),
  }}
>
      <Popup>

        <div>
          <h3>
            {gauge.name}
          </h3>

          <p>
            District:
            {" "}
            {gauge.district}
          </p>

          <hr />

<p>
  Current WL: {gauge.currentWL} m
</p>

<p>
  Previous WL: {gauge.previousWL} m
</p>

<hr />

<p>
  Trend:
  {" "}
  {trend.direction === "up"
    ? "▲ Rising"
    : trend.direction === "down"
    ? "▼ Falling"
    : "▬ Steady"}
  {" "}
  ({trend.change > 0 ? "+" : ""}
  {trend.change} m)
</p>

<hr />

<p>
  <strong>Forecast</strong>
</p>

<p>{forecast.status}</p>

{forecast.hoursToDanger !== null && (
  <p>
    Danger Level in
    {" "}
    <strong>{forecast.hoursToDanger}</strong>
    {" "}
    hrs
  </p>
)}

<hr />

<p>
  <strong>Recommendations</strong>
</p>

<ul style={{ paddingLeft: 18 }}>
  {recommendations.map((item) => (
    <li key={item}>{item}</li>
  ))}
</ul>

<p>
  Danger WL: {gauge.dangerWL} m
</p>

<p>
  Gap: {gap} m
</p>

<p>
  Status: <strong>{status}</strong>
</p>
<hr />

<p>
  <strong>
    Weather Intelligence
  </strong>
</p>

{weather ? (

  <>

    <p>
      Temperature:
      {" "}
      {weather.temperature}°C
    </p>

    <p>
      Humidity:
      {" "}
      {weather.humidity}%
    </p>

    <p>
      Wind:
      {" "}
      {weather.windSpeed} km/h
    </p>

    <p>
      Rainfall:
      {" "}
      {weather.rainfall} mm
    </p>

    <p>
      Next 6 hrs:
      {" "}
      {weather.next6HrRain.toFixed(1)} mm
    </p>

  </>

) : (

  <p>
    Weather unavailable
  </p>

)}

</div>

</Popup>
</Marker>
  );
})}

        {/* RESOURCE LAYER */}
{showResources &&
  filteredResources.map((resource) => (
    <Marker
      key={resource.id}
      position={[resource.lat, resource.lng]}
      icon={
        resource.type === "troop"
          ? troopIcon
          : resource.type === "camp"
          ? campIcon
          : resource.type === "helipad"
          ? helipadIcon
          : troopIcon
      }
    >
      <Popup
  maxWidth={360}
  minWidth={320}
>
        <div
  style={{
    maxHeight: "420px",
    overflowY: "auto",
    paddingRight: "6px",
  }}
>
          <h3>{resource.name}</h3>

          <p>
            Type: {resource.type}
          </p>

          <p>
            Status: {resource.status}
          </p>

          <p>
            Speed: {resource.speed} km/h
          </p>
        </div>
      </Popup>
    </Marker>
  ))}
        {/* INCIDENT LAYER */}
        {showIncidents &&
          filteredIncidents.map((incident) => {
            const nearest =
              findNearestResource(
                incident.lat,
                incident.lng
              );

            const eta =
              calculateETA(
                Number(nearest.distance),
                nearest.resource.speed
              );
              
            const recommendation =
            recommendResource(incident);

            const route: [number, number][] = [
              [
                nearest.resource.lat,
                nearest.resource.lng,
              ],
              [
                incident.lat,
                incident.lng,
              ],
            ];

            return (
              <React.Fragment key={incident.id}>
                {showRoutes && (
                  <Polyline
                    positions={route}
                    pathOptions={{
                      color: "cyan",
                      weight: 3,
                    }}
                  />
                )}

                <Marker
                  icon={incidentIcon}
                  position={[
                    incident.lat,
                    incident.lng,
                  ]}
                >
                  <Popup>
                    <div>
                      <h3>{incident.name}</h3>

                      <p>
                        Type: {incident.type}
                      </p>

                      <p>
                        Severity: {incident.severity}
                      </p>

                      <hr />

                      <p>
                      <strong>Recommended Resource</strong>
                      </p>

                      <hr />

<p>
  <strong>
    Recommended Resource
  </strong>
</p>

{recommendation ? (
  <>
    <p>
      {recommendation.resource.name}
    </p>

    <p>
      Score:
      {" "}
      {recommendation.score.toFixed(0)}
    </p>

    <p>
      Distance:
      {" "}
      {recommendation.distance.toFixed(2)}
    </p>

    <p>
      ETA:
      {" "}
      {eta} mins
    </p>
  </>
) : (
  <p>No resource available</p>
)}
                    </div>
                  </Popup>
                </Marker>
              </React.Fragment>
            );
          })}
      </MapContainer>
    </div>
  );
}

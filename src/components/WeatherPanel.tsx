import { useEffect, useState } from "react";
import { useAORStore } from "../store/useAORStore";
import {
  getWeatherData,
  type WeatherData,
} from "../services/weatherProvider";

function getWeatherText(code: number) {
  switch (code) {
    case 0:
      return "Clear";
    case 1:
    case 2:
    case 3:
      return "Partly Cloudy";
    case 45:
    case 48:
      return "Fog";
    case 51:
    case 53:
    case 55:
      return "Drizzle";
    case 61:
    case 63:
    case 65:
      return "Rain";
    case 71:
    case 73:
    case 75:
      return "Snow";
    case 80:
    case 81:
    case 82:
      return "Rain Showers";
    case 95:
      return "Thunderstorm";
    default:
      return "Unknown";
  }
}

function getWindDirection(degrees: number) {

  const directions = [
    "N",
    "NE",
    "E",
    "SE",
    "S",
    "SW",
    "W",
    "NW",
  ];

  const index =
    Math.round(degrees / 45) % 8;

  return directions[index];

}

function getOperationalWeatherStatus(
  rainProbability: number,
  next6HrRain: number
) {

  if (
    rainProbability >= 80 ||
    next6HrRain >= 40
  )
    return {
      status: "HIGH IMPACT",
      color: "text-red-400",
    };

  if (
    rainProbability >= 50 ||
    next6HrRain >= 20
  )
    return {
      status: "MODERATE",
      color: "text-yellow-400",
    };

  return {
    status: "LOW",
    color: "text-green-400",
  };

}

export default function WeatherPanel() {
  const { selectedAOR } = useAORStore();

  const [weather, setWeather] =
    useState<WeatherData | null>(null);

  useEffect(() => {
    async function loadWeather() {
      try {
        const data = await getWeatherData(
          selectedAOR.center[0],
          selectedAOR.center[1]
        );

        setWeather(data);
      } catch (err) {
        console.error(err);
      }
    }

    loadWeather();

    const timer = setInterval(
      loadWeather,
      300000
    );

    return () => clearInterval(timer);

  }, [selectedAOR]);

  const weatherStatus =
  getOperationalWeatherStatus(
    weather?.maxRainProbability ?? 0,
    weather?.next6HrRain ?? 0
  );

  if (!weather) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mb-4">
        Loading Weather...
      </div>
    );
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mb-4">

      <h3 className="font-semibold mb-3">
        Weather Intelligence
      </h3>

      <div className="space-y-2 text-sm">

        <p>
          Condition:{" "}
          {getWeatherText(weather.weatherCode)}
        </p>

        <p>
          Temperature:{" "}
          {weather.temperature}°C
        </p>

        <p>
          Humidity:{" "}
          {weather.humidity}%
        </p>

        <p>
          Wind Speed:{" "}
          {weather.windSpeed} km/h
        </p>

        <p>
          Rainfall:{" "}
          {weather.rainfall} mm
        </p>

        <p>
  Next 6 hrs:
  {weather.next6HrRain.toFixed(1)} mm
</p>

<p>
  Rain Probability:
  {weather.maxRainProbability}%
</p>

<p>
  Wind Direction:
  {" "}
  {getWindDirection(
    weather.windDirection
  )}
</p>

<p className={weatherStatus.color}>
  Operational Impact:
  {" "}
  {weatherStatus.status}
</p>

        <p className="text-xs text-slate-400">
          Updated:{" "}
          {new Date(
            weather.updatedAt
          ).toLocaleString()}
        </p>

      </div>

    </div>
  );
}
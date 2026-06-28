import { Marker, Popup } from "react-leaflet";
import { useEffect, useState } from "react";
import L from "leaflet";

import {
  getWeatherData,
  type WeatherData,
} from "../../services/weatherProvider";

interface Props {
  lat: number;
  lng: number;
  title?: string;
}

const weatherIcon = L.divIcon({
  className: "",
  html: `
    <div style="
      background:#0f172a;
      color:white;
      padding:6px 10px;
      border-radius:8px;
      border:1px solid #38bdf8;
      font-size:12px;
      font-weight:bold;
      text-align:center;
      min-width:60px;
    ">
      🌧
    </div>
  `,
});

export default function WeatherMarker({
  lat,
  lng,
  title,
}: Props) {

  const [weather, setWeather] =
    useState<WeatherData>();

  useEffect(() => {

    getWeatherData(lat, lng)
      .then(setWeather)
      .catch(console.error);

  }, [lat, lng]);

  if (!weather)
    return null;

  return (

    <Marker
      position={[lat, lng]}
      icon={weatherIcon}
    >

      <Popup>

        <h3>
  {title ?? "Weather"}
</h3>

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
          Rain:
          {" "}
          {weather.rainfall} mm
        </p>

      </Popup>

    </Marker>

  );

}
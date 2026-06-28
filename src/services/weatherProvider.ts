export interface WeatherData {

  temperature: number;

  humidity: number;

  windSpeed: number;

  windDirection: number;

  weatherCode: number;

  rainfall: number;

  updatedAt: string;

  next6HrRain: number;

  maxRainProbability: number;

}

export async function getWeatherData(
  latitude: number,
  longitude: number
): Promise<WeatherData> {

const url =
  `https://api.open-meteo.com/v1/forecast` +
  `?latitude=${latitude}` +
  `&longitude=${longitude}` +
  `&current=` +
  `temperature_2m,relative_humidity_2m,` +
  `precipitation,weather_code,wind_speed_10m,wind_direction_10m` +
  `&hourly=precipitation_probability,precipitation` +
  `&forecast_hours=6`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to fetch weather.");
  }

  const data = await response.json();

return {

  temperature:
    data.current.temperature_2m,

  humidity:
    data.current.relative_humidity_2m,

  windSpeed:
    data.current.wind_speed_10m,

  windDirection:
    data.current.wind_direction_10m,

  weatherCode:
    data.current.weather_code,

  rainfall:
    data.current.precipitation,

  updatedAt:
    data.current.time,

  next6HrRain:
    data.hourly.precipitation.reduce(
      (a: number, b: number) => a + b,
      0
    ),

  maxRainProbability:
    Math.max(
      ...data.hourly.precipitation_probability
    ),

};

}
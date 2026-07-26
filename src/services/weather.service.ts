// Uses native fetch (Node 18+). If your Node version is older,
// run: npm install axios  and swap the fetch call accordingly.

const OPENWEATHER_BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

interface WeatherResult {
  location: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  description: string;
  icon: string;
  windSpeed: number;
  condition: string;
}

export const getWeatherByCoordinates = async (
  latitude: number,
  longitude: number
): Promise<WeatherResult> => {
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey) {
    throw new Error("OPENWEATHER_API_KEY is not set in environment variables");
  }

  const url = `${OPENWEATHER_BASE_URL}?lat=${latitude}&lon=${longitude}&units=metric&appid=${apiKey}`;

  const response = await fetch(url);

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`OpenWeatherMap request failed: ${response.status} ${errorBody}`);
  }

  const data = await response.json();

  return {
    location: data.name || "Unknown",
    temperature: data.main.temp,
    feelsLike: data.main.feels_like,
    humidity: data.main.humidity,
    description: data.weather[0]?.description || "",
    icon: data.weather[0]?.icon || "01d",
    windSpeed: data.wind?.speed ?? 0,
    condition: data.weather[0]?.main || "",
  };
};
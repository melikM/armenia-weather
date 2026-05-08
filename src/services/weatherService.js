const WEATHER_ENDPOINT = "https://api.open-meteo.com/v1/forecast";
const CACHE_TTL_MS = 5 * 60 * 1000;
const weatherCache = new Map();

function buildCacheKey(city, forecastDays, includeHourly) {
  return `${city.id}:${forecastDays}:${includeHourly ? "hourly" : "daily"}`;
}

export async function getCityWeather(
  city,
  {
    signal,
    forecastDays = 3,
    includeHourly = false,
  } = {}
) {
  const cacheKey = buildCacheKey(city, forecastDays, includeHourly);
  const now = Date.now();
  const cachedItem = weatherCache.get(cacheKey);

  if (cachedItem && now - cachedItem.timestamp < CACHE_TTL_MS) {
    return cachedItem.data;
  }

  const query = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current:
      "temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m",
    daily: "temperature_2m_max,temperature_2m_min",
    timezone: "auto",
    forecast_days: String(forecastDays),
  });

  if (includeHourly) {
    query.set("hourly", "temperature_2m,relative_humidity_2m,wind_speed_10m");
  }

  const response = await fetch(`${WEATHER_ENDPOINT}?${query.toString()}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error("Weather API failed");
  }

  const data = await response.json();
  weatherCache.set(cacheKey, { timestamp: Date.now(), data });
  return data;
}

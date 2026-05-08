import { useEffect, useState } from "react";
import { getCityWeather } from "../services/weatherService";

export function useCitiesWeather(cities) {
  const [weatherByCity, setWeatherByCity] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadAllCities() {
      setIsLoading(true);
      setError("");

      try {
        const results = await Promise.allSettled(
          cities.map(async (city) => {
            const data = await getCityWeather(city, {
              signal: controller.signal,
              forecastDays: 3,
            });
            return { cityId: city.id, data };
          })
        );

        const successfulCities = results
          .filter((result) => result.status === "fulfilled")
          .map((result) => [result.value.cityId, result.value.data]);

        setWeatherByCity(Object.fromEntries(successfulCities));

        const hasRejectedCities = results.some((result) => result.status === "rejected");
        if (hasRejectedCities) {
          setError(
            successfulCities.length === 0 ? "errorLoadAllCities" : "errorLoadSomeCities"
          );
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("errorLoadAllCities");
          setWeatherByCity({});
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadAllCities();
    return () => controller.abort();
  }, [cities]);

  return { weatherByCity, isLoading, error };
}

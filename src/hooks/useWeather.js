import { useEffect, useState } from "react";
import { getCityWeather } from "../services/weatherService";

export function useWeather(city, options = {}) {
  const [weather, setWeather] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      setIsLoading(true);
      setError("");

      try {
        const data = await getCityWeather(city, {
          signal: controller.signal,
          ...options,
        });
        setWeather(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("errorLoadCity");
          setWeather(null);
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadWeather();
    return () => controller.abort();
  }, [city, options]);

  return { weather, isLoading, error };
}

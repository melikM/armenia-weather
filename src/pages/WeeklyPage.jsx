import { useMemo, useState } from "react";
import CitySelector from "../components/CitySelector";
import ForecastList from "../components/ForecastList";
import HourlyForecast from "../components/HourlyForecast";
import { ARMENIA_CITIES, getCityDisplayName } from "../constants/cities";
import { useI18n } from "../context/I18nContext";
import { useWeather } from "../hooks/useWeather";

export default function WeeklyPage() {
  const { strings, locale, language } = useI18n();
  const [selectedCityId, setSelectedCityId] = useState(ARMENIA_CITIES[0].id);
  const selectedCity = useMemo(
    () => ARMENIA_CITIES.find((city) => city.id === selectedCityId) ?? ARMENIA_CITIES[0],
    [selectedCityId]
  );

  const { weather, isLoading, error } = useWeather(selectedCity, {
    forecastDays: 7,
    includeHourly: true,
  });

  return (
    <main className="app">
      <section className="card card-wide">
        <h1>{strings.weeklyTitle}</h1>
        <p className="subtitle">{strings.weeklySubtitle}</p>

        <CitySelector
          cities={ARMENIA_CITIES}
          value={selectedCity.id}
          onChange={(event) => setSelectedCityId(event.target.value)}
          label={strings.chooseCity}
          language={language}
        />

        {isLoading && <p className="status">{strings.loadingWeekly}</p>}
        {error && <p className="status error">{strings[error] ?? error}</p>}

        {weather?.daily && (
          <div className="details">
            <h2>{getCityDisplayName(selectedCity, language)}</h2>
            <ForecastList
              daily={weather.daily}
              title={strings.forecast7Days}
              locale={locale}
            />
          </div>
        )}

        {weather?.hourly && (
          <HourlyForecast
            hourly={weather.hourly}
            limit={36}
            title={strings.hourlyTitle}
            humidityLabel={strings.humidity}
            windLabel={strings.wind}
            locale={locale}
          />
        )}
      </section>
    </main>
  );
}

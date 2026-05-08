import ForecastList from "./ForecastList";
import { formatTemperature } from "../utils/formatters";

export default function WeatherCard({
  cityName,
  current,
  daily,
  showMore,
  onToggleShowMore,
  strings,
  locale,
}) {
  if (!current) {
    return (
      <div className="weather-block">
        <h2>{cityName}</h2>
        <p className="status">{strings.loadingWeather}</p>
      </div>
    );
  }

  return (
    <div className="weather-block">
      <h2>{cityName}</h2>
      <p className="temperature">{formatTemperature(current.temperature_2m)}</p>
      <p>
        {strings.feelsLike}: {formatTemperature(current.apparent_temperature)}
      </p>

      <button
        type="button"
        onClick={onToggleShowMore}
        className="toggle-btn"
        aria-expanded={showMore}
      >
        {showMore ? strings.showLess : strings.showMore}
      </button>

      {showMore && (
        <div className="details">
          <p>
            {strings.humidity}: {current.relative_humidity_2m}%
          </p>
          <p>
            {strings.wind}: {Math.round(current.wind_speed_10m)} km/h
          </p>
          <ForecastList daily={daily} title={strings.forecast3Days} locale={locale} />
        </div>
      )}
    </div>
  );
}

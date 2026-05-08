import { formatTemperature } from "../utils/formatters";

function formatHour(dateText, locale) {
  return new Date(dateText).toLocaleString(locale, {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function HourlyForecast({
  hourly,
  limit = 24,
  title,
  humidityLabel,
  windLabel,
  locale,
}) {
  if (!hourly?.time?.length) {
    return null;
  }

  return (
    <div className="hourly-list">
      <h3>{title}</h3>
      {hourly.time.slice(0, limit).map((time, index) => (
        <p key={time}>
          {formatHour(time, locale)}: {formatTemperature(hourly.temperature_2m[index])} |{" "}
          {humidityLabel} {hourly.relative_humidity_2m[index]}% | {windLabel}{" "}
          {Math.round(hourly.wind_speed_10m[index])} km/h
        </p>
      ))}
    </div>
  );
}

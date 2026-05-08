import { formatDate, formatTemperature } from "../utils/formatters";

export default function ForecastList({ daily, title, locale }) {
  if (!daily?.time?.length) {
    return null;
  }

  return (
    <div className="forecast">
      <h3>{title}</h3>
      {daily.time.map((day, index) => (
        <p key={day}>
          {formatDate(day, locale)}: {formatTemperature(daily.temperature_2m_min[index])}
          {" - "}
          {formatTemperature(daily.temperature_2m_max[index])}
        </p>
      ))}
    </div>
  );
}

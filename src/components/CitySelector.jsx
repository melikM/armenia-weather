import { getCityDisplayName } from "../constants/cities";

export default function CitySelector({ cities, value, onChange, label, language }) {
  return (
    <>
      <label htmlFor="city-select">{label}</label>
      <select id="city-select" value={value} onChange={onChange}>
        {cities.map((city) => (
          <option key={city.id} value={city.id}>
            {getCityDisplayName(city, language)}
          </option>
        ))}
      </select>
    </>
  );
}

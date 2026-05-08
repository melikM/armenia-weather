import { LANGUAGE_OPTIONS } from "../constants/strings";

export default function LanguageSelector({ value, onChange, label }) {
  return (
    <div className="language-control">
      <label htmlFor="language-select">{label}</label>
      <select id="language-select" value={value} onChange={onChange}>
        {LANGUAGE_OPTIONS.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}

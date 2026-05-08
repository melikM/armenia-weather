export function formatDate(dateText, locale = "en-US") {
  const date = new Date(dateText);
  return date.toLocaleDateString(locale, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function formatTemperature(value) {
  return `${Math.round(value)}°C`;
}

export const ARMENIA_CITIES = [
  {
    id: "yerevan",
    names: { en: "Yerevan", ru: "Ереван", hy: "Երևան" },
    latitude: 40.1772,
    longitude: 44.5035,
  },
  {
    id: "gyumri",
    names: { en: "Gyumri", ru: "Гюмри", hy: "Գյումրի" },
    latitude: 40.7942,
    longitude: 43.8453,
  },
  {
    id: "vanadzor",
    names: { en: "Vanadzor", ru: "Ванадзор", hy: "Վանաձոր" },
    latitude: 40.8128,
    longitude: 44.4883,
  },
  {
    id: "dilijan",
    names: { en: "Dilijan", ru: "Дилижан", hy: "Դիլիջան" },
    latitude: 40.7417,
    longitude: 44.8501,
  },
];

export function getCityDisplayName(city, language = "en") {
  return city.names?.[language] ?? city.names?.en ?? city.id;
}

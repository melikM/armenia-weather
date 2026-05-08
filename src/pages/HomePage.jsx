import CityWeatherItem from "../components/CityWeatherItem";
import { ARMENIA_CITIES } from "../constants/cities";
import { useI18n } from "../context/I18nContext";
import { useCitiesWeather } from "../hooks/useCitiesWeather";

export default function HomePage() {
  const { strings, locale, language } = useI18n();
  const { weatherByCity, isLoading, error } = useCitiesWeather(ARMENIA_CITIES);

  return (
    <main className="app">
      <section className="card card-wide">
        <h1>{strings.appTitle}</h1>
        <p className="subtitle">{strings.homeSubtitle}</p>

        {isLoading && <p className="status">{strings.loadingWeather}</p>}
        {error && <p className="status error">{strings[error] ?? error}</p>}

        <div className="city-grid">
          {ARMENIA_CITIES.map((city) => (
            <CityWeatherItem
              key={city.id}
              city={city}
              weather={weatherByCity[city.id]}
              strings={strings}
              locale={locale}
              language={language}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

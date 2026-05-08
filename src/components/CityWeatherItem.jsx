import { memo } from "react";
import { useToggle } from "../hooks/useToggle";
import WeatherCard from "./WeatherCard";
import { getCityDisplayName } from "../constants/cities";

function CityWeatherItem({ city, weather, strings, locale, language }) {
  const { value: showMore, toggle: toggleShowMore } = useToggle(false);

  return (
    <article className="city-panel">
      <WeatherCard
        cityName={getCityDisplayName(city, language)}
        current={weather?.current}
        daily={weather?.daily}
        showMore={showMore}
        onToggleShowMore={toggleShowMore}
        strings={strings}
        locale={locale}
      />
    </article>
  );
}

export default memo(CityWeatherItem);

# Armenia Weather App

A React + Vite weather dashboard for Armenia with:
- a 4-city overview page,
- a weekly/hourly page,
- localization (English, Russian, Armenian),
- and clean hook/service architecture.

## Features

- 2-page flow:
  - `/` -> today in 4 cities with per-card "Show more"
  - `/weekly` -> next 7 days + hourly time-based rows
- Fully localized UI in English, Russian, and Armenian
- Localized city names and date/time formatting by language
- Language preference persisted in local storage
- Resilient data loading with graceful partial-city failure handling
- API response caching (5-minute TTL) for better UX and fewer repeated requests

## Architecture Notes

- `services/weatherService.js`
  - API integration with query options (`forecastDays`, `includeHourly`)
  - in-memory response cache with TTL
- `hooks/useWeather.js`
  - single city weather state (loading, error, data)
- `hooks/useCitiesWeather.js`
  - parallel city loading with `Promise.allSettled`
  - keeps successful city data even if one city fails
- `context/I18nContext.jsx`
  - centralized localization state and helpers (`t`, `strings`, `locale`)
  - avoids prop drilling and keeps translations consistent

## Project Structure

```txt
src/
  components/
    CitySelector.jsx
    CityWeatherItem.jsx
    ForecastList.jsx
    HourlyForecast.jsx
    LanguageSelector.jsx
    WeatherCard.jsx
  constants/
    cities.js
    strings.js
  context/
    I18nContext.jsx
  hooks/
    useCitiesWeather.js
    useToggle.js
    useWeather.js
  pages/
    HomePage.jsx
    WeeklyPage.jsx
  services/
    weatherService.js
  utils/
    formatters.js
  App.css
  App.jsx
  main.jsx
```

## Getting Started

### 1) Install dependencies

```bash
npm.cmd install
```

### 2) Start development server

```bash
npm.cmd run dev
```

Open the local URL shown in terminal (usually `http://localhost:5173`).

## Scripts

- `npm run dev` - start development server
- `npm run build` - build for production
- `npm run preview` - preview production build locally

## API

Weather data comes from [Open-Meteo](https://open-meteo.com/).


export const DEFAULT_LANGUAGE = "en";
export const LANGUAGE_STORAGE_KEY = "armenia-weather-language";

export const LANGUAGE_OPTIONS = [
  { value: "en", label: "English (US)" },
  { value: "ru", label: "Русский (Russian)" },
  { value: "hy", label: "Հայերեն (Armenian)" },
];

export const LOCALES = {
  en: "en-US",
  ru: "ru-RU",
  hy: "hy-AM",
};

export const STRINGS = {
  en: {
    navCities: "Today in 4 Cities",
    navWeekly: "Next 7 Days",
    navAriaLabel: "Main navigation",
    appTitle: "Armenian Weather",
    homeSubtitle: "Check current weather for all major cities at a glance.",
    weeklyTitle: "Weekly Forecast",
    weeklySubtitle: "See a 7-day forecast and hourly updates.",
    chooseCity: "Select a city:",
    language: "Language",
    loadingWeather: "Getting latest weather...",
    loadingWeekly: "Getting weekly forecast...",
    errorLoadCity: "We could not load weather right now. Please try again.",
    errorLoadAllCities: "We could not load all cities right now. Please try again.",
    errorLoadSomeCities: "Some cities are unavailable right now. Showing available data.",
    feelsLike: "Feels like",
    showMore: "Show more",
    showLess: "Show less",
    humidity: "Humidity",
    wind: "Wind",
    forecast3Days: "3-day outlook",
    forecast7Days: "7-day outlook",
    forecastDefault: "Forecast",
    hourlyTitle: "Hourly forecast",
  },
  ru: {
    navCities: "Сегодня в 4 городах",
    navWeekly: "Следующие 7 дней",
    navAriaLabel: "Главная навигация",
    appTitle: "Погода Армении",
    homeSubtitle: "Смотрите текущую погоду по всем крупным городам сразу.",
    weeklyTitle: "Прогноз на неделю",
    weeklySubtitle: "Прогноз на 7 дней и почасовые обновления.",
    chooseCity: "Выберите город:",
    language: "Язык",
    loadingWeather: "Получаем свежие данные о погоде...",
    loadingWeekly: "Получаем недельный прогноз...",
    errorLoadCity: "Сейчас не удалось загрузить погоду. Попробуйте еще раз.",
    errorLoadAllCities: "Сейчас не удалось загрузить все города. Попробуйте еще раз.",
    errorLoadSomeCities: "Часть городов сейчас недоступна. Показываем доступные данные.",
    feelsLike: "Ощущается как",
    showMore: "Показать больше",
    showLess: "Показать меньше",
    humidity: "Влажность",
    wind: "Ветер",
    forecast3Days: "Прогноз на 3 дня",
    forecast7Days: "Прогноз на 7 дней",
    forecastDefault: "Прогноз",
    hourlyTitle: "Почасовой прогноз",
  },
  hy: {
    navCities: "Այսօր 4 քաղաքում",
    navWeekly: "Հաջորդ 7 օրը",
    navAriaLabel: "Հիմնական նավիգացիա",
    appTitle: "Հայաստանի եղանակը",
    homeSubtitle: "Տեսեք բոլոր խոշոր քաղաքների ընթացիկ եղանակը մեկ հայացքով։",
    weeklyTitle: "Շաբաթական կանխատեսում",
    weeklySubtitle: "Տեսեք 7-օրյա և ժամային թարմացումներ։",
    chooseCity: "Ընտրեք քաղաքը՝",
    language: "Լեզու",
    loadingWeather: "Բեռնվում են վերջին եղանակային տվյալները...",
    loadingWeekly: "Բեռնվում է շաբաթական կանխատեսումը...",
    errorLoadCity: "Չհաջողվեց բեռնել եղանակը։ Խնդրում ենք կրկին փորձել։",
    errorLoadAllCities: "Չհաջողվեց բեռնել բոլոր քաղաքները։ Խնդրում ենք կրկին փորձել։",
    errorLoadSomeCities:
      "Որոշ քաղաքների տվյալները այժմ անհասանելի են։ Ցուցադրվում են հասանելի տվյալները։",
    feelsLike: "Զգացվում է ինչպես",
    showMore: "Ցույց տալ ավելին",
    showLess: "Ցույց տալ պակաս",
    humidity: "Խոնավություն",
    wind: "Քամի",
    forecast3Days: "3-օրյա տեսություն",
    forecast7Days: "7-օրյա տեսություն",
    forecastDefault: "Կանխատեսում",
    hourlyTitle: "Ժամային կանխատեսում",
  },
};

export function getTranslator(language) {
  const activeLanguage = STRINGS[language] ? language : DEFAULT_LANGUAGE;
  const dictionary = STRINGS[activeLanguage];
  const fallback = STRINGS[DEFAULT_LANGUAGE];

  return function translate(key) {
    return dictionary[key] ?? fallback[key] ?? key;
  };
}

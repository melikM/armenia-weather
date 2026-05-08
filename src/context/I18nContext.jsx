import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  LOCALES,
  STRINGS,
  getTranslator,
} from "../constants/strings";

const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return STRINGS[savedLanguage] ? savedLanguage : DEFAULT_LANGUAGE;
  });

  useEffect(() => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const t = useMemo(() => getTranslator(language), [language]);
  const strings = useMemo(() => STRINGS[language] ?? STRINGS[DEFAULT_LANGUAGE], [language]);
  const locale = LOCALES[language] ?? LOCALES[DEFAULT_LANGUAGE];

  const value = useMemo(
    () => ({ language, setLanguage, t, strings, locale }),
    [language, t, strings, locale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used inside I18nProvider");
  }
  return context;
}

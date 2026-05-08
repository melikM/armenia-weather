import { NavLink, Route, Routes } from "react-router-dom";
import LanguageSelector from "./components/LanguageSelector";
import { useI18n } from "./context/I18nContext";
import HomePage from "./pages/HomePage";
import WeeklyPage from "./pages/WeeklyPage";

export default function App() {
  const { language, setLanguage, t } = useI18n();

  return (
    <>
      <nav className="top-nav" aria-label={t("navAriaLabel")}>
        <LanguageSelector
          value={language}
          onChange={(event) => setLanguage(event.target.value)}
          label={t("language")}
        />
        <NavLink to="/" end className={({ isActive }) => (isActive ? "active-link" : "")}>
          {t("navCities")}
        </NavLink>
        <NavLink
          to="/weekly"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          {t("navWeekly")}
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/weekly" element={<WeeklyPage />} />
      </Routes>
    </>
  );
}

// import { useTranslation } from "react-i18next";
//
// export const LanguageSwitcher = () => {
//   const { i18n } = useTranslation();
//
//   return (
//     <select
//       value={i18n.resolvedLanguage ?? "bg"}
//       onChange={(event) => void i18n.changeLanguage(event.target.value)}
//     >
//       <option value="bg">🇧🇬 Български</option>
//       <option value="en">🇬🇧 English</option>
//     </select>
//   );
// };


import { useTranslation } from "react-i18next";

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const currentLanguage = i18n.resolvedLanguage ?? "bg";

  return (
    <div
      className="language-switcher"
      role="group"
      aria-label="Select language"
    >
      <button
        type="button"
        className={`language-option ${
          currentLanguage === "bg" ? "active" : ""
        }`}
        aria-pressed={currentLanguage === "bg"}
        onClick={() => void i18n.changeLanguage("bg")}
      >
        BG
      </button>

      <span className="language-divider" aria-hidden="true" />

      <button
        type="button"
        className={`language-option ${
          currentLanguage === "en" ? "active" : ""
        }`}
        aria-pressed={currentLanguage === "en"}
        onClick={() => void i18n.changeLanguage("en")}
      >
        EN
      </button>
    </div>
  );
};

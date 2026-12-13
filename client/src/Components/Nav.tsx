import { useState } from "react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";

export const Nav = () => {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="container nav">
          <a
            className="logo"
            href="#home"
            aria-label="Perfect Lap homepage"
            onClick={closeMenu}
          >
            <img
              src="logo.png"
              alt="Perfect Lap"
              className="logo-image"
            />
          </a>

          <nav
            id="primary-navigation"
            className={`nav-links${menuOpen ? " open" : ""}`}
            aria-label="Main navigation"
          >
            <a href="#home" onClick={closeMenu}>
              {t("nav.home")}
            </a>

            <a href="#services" onClick={closeMenu}>
              {t("nav.services")}
            </a>

            <a href="#inventory" onClick={closeMenu}>
              {t("nav.vehicles")}
            </a>

            <a href="#about-us" onClick={closeMenu}>
              {t("nav.aboutUs")}
            </a>

            <a href="#process" onClick={closeMenu}>
              {t("nav.howItWorks")}
            </a>

            <a href="#contact-us" onClick={closeMenu}>
              {t("nav.contacts")}
            </a>

            {/* Mobile language switcher */}
            <div className="nav-language-mobile">
              <LanguageSwitcher />
            </div>

            {/* Mobile inquiry button */}
            <a
              className="nav-mobile-inquiry btn btn-primary"
              href="#contact-us"
              onClick={closeMenu}
            >
              {t("common.makeARequest")}
              <span className="arrow">↗</span>
            </a>
          </nav>

          <div className="nav-utilities">
            <div className="nav-language-desktop">
              <LanguageSwitcher />
            </div>

            <a className="btn btn-primary" href="#contact-us">
              {t("common.makeARequest")}
              <span className="arrow">↗</span>
            </a>
          </div>

          <button
            type="button"
            className="menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </header>
      {menuOpen && (
        <div
          className="nav-overlay"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
};

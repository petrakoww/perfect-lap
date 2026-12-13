import { useTranslation } from "react-i18next";

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer>
      <div className="container footer-inner">
        <a className="logo" href="#home" aria-label="Perfect Lap homepage">
          <img
            src='logo.png'
            alt="Perfect Lap"
            className="logo-image"
          />
        </a>

        <p>
          © {new Date().getFullYear()} Perfect Lap.{" "}
          {t("common.allRightsReserved")}
        </p>
      </div>
    </footer>
  );
};

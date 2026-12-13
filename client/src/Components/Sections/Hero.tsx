import { useTranslation } from "react-i18next";
import { useContactForm } from "../../Context/FormDataContext";
import { CustomerEnumType } from "../../enums/common";

export const HeroSection = () => {
  const { updateFormData } = useContactForm();

  const { t } = useTranslation();

  return (
    <div className="hero" id="home">
      <div className="container hero-content">
        <div className="eyebrow">{t("hero.headline")}</div>
        <h1>
          {t("hero.yourCar")}
          <br />
          <em>{t("hero.ourPassion")}</em>
        </h1>
        <p>{t("hero.description")}</p>
        <div className="hero-actions">
          <a
            className="btn btn-primary"
            href="#contact-us"
            onClick={() => updateFormData({ service: CustomerEnumType.import })}
          >
            {t("hero.requestCar")} <span className="arrow">↗</span>
          </a>
          <a className="btn btn-ghost" href="#services">
            {t("hero.checkServices")} <span className="arrow">→</span>
          </a>
        </div>
      </div>

      <div className="hero-bottom">
        <div className="container facts">
          <div className="fact">
            <strong>01.</strong>
            <span>{t("services.service1.title")}</span>
          </div>
          <div className="fact">
            <strong>02.</strong>
            <span>{t("services.service2.title")}</span>
          </div>
          <div className="fact">
            <strong>03.</strong>
            <span>{t("services.service3.title")}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

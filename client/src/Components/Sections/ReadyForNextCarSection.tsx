import { useTranslation } from "react-i18next";

export const ReadyForNextCarSection = () => {
  const { t } = useTranslation();

  return (
    <div className="cta-band">
      <div className="container cta-layout">
        <div>
          <h2>{t("readyForNextCar.title")}</h2>
          <p>{t("readyForNextCar.description")}</p>
        </div>
        <a className="btn" href="#contact-us">
          {t("common.makeARequest")} <span className="arrow">↗</span>
        </a>
      </div>
    </div>
  );
};

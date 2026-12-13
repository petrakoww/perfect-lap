import { useTranslation } from "react-i18next";

export const ServicesSection = () => {
  const { t } = useTranslation();

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-top">
          <div>
            <div className="eyebrow">{t("services.sectionInfo")}</div>
            <h2 className="section-heading">{t("services.title")}</h2>
          </div>
          <p className="section-copy">{t("services.description")}</p>
        </div>
        <div className="services-grid">
          <article className="service">
            <svg viewBox="0 0 48 48" fill="none" stroke="currentColor">
              <path d="M5 29h38l-4-11H10L5 29Zm4 0v8h6v-5m18 0v5h6v-8M12 18l5-7h14l5 7M6 24H2m40 0h4" />
            </svg>
            <h3>{t("services.service1.title")}</h3>
            <p>{t("services.service1.description")}</p>
            <a className="more" href="#contact-us">
              {t("common.makeARequest")} ↗
            </a>
          </article>
          <article className="service">
            <svg viewBox="0 0 48 48" fill="none" stroke="currentColor">
              <path d="m10 37 12-12M28 12a11 11 0 0 0 12 14L27 39a8 8 0 0 1-11-11l13-13A11 11 0 0 0 28 12ZM7 9l7 7m-8 0 8-8" />
            </svg>
            <h3>{t("services.service2.title")}</h3>
            <p>{t("services.service2.description")}</p>
            <a className="more" href="#contact-us">
              {t("common.makeARequest")} ↗
            </a>
          </article>
          <article className="service">
            <svg viewBox="0 0 48 48" fill="none" stroke="currentColor">
              <path d="M24 4 7 11v13c0 11 7 17 17 21 10-4 17-10 17-21V11L24 4Zm-9 20 6 6 12-13" />
            </svg>
            <h3>{t("services.service3.title")}</h3>
            <p>{t("services.service3.description")}</p>
            <a className="more" href="#contact-us">
              {t("common.makeARequest")} ↗
            </a>
          </article>
        </div>
      </div>
    </section>
  );
};

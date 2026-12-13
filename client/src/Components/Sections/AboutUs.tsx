import { useTranslation } from "react-i18next";

export const AboutUsSection = () => {
  const { t } = useTranslation();

  return (
    <section className="about" id="#about-us">
      <div className="container about-layout">
        <div className="about-image" role="img" aria-label="car_image" />
        <div>
          <div className="eyebrow">{t("aboutUs.sectionInfo")}</div>
          <h2 className="section-heading">{t("aboutUs.title")}</h2>
          <p className="section-copy">{t("aboutUs.description")}</p>
          <ul>
            <li>{t("aboutUs.list.item1")}</li>
            <li>{t("aboutUs.list.item2")}</li>
            <li>{t("aboutUs.list.item3")}</li>
          </ul>
          <a href="#contact-us" className="btn btn-primary">
            {t("aboutUs.contactUs")} <span className="arrow">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
};

import { useTranslation } from "react-i18next";

export const ProcessSection = () => {
  const { t } = useTranslation();

  return (
    <section className="process" id="process">
      <div className="container">
        <div className="eyebrow">{t("process.sectionInfo")}</div>
        <h2 className="section-heading">{t("process.title")}</h2>
        <p className="section-copy">{t("process.description")}</p>
        <div className="steps">
          <article className="step">
            <b>01</b>
            <h3>{t("process.steps.step1.title")}</h3>
            <p>{t("process.steps.step1.description")}</p>
          </article>
          <article className="step">
            <b>02</b>
            <h3>{t("process.steps.step2.title")}</h3>
            <p>{t("process.steps.step2.description")}</p>
          </article>
          <article className="step">
            <b>03</b>
            <h3>{t("process.steps.step3.title")}</h3>
            <p>{t("process.steps.step3.description")}</p>
          </article>
          <article className="step">
            <b>04</b>
            <h3>{t("process.steps.step4.title")}</h3>
            <p>{t("process.steps.step4.description")}</p>
          </article>
        </div>
      </div>
    </section>
  );
};

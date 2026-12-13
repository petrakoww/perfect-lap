import { useTranslation } from "react-i18next";
import { ContactForm } from "./ContactForm";

export const ContactUsSection = () => {
  const { t } = useTranslation();

  return (
    <section className="contactUs" id="contact-us">
      <div className="container contact-layout">
        <div>
          <div className="eyebrow">{t("contacts.sectionInfo")}</div>
          <h2 className="section-heading">{t("contacts.title")}</h2>
          <p className="section-copy">{t("contacts.description")}</p>
        </div>

        <ContactForm />
      </div>
    </section>
  );
};

import { useTranslation } from "react-i18next";
import { ChangeEvent, FormEvent, useState } from "react";
import { useContactForm } from "../../Context/FormDataContext";
import { CustomerEnumType } from "../../enums/common";

export const ContactForm = () => {
  const { t } = useTranslation();
  const { formData, updateFormData, resetFormData } = useContactForm();

  const [formResult, setFormResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    updateFormData({ [event.target.name]: event.target.value });
  };

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;
    if (!formData.name || !formData.phone || !formData.message) {
      setFormResult(t("contactForm.emptyFieldsError"));
      return;
    }

    setIsSubmitting(true);
    setFormResult("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SERVER_URL}/api/customer-requests`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      resetFormData();
      setFormResult(t("contactForm.submitSuccess"));
    } catch {
      setFormResult(t("contactForm.submitError"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="form" onSubmit={handleFormSubmit}>
      <div className="two">
        <label>
          {t("contactForm.fields.name.label")}
          <input
            name="name"
            placeholder={t("contactForm.fields.name.placeholder")}
            required
            value={formData.name}
            onChange={handleFormChange}
          />
        </label>
        <label>
          {t("contactForm.fields.phone.label")}
          <input
            name="phone"
            placeholder={t("contactForm.fields.phone.placeholder")}
            required
            value={formData.phone}
            onChange={handleFormChange}
          />
        </label>
      </div>
      <label>
        {t("contactForm.fields.service.label")}
        <select
          name="service"
          value={formData.service}
          onChange={handleFormChange}
        >
          <option value={CustomerEnumType.import}>
            {t("contactForm.fields.service.options.import")}
          </option>
          <option value={CustomerEnumType.buy}>
            {t("contactForm.fields.service.options.buy")}
          </option>
          <option value={CustomerEnumType.repair}>
            {t("contactForm.fields.service.options.repair")}
          </option>
          <option value={CustomerEnumType.inspection}>
            {t("contactForm.fields.service.options.inspection")}
          </option>
          <option value={CustomerEnumType.other}>
            {t("contactForm.fields.service.options.other")}
          </option>
        </select>
      </label>
      <label>
        {t("contactForm.fields.message.label")}
        <textarea
          name="message"
          required
          placeholder={t("contactForm.fields.message.placeholder")}
          value={formData.message}
          onChange={handleFormChange}
        />
      </label>
      <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
        {t("common.makeARequest")} <span className="arrow">↗</span>
      </button>
      {formResult && (
        <p className="form-result visible" role="status">
          {formResult}
        </p>
      )}
    </form>
  );
};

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

      const data = (await response.json().catch(() => null)) as {
        actionResult?: string;
        error?: string;
      } | null;

      if (!response.ok) {
        const errorCode = data?.actionResult || data?.error || "submitError";
        setFormResult(
          t(`contactForm.validationErrors.${errorCode}`, {
            defaultValue: t("contactForm.submitError"),
          }),
        );
        return;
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
          <span>
            {t("contactForm.fields.email.label")}{" "}
            <span className="required-mark" aria-hidden="true">
              *
            </span>
          </span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder={t("contactForm.fields.email.placeholder")}
            required
            value={formData.email}
            onChange={handleFormChange}
          />
        </label>
        <label>
          {t("contactForm.fields.phone.label")}
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder={t("contactForm.fields.phone.placeholder")}
            value={formData.phone}
            onChange={handleFormChange}
          />
        </label>
      </div>
      <label>
        <span>
          {t("contactForm.fields.service.label")}{" "}
          <span className="required-mark" aria-hidden="true">
            *
          </span>
        </span>
        <select
          name="service"
          required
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
        <span>
          {t("contactForm.fields.message.label")}{" "}
          <span className="required-mark" aria-hidden="true">
            *
          </span>
        </span>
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

import { formatNum, getCarImages } from "../utils/common";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import ICar from "../types/models";
import { useTranslation } from "react-i18next";
import { useContactForm } from "../Context/FormDataContext";
import { NotAssigned } from "../constants/common";

export const Modal = ({
  selectedCar,
  selectedImage,
  setSelectedImage,
  closeModal,
}: {
  selectedCar: ICar;
  selectedImage: number;
  setSelectedImage: Dispatch<SetStateAction<number>>;
  closeModal: () => void;
}) => {
  const { t } = useTranslation();
  const { updateFormData } = useContactForm();

  useEffect(() => {
    if (!selectedCar) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();

      if (event.key === "ArrowRight") {
        setSelectedImage(
          (current) =>
            (current + 1) % Math.max(1, getCarImages(selectedCar).length),
        );
      }

      if (event.key === "ArrowLeft") {
        setSelectedImage(
          (current) =>
            (current - 1 + Math.max(1, getCarImages(selectedCar).length)) %
            Math.max(1, getCarImages(selectedCar).length),
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedCar]);

  const handleCarInquiry = (car: ICar) => {
    updateFormData({
      service: "buy",
      message: t("inventory.carInquiry", {
        title: `${car.brand} ${car.model}`,
        year: car.year,
        price: formatNum(car.price),
      }),
    });
  };

  // const isMobileUrlValid = (value: string) => {
  //   if (!value) return false;
  //   try {
  //     const url = new URL(value);
  //     return (
  //       ["http:", "https:"].includes(url.protocol) &&
  //       (url.hostname === "mobile.bg" || url.hostname === "www.mobile.bg")
  //     );
  //   } catch {
  //     return false;
  //   }
  // };

  return (
    <div
      className="pl-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeModal();
      }}
    >
      <section
        className="pl-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`Info about ${selectedCar.brand} ${selectedCar.model}`}
      >
        <button
          className="pl-modal-close"
          type="button"
          onClick={closeModal}
          aria-label="Close modal"
        >
          ×
        </button>
        <div className="pl-modal-layout">
          <div className="pl-modal-gallery">
            <div className="pl-modal-photo">
              {getCarImages(selectedCar).length ? (
                <img
                  src={getCarImages(selectedCar)[selectedImage]}
                  alt={`${selectedCar.brand} — image ${selectedImage + 1}`}
                />
              ) : (
                <img
                  src={`${import.meta.env.VITE_SERVER_URL}/public/assets/logo.png`}
                  alt={`logo`}
                />
              )}
              {getCarImages(selectedCar).length > 1 && (
                <>
                  <button
                    type="button"
                    className="pl-gallery-prev"
                    aria-label="Previous image"
                    onClick={() =>
                      setSelectedImage(
                        (selectedImage - 1 + getCarImages(selectedCar).length) %
                          getCarImages(selectedCar).length,
                      )
                    }
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="pl-gallery-next"
                    aria-label="Next image"
                    onClick={() =>
                      setSelectedImage(
                        (selectedImage + 1) % getCarImages(selectedCar).length,
                      )
                    }
                  >
                    ›
                  </button>
                </>
              )}
            </div>
            {getCarImages(selectedCar).length > 1 && (
              <div className="pl-modal-thumbs">
                {getCarImages(selectedCar).map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    className={selectedImage === index ? "active" : ""}
                    onClick={() => setSelectedImage(index)}
                    aria-label={`Image ${index + 1}`}
                  >
                    <img src={image} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="pl-modal-content">
            <p className="pl-modal-eyebrow">
              PERFECT LAP / {t("common.vehicles")}
            </p>
            <h2>{`${selectedCar.brand} ${selectedCar.model}`}</h2>
            <div className="pl-modal-price">
              {`${formatNum(selectedCar.price)} €`}
            </div>
            <div className="pl-modal-specs">
              {[
                [t("models.car.brand"), selectedCar.brand],
                [t("models.car.model"), selectedCar.model],
                [
                  t("models.car.year"),
                  selectedCar.year
                    ? `${selectedCar.year} ${t("inventory.year")}`
                    : null,
                ],
                [
                  t("models.car.odometer"),
                  `${formatNum(selectedCar.odometer ?? 0)} ${t("inventory.km")}`,
                ],
                [
                  t("models.car.fuelType"),
                  t(`inventory.fuelTypes.${selectedCar.fuelType}`),
                ],
                [
                  t("models.car.gearboxType"),
                  t(`inventory.gearboxTypes.${selectedCar.gearboxType}`),
                ],
                [
                  t("models.car.power"),
                  selectedCar.power
                    ? `${selectedCar.power} ${t("inventory.hp")}`
                    : NotAssigned,
                ],
                [
                  t("models.car.status"),
                  t(`inventory.carStatus.${selectedCar.status}`),
                ],
              ]
                .filter(
                  ([, value]) =>
                    value !== undefined && value !== null && value !== "",
                )
                .map(([name, value]) => (
                  <div key={name}>
                    <small>{name}</small>
                    <strong>{value}</strong>
                  </div>
                ))}
            </div>
            {selectedCar.description && (
              <div className="pl-modal-description">
                <h3>{t("common.description")}</h3>
                <p>{selectedCar.description}</p>
              </div>
            )}
            <div className="pl-modal-actions">
              <a
                className="btn btn-primary"
                href="#contact-us"
                onClick={() => {
                  handleCarInquiry(selectedCar);
                  closeModal();
                }}
              >
                {t("common.makeARequest")} ↗
              </a>
              {/*{isMobileUrlValid(selectedCar.carWebsiteUrl) && (*/}
              <a
                className="btn btn-ghost"
                href={selectedCar.carWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("common.viewIn", { site: selectedCar.carWebsite })} ↗
              </a>
              {/*)}*/}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

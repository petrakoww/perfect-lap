import { useEffect, useState } from "react";
import tire from "../assets/tire.svg";

export const BackToTopButton = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [rotation, setRotation] = useState(window.scrollY * 0.3);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
      setRotation(window.scrollY * 0.3);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      className={`back-to-top${showBackToTop ? " visible" : ""}`}
      aria-label="Back to top"
      onClick={scrollToTop}
    >
      <img
        className="back-to-top__tire"
        src={tire}
        alt=""
        style={{ transform: `rotate(${rotation}deg)` }}
      />
    </button>
  );
};

import { useState } from "react";
import "./App.css";
import { Nav } from "./Components/Nav";
import { BackToTopButton } from "./Components/BackToTopButton";
import { Footer } from "./Components/Footer";
import { Modal } from "./Components/Modal";
import {
  AboutUsSection,
  ContactUsSection,
  HeroSection,
  InventorySection,
  ProcessSection,
  ReadyForNextCarSection,
  ServicesSection,
} from "./Components/Sections/index";
import { ContactFormProvider } from "./Context/FormDataContext";
import ICar from "./types/models";

function App() {
  const [selectedCar, setSelectedCar] = useState<ICar | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <>
      <Nav />

      <ContactFormProvider>
        <main>
          <HeroSection />
          <ServicesSection />
          <InventorySection
            setSelectedCar={setSelectedCar}
            setSelectedImage={setSelectedImage}
          />
          <AboutUsSection />
          <ProcessSection />
          <ReadyForNextCarSection />
          <ContactUsSection />
        </main>

        {selectedCar && (
          <Modal
            selectedCar={selectedCar}
            selectedImage={selectedImage}
            setSelectedImage={setSelectedImage}
            closeModal={() => setSelectedCar(null)}
          />
        )}
      </ContactFormProvider>

      <BackToTopButton />
      <Footer />
    </>
  );
}

export default App;

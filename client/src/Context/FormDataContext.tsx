import {
  createContext,
  useContext,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";
import { CustomerEnumType } from "../enums/common";

interface ContactFormData {
  email: string;
  phone: string;
  service: keyof typeof CustomerEnumType;
  message: string;
}

interface ContactFormContextType {
  formData: ContactFormData;
  setFormData: Dispatch<SetStateAction<ContactFormData>>;
  updateFormData: (data: Partial<ContactFormData>) => void;
  resetFormData: () => void;
}

const initialFormData: ContactFormData = {
  email: "",
  phone: "",
  service: CustomerEnumType.import,
  message: "",
};

const ContactFormContext = createContext<ContactFormContextType | undefined>(
  undefined,
);

export const ContactFormProvider = ({ children }: { children: ReactNode }) => {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);

  const updateFormData = (data: Partial<ContactFormData>) => {
    setFormData((prev) => ({
      ...prev,
      ...data,
    }));
  };

  const resetFormData = () => {
    setFormData(initialFormData);
  };

  return (
    <ContactFormContext.Provider
      value={{
        formData,
        setFormData,
        updateFormData,
        resetFormData,
      }}
    >
      {children}
    </ContactFormContext.Provider>
  );
};

export const useContactForm = () => {
  const context = useContext(ContactFormContext);

  if (!context) {
    throw new Error("useContactForm must be used inside ContactFormProvider");
  }

  return context;
};

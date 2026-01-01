// src/i18n.js
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Simple translations example
const resources = {
  en: {
    translation: {
      welcome: "Welcome to Global Wellness",
    },
  },
  es: {
    translation: {
      welcome: "Bienvenido a Global Wellness",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en", // default language
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;

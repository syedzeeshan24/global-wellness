// src/components/LanguageSwitcher.jsx
import React from "react";
import { useTranslation } from "react-i18next";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <select
      value={i18n.language}
      onChange={(e) => changeLanguage(e.target.value)}
      style={{
        padding: "0.3rem 0.5rem",
        marginLeft: "1rem",
        borderRadius: "6px",
        border: "1px solid #ccc",
      }}
    >
      <option value="en">English</option>
      <option value="hi">हिंदी</option>
      <option value="es">Español</option>
    </select>
  );
};

export default LanguageSwitcher;

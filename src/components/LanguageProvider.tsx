"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "hi" | "te";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    appTitle: "Police Complaint Portal",
    fileComplaint: "File a Complaint",
    checkStatus: "Check Status",
    dashboard: "Dashboard",
  },
  hi: {
    appTitle: "पुलिस शिकायत पोर्टल",
    fileComplaint: "शिकायत दर्ज करें",
    checkStatus: "स्थिति जांचें",
    dashboard: "डैशबोर्ड",
  },
  te: {
    appTitle: "పోలీసు ఫిర్యాదు పోర్టల్",
    fileComplaint: "ఫిర్యాదు చేయండి",
    checkStatus: "స్థితిని తనిఖీ చేయండి",
    dashboard: "డాష్‌బోర్డ్",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string) => {
    return translations[language][key as keyof typeof translations["en"]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

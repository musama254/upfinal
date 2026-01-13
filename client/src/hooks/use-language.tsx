import { createContext, useContext, useState, ReactNode, useEffect } from "react";

type Language = "en" | "zh" | "es";

interface Translations {
  [key: string]: {
    [key in Language]: string;
  };
}

export const translations: Translations = {
  home: { en: "Home", zh: "首页", es: "Inicio" },
  guides: { en: "Guides", zh: "指南", es: "Guías" },
  progress: { en: "Progress", zh: "进度", es: "Progreso" },
  quiz: { en: "Quiz", zh: "测试", es: "Cuestionario" },
  heroTitle: { en: "Your Potential is", zh: "你的潜力是", es: "Tu potencial es" },
  heroSubtitle: { en: "Limitless", zh: "无限的", es: "Ilimitado" },
  heroDesc: { en: "Every day is an opportunity to grow, inspire, and lift others up.", zh: "每一天都是成长、启发和提升他人的机会。", es: "Cada día es una oportunidad para crecer, inspirar y elevar a los demás." },
  startJourney: { en: "Health Tips", zh: "健康贴士", es: "Consejos de salud" },
  exploreGuides: { en: "Explore Guides", zh: "探索指南", es: "Explorar guías" },
  coreValues: { en: "Our Core Values", zh: "核心价值", es: "Nuestros valores" },
  mentalHealthTitle: { en: "Understanding Mental Health", zh: "了解心理健康", es: "Entender la salud mental" },
  healthTipsTitle: { en: "Health & Wellness Tips", zh: "健康与保健贴士", es: "Consejos de salud y bienestar" },
  nutrition: { en: "Nutrition First", zh: "营养优先", es: "Nutrición primero" },
  movement: { en: "Consistent Movement", zh: "持续运动", es: "Movimiento constante" },
  sleep: { en: "Sleep Quality", zh: "睡眠质量", es: "Calidad del sueño" }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("uplifterra_lang");
    return (saved as Language) || "en";
  });

  useEffect(() => {
    localStorage.setItem("uplifterra_lang", language);
  }, [language]);

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}

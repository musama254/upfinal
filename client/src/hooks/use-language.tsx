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
  sleep: { en: "Sleep Quality", zh: "睡眠质量", es: "Calidad del sueño" },
  mentalReset: { en: "Mental Reset", zh: "心理重置", es: "Reinicio mental" },
  mindfulCaffeine: { en: "Mindful Caffeine", zh: "正念咖啡因", es: "Cafeína consciente" },
  listenBody: { en: "Listen to Your Body", zh: "倾听你的身体", es: "Escucha a tu cuerpo" },
  returnDashboard: { en: "Return to Dashboard", zh: "返回仪表板", es: "Volver al tablero" },
  smallSteps: { en: "Small Steps, ", zh: "小步走，", es: "Pasos pequeños, " },
  bigChanges: { en: "Big Changes", zh: "大改变", es: "Grandes cambios" },
  healthDescription: { en: "Improving your health isn't about perfection. It's about making better choices today than you did yesterday.", zh: "改善健康并不在于完美。而在于今天做出比昨天更好的选择。", es: "Mejorar tu salud no se trata de perfección. Se trata de tomar mejores decisiones hoy que ayer." },
  recommended: { en: "Recommended", zh: "推荐", es: "Recomendado" },
  nutritionDesc: { en: "Focus on whole foods. Incorporate more greens and stay hydrated throughout the day.", zh: "专注于天然食品。加入更多绿色蔬菜，并全天保持水分。", es: "Céntrate en alimentos integrales. Incorpora más verduras y mantente hidratado durante todo el día." },
  movementDesc: { en: "You don't need hours at the gym. A brisk 20-minute walk daily makes a massive difference.", zh: "你不需要在健身房待上几个小时。每天快走20分钟就会产生巨大的变化。", es: "No necesitas horas en el gimnasio. Una caminata rápida de 20 minutos al día marca una gran diferencia." },
  sleepDesc: { en: "Aim for 7-9 hours of restful sleep. Create a wind-down routine without screens.", zh: "目标是 7-9 小时的充足睡眠。制定一个没有屏幕的放松程序。", es: "Apunta a 7-9 horas de sueño reparador. Crea una rutina de relajación sin pantallas." },
  mentalResetDesc: { en: "Practice mindfulness or meditation for just 5 minutes to reduce cortisol levels.", zh: "练习正念或冥想仅 5 分钟即可降低皮质醇水平。", es: "Practica mindfulness o meditación durante solo 5 minutos para reducir los niveles de cortisol." },
  mindfulCaffeineDesc: { en: "Limit caffeine intake after noon to ensure your natural sleep cycle isn't disrupted.", zh: "中午以后限制咖啡因摄入量，以确保自然睡眠周期不受干扰。", es: "Limita la ingesta de cafeína después del mediodía para asegurar que tu ciclo natural de sueño no se vea interrumpido." },
  listenBodyDesc: { en: "Rest is just as important as work. If you feel burnt out, give yourself permission to pause.", zh: "休息和工作一样重要。如果你感到精疲力竭，请允许自己暂停一下。", es: "El descanso es tan importante como el trabajo. Si te sientes agotado, date permiso para hacer una pausa." },
  quizComplete: { en: "Quiz Complete!", zh: "测试完成！", es: "¡Cuestionario completado!" },
  tryAgain: { en: "Try Again", zh: "再试一次", es: "Intentar de nuevo" },
  backHome: { en: "Back Home", zh: "返回首页", es: "Volver al inicio" },
  question: { en: "Question", zh: "问题", es: "Pregunta" },
  of: { en: "of", zh: "之", es: "de" },
  nextQuestion: { en: "Next Question", zh: "下一题", es: "Siguiente pregunta" },
  finishQuiz: { en: "Finish Quiz", zh: "完成测试", es: "Finalizar" },
  wellnessGuides: { en: "Wellness Guides", zh: "健康指南", es: "Guías de bienestar" },
  mentalWellnessTips: { en: "Tips for Mental Wellness", zh: "心理健康贴士", es: "Consejos para el bienestar mental" },
  mentalHealthGuidance: { en: "Mental Health Guidance", zh: "心理健康指导", es: "Orientación de salud mental" },
  mentalHealthDesc: { en: "Real support for real struggles. Whether you're facing depression, anxiety, chronic conditions, or systemic challenges, these guides offer practical wisdom and compassion.", zh: "为真实的挣扎提供真正的支持。无论您面临抑郁、焦虑、慢性疾病还是系统性挑战，这些指南都提供实用的智慧和同情心。", es: "Apoyo real para luchas reales. Ya sea que enfrentes depresión, ansiedad, condiciones crónicas o desafíos sistémicos, estas guías ofrecen sabiduría práctica y compasión." }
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

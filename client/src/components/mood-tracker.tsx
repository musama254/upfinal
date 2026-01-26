import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { Smile, Meh, Frown, Heart, Sparkles } from "lucide-react";

type Mood = "great" | "good" | "okay" | "low" | "struggling";

interface MoodOption {
  id: Mood;
  icon: typeof Smile;
}

const moodOptions: MoodOption[] = [
  { id: "great", icon: Sparkles },
  { id: "good", icon: Smile },
  { id: "okay", icon: Meh },
  { id: "low", icon: Frown },
  { id: "struggling", icon: Heart },
];

const translations: Record<string, Record<Mood | "title" | "question" | "thankYou" | "message" | "another", string>> = {
  en: {
    title: "Mood Check-In",
    question: "How are you feeling right now?",
    great: "Great",
    good: "Good",
    okay: "Okay",
    low: "Low",
    struggling: "Struggling",
    thankYou: "Thank you for sharing",
    message: "Remember, every feeling is valid. We're here for you.",
    another: "Check in again",
  },
  es: {
    title: "Estado de Ánimo",
    question: "¿Cómo te sientes ahora?",
    great: "Genial",
    good: "Bien",
    okay: "Regular",
    low: "Bajo",
    struggling: "Difícil",
    thankYou: "Gracias por compartir",
    message: "Recuerda, cada sentimiento es válido. Estamos aquí para ti.",
    another: "Registrar de nuevo",
  },
  zh: {
    title: "心情记录",
    question: "你现在感觉如何？",
    great: "很棒",
    good: "不错",
    okay: "一般",
    low: "低落",
    struggling: "困难",
    thankYou: "感谢分享",
    message: "记住，每种感受都是有效的。我们在这里陪伴你。",
    another: "再次记录",
  },
};

const encouragements: Record<string, Record<Mood, string>> = {
  en: {
    great: "Wonderful! Keep riding that positive wave!",
    good: "That's great to hear! Keep up the good energy.",
    okay: "It's okay to feel okay. Tomorrow is a new day.",
    low: "Sending you warmth. Small steps can lead to brighter days.",
    struggling: "You're brave for acknowledging this. Please be gentle with yourself.",
  },
  es: {
    great: "¡Maravilloso! ¡Sigue con esa onda positiva!",
    good: "¡Qué bueno escuchar eso! Mantén esa buena energía.",
    okay: "Está bien sentirse así. Mañana es un nuevo día.",
    low: "Te enviamos calidez. Pequeños pasos pueden llevar a días más brillantes.",
    struggling: "Eres valiente por reconocer esto. Por favor, sé gentil contigo mismo.",
  },
  zh: {
    great: "太棒了！保持这份积极的心态！",
    good: "很高兴听到！保持这份好能量。",
    okay: "感觉一般也没关系。明天是新的一天。",
    low: "送你温暖。小小的进步可以带来更光明的日子。",
    struggling: "承认这一点需要勇气。请对自己温柔一些。",
  },
};

export function MoodTracker() {
  const { language } = useLanguage();
  const reducedMotion = useReducedMotion();
  const t = translations[language] || translations.en;
  const e = encouragements[language] || encouragements.en;
  
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleMoodSelect = (mood: Mood) => {
    setSelectedMood(mood);
    setShowConfirmation(true);
  };

  const handleReset = () => {
    setSelectedMood(null);
    setShowConfirmation(false);
  };

  return (
    <Card className="overflow-visible">
      <CardContent className="pt-6">
        <h3 className="text-lg font-semibold mb-2 text-center" data-testid="text-mood-title">
          {t.title}
        </h3>
        
        <AnimatePresence mode="wait">
          {!showConfirmation ? (
            <motion.div
              key="selection"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.2 }}
            >
              <p className="text-muted-foreground text-center mb-6" data-testid="text-mood-question">
                {t.question}
              </p>
              
              <div className="flex justify-center gap-2 flex-wrap">
                {moodOptions.map((mood, index) => (
                  <motion.div
                    key={mood.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ 
                      delay: reducedMotion ? 0 : index * 0.05,
                      duration: reducedMotion ? 0 : 0.3
                    }}
                  >
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleMoodSelect(mood.id)}
                      className="flex flex-col items-center gap-1 h-auto py-2 px-3"
                      data-testid={`button-mood-${mood.id}`}
                    >
                      <mood.icon className="w-6 h-6 text-primary" />
                      <span className="text-xs">{t[mood.id]}</span>
                    </Button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.3 }}
              className="text-center py-4"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ 
                  type: "spring",
                  stiffness: 200,
                  damping: 15,
                  duration: reducedMotion ? 0 : undefined
                }}
                className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center"
              >
                {selectedMood && (() => {
                  const MoodIcon = moodOptions.find(m => m.id === selectedMood)?.icon || Smile;
                  return <MoodIcon className="w-8 h-8 text-primary" />;
                })()}
              </motion.div>
              
              <h4 className="font-semibold mb-2" data-testid="text-mood-thanks">
                {t.thankYou}
              </h4>
              <p className="text-muted-foreground text-sm mb-2" data-testid="text-mood-encouragement">
                {selectedMood && e[selectedMood]}
              </p>
              <p className="text-muted-foreground/70 text-xs mb-4" data-testid="text-mood-message">
                {t.message}
              </p>
              
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleReset}
                data-testid="button-mood-reset"
              >
                {t.another}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}

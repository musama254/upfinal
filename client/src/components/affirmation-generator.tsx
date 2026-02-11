import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Copy, Check, Heart } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useToast } from "@/hooks/use-toast";

const affirmations: Record<string, string[]> = {
  en: [
    "I am worthy of love and respect.",
    "I choose to focus on what I can control.",
    "Every day is a new opportunity to grow.",
    "I am stronger than my challenges.",
    "My feelings are valid, and I honor them.",
    "I deserve peace and happiness.",
    "I am enough, exactly as I am.",
    "I trust the journey of my life.",
    "I release what no longer serves me.",
    "I am capable of achieving my goals.",
    "My potential is limitless.",
    "I choose to see the good in every situation.",
    "I am resilient and can overcome anything.",
    "I treat myself with kindness and compassion.",
    "Today, I choose joy.",
    "I am surrounded by love and support.",
    "My voice and opinions matter.",
    "I am proud of how far I've come.",
    "I embrace change as a path to growth.",
    "I am at peace with who I am.",
  ],
  es: [
    "Soy digno de amor y respeto.",
    "Elijo enfocarme en lo que puedo controlar.",
    "Cada día es una nueva oportunidad para crecer.",
    "Soy más fuerte que mis desafíos.",
    "Mis sentimientos son válidos y los honro.",
    "Merezco paz y felicidad.",
    "Soy suficiente, exactamente como soy.",
    "Confío en el camino de mi vida.",
    "Libero lo que ya no me sirve.",
    "Soy capaz de lograr mis metas.",
    "Mi potencial es ilimitado.",
    "Elijo ver lo bueno en cada situación.",
    "Soy resiliente y puedo superar cualquier cosa.",
    "Me trato con amabilidad y compasión.",
    "Hoy elijo la alegría.",
    "Estoy rodeado de amor y apoyo.",
    "Mi voz y opiniones importan.",
    "Estoy orgulloso de lo lejos que he llegado.",
    "Abrazo el cambio como camino al crecimiento.",
    "Estoy en paz con quien soy.",
  ],
  zh: [
    "我值得被爱和尊重。",
    "我选择专注于我能控制的事情。",
    "每一天都是成长的新机会。",
    "我比我的挑战更强大。",
    "我的感受是有效的，我尊重它们。",
    "我值得拥有平静和幸福。",
    "我已经足够好了，就是现在的我。",
    "我相信我生命的旅程。",
    "我释放不再服务于我的东西。",
    "我有能力实现我的目标。",
    "我的潜力是无限的。",
    "我选择看到每种情况中的好处。",
    "我有韧性，可以克服任何事情。",
    "我以善意和同情心对待自己。",
    "今天，我选择快乐。",
    "我被爱和支持包围着。",
    "我的声音和意见很重要。",
    "我为自己走了这么远而骄傲。",
    "我拥抱改变作为成长的道路。",
    "我与自己和平相处。",
  ],
};

const translations: Record<string, Record<string, string>> = {
  en: {
    title: "Daily Affirmation",
    newAffirmation: "New Affirmation",
    copied: "Copied!",
    copy: "Copy",
    favorite: "Save to favorites",
  },
  es: {
    title: "Afirmación Diaria",
    newAffirmation: "Nueva Afirmación",
    copied: "¡Copiado!",
    copy: "Copiar",
    favorite: "Guardar en favoritos",
  },
  zh: {
    title: "每日肯定",
    newAffirmation: "新的肯定",
    copied: "已复制！",
    copy: "复制",
    favorite: "收藏",
  },
};

export function AffirmationGenerator() {
  const { language } = useLanguage();
  const reducedMotion = useReducedMotion();
  const { toast } = useToast();
  const t = translations[language] || translations.en;
  const affirmationList = affirmations[language] || affirmations.en;
  
  const getDailyIndex = () => {
    const today = new Date();
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
    return dayOfYear % affirmationList.length;
  };

  const [currentIndex, setCurrentIndex] = useState(getDailyIndex);
  const [copied, setCopied] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);

  const generateNew = useCallback(() => {
    setIsSpinning(true);
    setTimeout(() => {
      let newIndex;
      do {
        newIndex = Math.floor(Math.random() * affirmationList.length);
      } while (newIndex === currentIndex && affirmationList.length > 1);
      setCurrentIndex(newIndex);
      setIsSpinning(false);
    }, reducedMotion ? 0 : 300);
  }, [currentIndex, affirmationList.length, reducedMotion]);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(affirmationList[currentIndex]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const saveToFavorites = () => {
    toast({
      title: language === "zh" ? "已收藏" : language === "es" ? "Guardado" : "Saved",
      description: affirmationList[currentIndex],
    });
  };

  return (
    <Card className="overflow-visible">
      <CardContent className="pt-6">
        <h3 className="text-lg font-semibold mb-6 text-center" data-testid="text-affirmation-title">
          {t.title}
        </h3>
        
        <div className="min-h-[120px] flex items-center justify-center mb-6">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: reducedMotion ? 0 : 0.3 }}
              className="text-xl text-center font-medium text-foreground px-4"
              data-testid="text-affirmation-content"
            >
              "{affirmationList[currentIndex]}"
            </motion.p>
          </AnimatePresence>
        </div>
        
        <div className="flex justify-center gap-2 flex-wrap">
          <Button
            onClick={generateNew}
            disabled={isSpinning}
            data-testid="button-new-affirmation"
          >
            <motion.div
              animate={{ rotate: isSpinning ? 360 : 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.3 }}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
            </motion.div>
            {t.newAffirmation}
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            onClick={copyToClipboard}
            data-testid="button-copy-affirmation"
          >
            {copied ? (
              <Check className="w-4 h-4 text-green-500" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            onClick={saveToFavorites}
            data-testid="button-favorite-affirmation"
          >
            <Heart className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

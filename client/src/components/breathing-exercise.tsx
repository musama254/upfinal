import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Pause, RotateCcw } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type BreathPhase = "inhale" | "hold" | "exhale" | "rest";

const phaseConfig = {
  inhale: { duration: 4, next: "hold" as BreathPhase },
  hold: { duration: 4, next: "exhale" as BreathPhase },
  exhale: { duration: 4, next: "rest" as BreathPhase },
  rest: { duration: 2, next: "inhale" as BreathPhase },
};

const translations: Record<string, Record<BreathPhase | "title" | "start" | "pause" | "reset" | "cycles", string>> = {
  en: {
    title: "Breathing Exercise",
    inhale: "Breathe In",
    hold: "Hold",
    exhale: "Breathe Out",
    rest: "Rest",
    start: "Start",
    pause: "Pause",
    reset: "Reset",
    cycles: "Cycles completed",
  },
  es: {
    title: "Ejercicio de Respiración",
    inhale: "Inhala",
    hold: "Sostén",
    exhale: "Exhala",
    rest: "Descansa",
    start: "Iniciar",
    pause: "Pausar",
    reset: "Reiniciar",
    cycles: "Ciclos completados",
  },
  zh: {
    title: "呼吸练习",
    inhale: "吸气",
    hold: "屏息",
    exhale: "呼气",
    rest: "休息",
    start: "开始",
    pause: "暂停",
    reset: "重置",
    cycles: "完成周期",
  },
};

export function BreathingExercise() {
  const { language } = useLanguage();
  const reducedMotion = useReducedMotion();
  const t = translations[language] || translations.en;
  
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<BreathPhase>("inhale");
  const [timeLeft, setTimeLeft] = useState(phaseConfig.inhale.duration);
  const [cycles, setCycles] = useState(0);

  const reset = useCallback(() => {
    setIsActive(false);
    setPhase("inhale");
    setTimeLeft(phaseConfig.inhale.duration);
    setCycles(0);
  }, []);

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          const nextPhase = phaseConfig[phase].next;
          setPhase(nextPhase);
          if (nextPhase === "inhale") {
            setCycles((c) => c + 1);
          }
          return phaseConfig[nextPhase].duration;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, phase]);

  const getScale = () => {
    if (reducedMotion) return 1;
    switch (phase) {
      case "inhale": return 1.3;
      case "hold": return 1.3;
      case "exhale": return 1;
      case "rest": return 1;
    }
  };

  return (
    <Card className="overflow-visible">
      <CardContent className="pt-6">
        <h3 className="text-lg font-semibold mb-6 text-center" data-testid="text-breathing-title">
          {t.title}
        </h3>
        
        <div className="flex flex-col items-center gap-6">
          <div className="relative w-40 h-40 flex items-center justify-center">
            <motion.div
              className="absolute inset-0 rounded-full bg-primary/20"
              animate={{ 
                scale: getScale(),
                opacity: isActive ? 1 : 0.5 
              }}
              transition={{ 
                duration: reducedMotion ? 0 : phaseConfig[phase].duration,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute inset-4 rounded-full bg-primary/40"
              animate={{ 
                scale: getScale() * 0.9,
                opacity: isActive ? 1 : 0.5 
              }}
              transition={{ 
                duration: reducedMotion ? 0 : phaseConfig[phase].duration,
                ease: "easeInOut",
                delay: 0.1
              }}
            />
            <div className="z-10 text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={phase}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: reducedMotion ? 0 : 0.2 }}
                >
                  <p className="text-lg font-medium text-primary" data-testid="text-breath-phase">
                    {t[phase]}
                  </p>
                  <p className="text-3xl font-bold text-foreground" data-testid="text-breath-timer">
                    {timeLeft}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant={isActive ? "outline" : "default"}
              size="sm"
              onClick={() => setIsActive(!isActive)}
              data-testid="button-breathing-toggle"
            >
              {isActive ? (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  {t.pause}
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  {t.start}
                </>
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={reset}
              data-testid="button-breathing-reset"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              {t.reset}
            </Button>
          </div>

          {cycles > 0 && (
            <p className="text-sm text-muted-foreground" data-testid="text-breathing-cycles">
              {t.cycles}: {cycles}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

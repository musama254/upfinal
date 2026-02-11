import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, ArrowRight, RefreshCcw, Moon, Sun, Flame, Trophy, Star, X, Zap, Brain, Rocket } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/hooks/use-language";
import { useTheme } from "@/hooks/use-theme";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { LanguageSelector } from "@/components/language-selector";
import confetti from "canvas-confetti";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type Difficulty = "easy" | "medium" | "hard" | null;

const getEasyQuestions = (t: (key: string) => string) => [
  {
    question: t("easyQ1"),
    options: [t("easyQ1o1"), t("easyQ1o2"), t("easyQ1o3"), t("easyQ1o4")],
    correct: 1
  },
  {
    question: t("easyQ2"),
    options: [t("easyQ2o1"), t("easyQ2o2"), t("easyQ2o3"), t("easyQ2o4")],
    correct: 0
  },
  {
    question: t("easyQ3"),
    options: [t("easyQ3o1"), t("easyQ3o2"), t("easyQ3o3"), t("easyQ3o4")],
    correct: 1
  },
  {
    question: t("easyQ4"),
    options: [t("easyQ4o1"), t("easyQ4o2"), t("easyQ4o3"), t("easyQ4o4")],
    correct: 1
  },
  {
    question: t("easyQ5"),
    options: [t("easyQ5o1"), t("easyQ5o2"), t("easyQ5o3"), t("easyQ5o4")],
    correct: 0
  }
];

const getMediumQuestions = (t: (key: string) => string) => [
  {
    question: t("medQ1"),
    options: [t("medQ1o1"), t("medQ1o2"), t("medQ1o3"), t("medQ1o4")],
    correct: 1
  },
  {
    question: t("medQ2"),
    options: [t("medQ2o1"), t("medQ2o2"), t("medQ2o3"), t("medQ2o4")],
    correct: 1
  },
  {
    question: t("medQ3"),
    options: [t("medQ3o1"), t("medQ3o2"), t("medQ3o3"), t("medQ3o4")],
    correct: 1
  },
  {
    question: t("medQ4"),
    options: [t("medQ4o1"), t("medQ4o2"), t("medQ4o3"), t("medQ4o4")],
    correct: 2
  },
  {
    question: t("medQ5"),
    options: [t("medQ5o1"), t("medQ5o2"), t("medQ5o3"), t("medQ5o4")],
    correct: 1
  },
  {
    question: t("medQ6"),
    options: [t("medQ6o1"), t("medQ6o2"), t("medQ6o3"), t("medQ6o4")],
    correct: 1
  },
  {
    question: t("medQ7"),
    options: [t("medQ7o1"), t("medQ7o2"), t("medQ7o3"), t("medQ7o4")],
    correct: 1
  }
];

const getHardQuestions = (t: (key: string) => string) => [
  {
    question: t("hardQ1"),
    options: [t("hardQ1o1"), t("hardQ1o2"), t("hardQ1o3"), t("hardQ1o4")],
    correct: 1
  },
  {
    question: t("hardQ2"),
    options: [t("hardQ2o1"), t("hardQ2o2"), t("hardQ2o3"), t("hardQ2o4")],
    correct: 2
  },
  {
    question: t("hardQ3"),
    options: [t("hardQ3o1"), t("hardQ3o2"), t("hardQ3o3"), t("hardQ3o4")],
    correct: 1
  },
  {
    question: t("hardQ4"),
    options: [t("hardQ4o1"), t("hardQ4o2"), t("hardQ4o3"), t("hardQ4o4")],
    correct: 1
  },
  {
    question: t("hardQ5"),
    options: [t("hardQ5o1"), t("hardQ5o2"), t("hardQ5o3"), t("hardQ5o4")],
    correct: 1
  },
  {
    question: t("hardQ6"),
    options: [t("hardQ6o1"), t("hardQ6o2"), t("hardQ6o3"), t("hardQ6o4")],
    correct: 1
  },
  {
    question: t("hardQ7"),
    options: [t("hardQ7o1"), t("hardQ7o2"), t("hardQ7o3"), t("hardQ7o4")],
    correct: 1
  },
  {
    question: t("hardQ8"),
    options: [t("hardQ8o1"), t("hardQ8o2"), t("hardQ8o3"), t("hardQ8o4")],
    correct: 2
  },
  {
    question: t("hardQ9"),
    options: [t("hardQ9o1"), t("hardQ9o2"), t("hardQ9o3"), t("hardQ9o4")],
    correct: 1
  },
  {
    question: t("hardQ10"),
    options: [t("hardQ10o1"), t("hardQ10o2"), t("hardQ10o3"), t("hardQ10o4")],
    correct: 1
  }
];

const getQuestionsByDifficulty = (difficulty: Difficulty, t: (key: string) => string) => {
  switch (difficulty) {
    case "easy":
      return getEasyQuestions(t);
    case "medium":
      return getMediumQuestions(t);
    case "hard":
      return getHardQuestions(t);
    default:
      return getMediumQuestions(t);
  }
};

const getDifficultyInfo = (difficulty: Difficulty, t: (key: string) => string) => {
  switch (difficulty) {
    case "easy":
      return { label: t("easy"), questions: 5, icon: Zap, color: "text-green-500", bgColor: "bg-green-500/10", desc: t("basicSelfCare") };
    case "medium":
      return { label: t("medium"), questions: 7, icon: Brain, color: "text-amber-500", bgColor: "bg-amber-500/10", desc: t("cbtBurnout") };
    case "hard":
      return { label: t("hard"), questions: 10, icon: Rocket, color: "text-red-500", bgColor: "bg-red-500/10", desc: t("advancedPsych") };
    default:
      return { label: "", questions: 0, icon: Brain, color: "", bgColor: "", desc: "" };
  }
};

const PERSONAL_BEST_KEY = "uplifterra_quiz_personal_best";

function getPersonalBest(): number {
  try {
    if (typeof window === "undefined") return 0;
    const stored = localStorage.getItem(PERSONAL_BEST_KEY);
    if (!stored) return 0;
    const parsed = parseInt(stored, 10);
    return isNaN(parsed) ? 0 : parsed;
  } catch {
    return 0;
  }
}

function setPersonalBest(score: number) {
  try {
    localStorage.setItem(PERSONAL_BEST_KEY, score.toString());
  } catch {
    // localStorage not available
  }
}

function triggerConfetti() {
  const duration = 3000;
  const end = Date.now() + duration;
  
  const colors = ['#f97316', '#fbbf24', '#fb923c', '#fcd34d'];
  
  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: colors
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: colors
    });
    
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  }());
}

function BrainScoreAnimation({ percentage, reducedMotion }: { percentage: number; reducedMotion: boolean }) {
  const [phase, setPhase] = useState<"bar" | "morphing" | "brain">(reducedMotion ? "brain" : "bar");
  const [barWidth, setBarWidth] = useState(reducedMotion ? percentage : 0);
  const [displayPercent, setDisplayPercent] = useState(reducedMotion ? percentage : 0);

  useEffect(() => {
    if (reducedMotion) {
      setPhase("brain");
      setBarWidth(percentage);
      setDisplayPercent(percentage);
      return;
    }

    const barTimer = setTimeout(() => {
      setBarWidth(percentage);
    }, 300);

    let countInterval: ReturnType<typeof setInterval>;
    const countTimer = setTimeout(() => {
      let current = 0;
      const step = Math.max(1, Math.floor(percentage / 40));
      countInterval = setInterval(() => {
        current += step;
        if (current >= percentage) {
          current = percentage;
          clearInterval(countInterval);
        }
        setDisplayPercent(current);
      }, 30);
    }, 300);

    const morphTimer = setTimeout(() => {
      setPhase("morphing");
    }, 1800);

    const brainTimer = setTimeout(() => {
      setPhase("brain");
    }, 2400);

    return () => {
      clearTimeout(barTimer);
      clearTimeout(countTimer);
      clearTimeout(morphTimer);
      clearTimeout(brainTimer);
      if (countInterval) clearInterval(countInterval);
    };
  }, [percentage, reducedMotion]);

  const fillColor = percentage >= 80 ? "hsl(var(--primary))" : percentage >= 50 ? "hsl(45, 93%, 47%)" : "hsl(var(--destructive))";

  return (
    <div className="flex flex-col items-center gap-4 py-6" data-testid="brain-score-animation">
      <AnimatePresence mode="wait">
        {phase === "bar" && (
          <motion.div
            key="bar"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="w-full flex flex-col items-center gap-3"
          >
            <div className="w-full max-w-xs h-6 bg-muted rounded-full overflow-hidden shadow-inner">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${barWidth}%` }}
                transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${fillColor}, ${fillColor}dd)` }}
              />
            </div>
            <span className="text-2xl font-bold" style={{ color: fillColor }}>
              {displayPercent}%
            </span>
          </motion.div>
        )}

        {phase === "morphing" && (
          <motion.div
            key="morphing"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-3"
          >
            <motion.div
              animate={{
                borderRadius: ["12px", "50%", "50%"],
                width: ["280px", "140px", "140px"],
                height: ["24px", "140px", "140px"],
              }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="flex items-center justify-center overflow-hidden"
              style={{ background: `${fillColor}20` }}
            >
              <motion.span
                animate={{ fontSize: ["24px", "36px"] }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="font-bold"
                style={{ color: fillColor }}
              >
                {displayPercent}%
              </motion.span>
            </motion.div>
          </motion.div>
        )}

        {phase === "brain" && (
          <motion.div
            key="brain"
            initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.5, type: "spring", stiffness: 200 }}
            className="flex flex-col items-center gap-2"
          >
            <div className="relative w-36 h-36" data-testid="brain-score-visual">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <defs>
                  <clipPath id="brainClip">
                    <path d="M100 20 C60 20, 25 50, 25 85 C25 105, 35 120, 45 130 C35 140, 30 155, 35 170 C40 185, 55 190, 70 185 C75 190, 85 195, 100 195 C115 195, 125 190, 130 185 C145 190, 160 185, 165 170 C170 155, 165 140, 155 130 C165 120, 175 105, 175 85 C175 50, 140 20, 100 20Z" />
                  </clipPath>
                  <linearGradient id="brainGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor={fillColor} stopOpacity="0.9" />
                    <stop offset="100%" stopColor={fillColor} stopOpacity="0.6" />
                  </linearGradient>
                </defs>
                <path
                  d="M100 20 C60 20, 25 50, 25 85 C25 105, 35 120, 45 130 C35 140, 30 155, 35 170 C40 185, 55 190, 70 185 C75 190, 85 195, 100 195 C115 195, 125 190, 130 185 C145 190, 160 185, 165 170 C170 155, 165 140, 155 130 C165 120, 175 105, 175 85 C175 50, 140 20, 100 20Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-muted-foreground/30"
                />
                <g clipPath="url(#brainClip)">
                  <motion.rect
                    x="0"
                    y="200"
                    width="200"
                    height="200"
                    fill="url(#brainGrad)"
                    initial={reducedMotion ? { y: 200 - (percentage / 100) * 200 } : { y: 200 }}
                    animate={{ y: 200 - (percentage / 100) * 200 }}
                    transition={reducedMotion ? { duration: 0 } : { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
                  />
                </g>
                <path
                  d="M100 40 C100 40, 100 180, 100 180"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-muted-foreground/20"
                />
                <path
                  d="M70 60 C85 70, 85 90, 65 100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-muted-foreground/20"
                />
                <path
                  d="M130 60 C115 70, 115 90, 135 100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-muted-foreground/20"
                />
                <path
                  d="M60 130 C80 120, 80 140, 70 155"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-muted-foreground/20"
                />
                <path
                  d="M140 130 C120 120, 120 140, 130 155"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-muted-foreground/20"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.span
                  className="text-3xl font-bold drop-shadow-sm"
                  style={{ color: fillColor }}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={reducedMotion ? { duration: 0 } : { delay: 1, duration: 0.5 }}
                  data-testid="text-brain-percentage"
                >
                  {percentage}%
                </motion.span>
              </div>
            </div>
            <motion.p
              className="text-sm text-muted-foreground font-medium"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reducedMotion ? { duration: 0 } : { delay: 1.5, duration: 0.4 }}
            >
              Brain Power Score
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Quiz() {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const [difficulty, setDifficulty] = useState<Difficulty>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [personalBest, setPersonalBestState] = useState(0);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [showQuitDialog, setShowQuitDialog] = useState(false);

  const questions = difficulty ? getQuestionsByDifficulty(difficulty, t) : [];

  useEffect(() => {
    setPersonalBestState(getPersonalBest());
  }, []);

  useEffect(() => {
    if (showResult && questions.length > 0) {
      if (score > personalBest) {
        setPersonalBest(score);
        setPersonalBestState(score);
        setIsNewRecord(true);
      }
      if (score === questions.length) {
        triggerConfetti();
      }
    }
  }, [showResult, score, personalBest, questions.length]);

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    if (index === questions[currentStep].correct) {
      setScore(score + 1);
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > maxStreak) {
        setMaxStreak(newStreak);
      }
    } else {
      setStreak(0);
    }
  };

  const nextQuestion = () => {
    if (currentStep + 1 < questions.length) {
      setCurrentStep(currentStep + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
    setStreak(0);
    setMaxStreak(0);
    setIsNewRecord(false);
    setDifficulty(null);
  };

  const quitQuiz = () => {
    setShowQuitDialog(false);
    resetQuiz();
  };

  const selectDifficulty = (level: Difficulty) => {
    setDifficulty(level);
  };

  // Difficulty selection screen
  if (!difficulty) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* Static background elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary/5" />
          <div className="absolute bottom-20 right-10 w-48 h-48 rounded-full bg-primary/5" />
        </div>

        <div className="max-w-lg w-full relative z-10">
          <div className="text-center mb-8">
            <div className="flex justify-end gap-2 mb-6">
              <LanguageSelector />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                data-testid="button-theme-toggle"
              >
                {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </Button>
            </div>
            <span className="text-primary text-sm font-bold uppercase tracking-widest">
              Uplifterra Quiz
            </span>
            <h1 
              className="text-4xl font-bold mt-2 mb-4"
              data-testid="text-difficulty-title"
            >
              {t("chooseChallenge")}
            </h1>
            <p 
              className="text-muted-foreground"
              data-testid="text-difficulty-subtitle"
            >
              {t("selectDifficulty")}
            </p>
          </div>

          <div className="grid gap-4">
            {(["easy", "medium", "hard"] as const).map((level) => {
              const info = getDifficultyInfo(level, t);
              const Icon = info.icon;
              return (
                <button
                  key={level}
                  onClick={() => selectDifficulty(level)}
                  className="w-full p-6 rounded-2xl border-2 border-border hover:border-primary/50 transition-colors flex items-center gap-4 bg-card text-left"
                  data-testid={`button-difficulty-${level}`}
                >
                  <div className={`w-14 h-14 rounded-xl ${info.bgColor} flex items-center justify-center`}>
                    <Icon className={`w-7 h-7 ${info.color}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold">{info.label}</h3>
                    <p className="text-muted-foreground text-sm">{info.questions} {t("questions")}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground" />
                </button>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <Link href="/">
              <Button variant="ghost" className="gap-2" data-testid="link-back-home">
                <ArrowRight className="w-4 h-4 rotate-180" />
                {t("backHome")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4 overflow-hidden">
        <div className="max-w-md w-full relative z-10">
          <Card className="border-none shadow-2xl bg-card overflow-hidden rounded-luxury">
            <CardHeader className="bg-primary text-primary-foreground py-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-1/4 w-32 h-32 rounded-full bg-white/30" />
                <div className="absolute bottom-0 right-1/4 w-24 h-24 rounded-full bg-white/20" />
              </div>
              <CardTitle className="text-3xl relative z-10">{t("quizComplete")}</CardTitle>
            </CardHeader>
            <CardContent className="p-8 text-center">
              {isNewRecord && (
                <div className="mb-4" data-testid="badge-new-record">
                  <span className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                    <Star className="w-4 h-4" />
                    {t("newPersonalBest")}
                    <Star className="w-4 h-4" />
                  </span>
                </div>
              )}

              <BrainScoreAnimation percentage={percentage} reducedMotion={reducedMotion} />

              <div className="text-3xl font-bold text-primary mb-2" data-testid="text-quiz-score">
                {score}/{questions.length}
              </div>
              
              <div className="flex justify-center gap-6 mb-6 flex-wrap">
                <div className="flex items-center gap-2 text-muted-foreground" data-testid="text-personal-best">
                  <Trophy className="w-5 h-5 text-amber-500" />
                  <span className="text-sm">{t("personalBest")}: <span className="font-bold text-foreground">{personalBest}/{questions.length}</span></span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground" data-testid="text-max-streak">
                  <Flame className="w-5 h-5 text-orange-500" />
                  <span className="text-sm">{t("streak")}: <span className="font-bold text-foreground">{maxStreak}</span></span>
                </div>
              </div>

              <p className="text-muted-foreground text-lg mb-8 italic">
                {percentage === 100 ? "Incredible! You truly understand the essence of growth." : 
                 percentage >= 70 ? "Great job! You're well on your journey." : 
                 percentage >= 40 ? "Good effort! Keep learning and growing." :
                 "Every step is a learning opportunity. Keep exploring!"}
              </p>
              <div className="flex flex-col gap-4">
                <Button onClick={resetQuiz} variant="outline" className="w-full rounded-full gap-2" data-testid="button-try-again">
                  <RefreshCcw className="w-4 h-4" /> {t("tryAgain")}
                </Button>
                <Link href="/">
                  <Button className="w-full rounded-full gap-2" data-testid="button-back-home">
                    {t("backHome")} <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentStep];

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Static background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary/5" />
        <div className="absolute bottom-20 right-10 w-48 h-48 rounded-full bg-primary/5" />
      </div>

      <div className="max-w-2xl w-full relative z-10">
        <div className="mb-8 flex justify-between items-end px-2 flex-wrap gap-2">
          <div>
            <span className="text-primary text-sm font-bold uppercase tracking-widest">
              Uplifterra Quiz
            </span>
            <h2 className="text-3xl font-bold mt-1">
              {t("question")} {currentStep + 1}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            {streak > 0 && (
              <div
                className="flex items-center gap-1.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white px-3 py-1.5 rounded-full"
                data-testid="streak-counter"
              >
                <Flame className="w-4 h-4" />
                <span className="text-sm font-bold">{streak}</span>
              </div>
            )}
            <LanguageSelector />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              data-testid="button-theme-toggle"
            >
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowQuitDialog(true)}
              data-testid="button-quit-quiz"
            >
              <X className="h-5 w-5" />
            </Button>
            <div className="text-muted-foreground font-medium">
              {currentStep + 1} {t("of")} {questions.length}
            </div>
          </div>
        </div>

        {/* Quit confirmation dialog */}
        <AlertDialog open={showQuitDialog} onOpenChange={setShowQuitDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>{t("quitQuiz")}?</AlertDialogTitle>
              <AlertDialogDescription>
                {t("quitConfirm")}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel data-testid="button-cancel-quit">{t("stay")}</AlertDialogCancel>
              <AlertDialogAction 
                onClick={quitQuiz}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                data-testid="button-confirm-quit"
              >
                {t("quit")}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <div className="w-full bg-muted h-3 rounded-full overflow-hidden mb-12 shadow-inner">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
            transition={{ duration: 0.3 }}
            className="h-full bg-gradient-to-r from-primary to-primary/80"
          />
        </div>

        <Card className="border-none shadow-xl bg-card rounded-card-luxury p-8">
          <h3 className="text-2xl font-semibold mb-8 leading-tight">
            {currentQuestion.question}
          </h3>
          <div className="grid gap-4">
            {currentQuestion.options.map((option: string, idx: number) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQuestion.correct;
              const showSuccess = isAnswered && isCorrect;
              const showError = isAnswered && isSelected && !isCorrect;

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionClick(idx)}
                  disabled={isAnswered}
                  data-testid={`button-answer-${currentStep}-${idx}`}
                  className={`
                    w-full text-left p-6 rounded-2xl border-2 transition-colors flex items-center justify-between group
                    ${isSelected ? 'border-primary' : 'border-border hover:border-primary/50'}
                    ${showSuccess ? 'bg-green-500/10 border-green-500 text-green-700 dark:text-green-400' : ''}
                    ${showError ? 'bg-destructive/10 border-destructive text-destructive' : ''}
                  `}
                >
                  <span className="text-lg font-medium">{option}</span>
                  {showSuccess && <CheckCircle2 className="w-6 h-6 text-green-500" />}
                  {showError && <XCircle className="w-6 h-6 text-destructive" />}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="mt-10">
              <Button 
                onClick={nextQuestion} 
                className="w-full h-14 rounded-full text-lg font-semibold gap-2 shadow-lg"
                data-testid="button-next-question"
              >
                {currentStep + 1 === questions.length ? t("finishQuiz") : t("nextQuestion")}
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

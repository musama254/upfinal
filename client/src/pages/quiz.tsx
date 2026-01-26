import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, ArrowRight, RefreshCcw, Moon, Sun, Sparkles, Flame, Trophy, Star, X, Zap, Brain, Rocket } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/hooks/use-language";
import { useTheme } from "@/hooks/use-theme";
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" }
  }
};

const pulseVariants = {
  pulse: {
    scale: [1, 1.05, 1],
    transition: { duration: 2, repeat: Infinity }
  }
};

const floatVariants = {
  float: {
    y: [-5, 5, -5],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
  }
};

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

export default function Quiz() {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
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
        {/* Animated background elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary/5"
            animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-48 h-48 rounded-full bg-primary/5"
            animate={{ scale: [1, 1.3, 1], y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="max-w-lg w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="flex justify-end gap-2 mb-6">
              <LanguageSelector />
              <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.3 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                  data-testid="button-theme-toggle"
                >
                  {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                </Button>
              </motion.div>
            </div>
            <motion.span 
              className="text-primary text-sm font-bold uppercase tracking-widest"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Uplifterra Quiz
            </motion.span>
            <motion.h1 
              className="text-4xl font-bold mt-2 mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              data-testid="text-difficulty-title"
            >
              {t("chooseChallenge")}
            </motion.h1>
            <motion.p 
              className="text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              data-testid="text-difficulty-subtitle"
            >
              {t("selectDifficulty")}
            </motion.p>
          </motion.div>

          <motion.div 
            className="grid gap-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {(["easy", "medium", "hard"] as const).map((level) => {
              const info = getDifficultyInfo(level, t);
              const Icon = info.icon;
              return (
                <motion.div key={level} variants={itemVariants}>
                  <motion.button
                    onClick={() => selectDifficulty(level)}
                    whileHover={{ scale: 1.02, x: 8 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full p-6 rounded-2xl border-2 border-border hover:border-primary/50 transition-colors flex items-center gap-4 bg-card text-left`}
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
                  </motion.button>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div 
            className="mt-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <Link href="/">
              <Button variant="ghost" className="gap-2" data-testid="link-back-home">
                <ArrowRight className="w-4 h-4 rotate-180" />
                {t("backHome")}
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4 overflow-hidden">
        {/* Floating celebration particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              initial={{ opacity: 0, y: 100 }}
              animate={{ 
                opacity: [0, 1, 0],
                y: -200,
                x: Math.sin(i) * 100
              }}
              transition={{ 
                duration: 3,
                delay: i * 0.3,
                repeat: Infinity,
                repeatDelay: 2
              }}
              style={{ left: `${15 + i * 15}%`, top: '80%' }}
            >
              <Sparkles className="w-6 h-6 text-primary" />
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-md w-full relative z-10"
        >
          <Card className="border-none shadow-2xl bg-card overflow-hidden rounded-luxury">
            <CardHeader className="bg-primary text-primary-foreground py-12 text-center relative overflow-hidden">
              {/* Animated background circles */}
              <motion.div 
                className="absolute inset-0 opacity-20"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute top-0 left-1/4 w-32 h-32 rounded-full bg-white/30" />
                <div className="absolute bottom-0 right-1/4 w-24 h-24 rounded-full bg-white/20" />
              </motion.div>
              
              <motion.div 
                className="mx-auto w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4 relative z-10"
                variants={pulseVariants}
                animate="pulse"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.3, duration: 0.5, type: "spring" }}
                >
                  <CheckCircle2 className="w-12 h-12" />
                </motion.div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <CardTitle className="text-3xl relative z-10">{t("quizComplete")}</CardTitle>
              </motion.div>
            </CardHeader>
            <CardContent className="p-8 text-center">
              {isNewRecord && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3, type: "spring" }}
                  className="mb-4"
                  data-testid="badge-new-record"
                >
                  <span className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                    <Star className="w-4 h-4" />
                    {t("newPersonalBest")}
                    <Star className="w-4 h-4" />
                  </span>
                </motion.div>
              )}
              <motion.div 
                className="text-6xl font-bold text-primary mb-4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              >
                {score}/{questions.length}
              </motion.div>
              
              <motion.div 
                className="flex justify-center gap-6 mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <div className="flex items-center gap-2 text-muted-foreground" data-testid="text-personal-best">
                  <Trophy className="w-5 h-5 text-amber-500" />
                  <span className="text-sm">{t("personalBest")}: <span className="font-bold text-foreground">{personalBest}/{questions.length}</span></span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground" data-testid="text-max-streak">
                  <Flame className="w-5 h-5 text-orange-500" />
                  <span className="text-sm">{t("streak")}: <span className="font-bold text-foreground">{maxStreak}</span></span>
                </div>
              </motion.div>

              <motion.p 
                className="text-muted-foreground text-lg mb-8 italic"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                {score === questions.length ? "Incredible! You truly understand the essence of growth." : 
                 score >= 7 ? "Great job! You're well on your journey." : 
                 score >= 4 ? "Good effort! Keep learning and growing." :
                 "Every step is a learning opportunity. Keep exploring!"}
              </motion.p>
              <motion.div 
                className="flex flex-col gap-4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={itemVariants}>
                  <Button onClick={resetQuiz} variant="outline" className="w-full h-12 rounded-full gap-2">
                    <RefreshCcw className="w-4 h-4" /> {t("tryAgain")}
                  </Button>
                </motion.div>
                <motion.div variants={itemVariants}>
                  <Link href="/">
                    <Button className="w-full h-12 rounded-full gap-2">
                      {t("backHome")} <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </motion.div>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  const currentQuestion = questions[currentStep];

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary/5"
          animate={{ 
            scale: [1, 1.2, 1],
            x: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-48 h-48 rounded-full bg-primary/5"
          animate={{ 
            scale: [1, 1.3, 1],
            y: [0, -20, 0],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="max-w-2xl w-full relative z-10">
        <motion.div 
          className="mb-8 flex justify-between items-end px-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <motion.span 
              className="text-primary text-sm font-bold uppercase tracking-widest"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Uplifterra Quiz
            </motion.span>
            <motion.h2 
              className="text-3xl font-bold mt-1"
              key={`question-${currentStep}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {t("question")} {currentStep + 1}
            </motion.h2>
          </div>
          <div className="flex items-center gap-4">
            <AnimatePresence mode="wait">
              {streak > 0 && (
                <motion.div
                  key={`streak-${streak}`}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="flex items-center gap-1.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white px-3 py-1.5 rounded-full"
                  data-testid="streak-counter"
                >
                  <motion.div
                    animate={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
                  >
                    <Flame className="w-4 h-4" />
                  </motion.div>
                  <span className="text-sm font-bold">{streak}</span>
                </motion.div>
              )}
            </AnimatePresence>
            <LanguageSelector />
            <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.3 }}>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                data-testid="button-theme-toggle"
              >
                {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </Button>
            </motion.div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowQuitDialog(true)}
              data-testid="button-quit-quiz"
            >
              <X className="h-5 w-5" />
            </Button>
            <motion.div 
              className="text-muted-foreground font-medium"
              key={`step-${currentStep}`}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              {currentStep + 1} {t("of")} {questions.length}
            </motion.div>
          </div>
        </motion.div>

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
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-primary to-primary/80 relative"
          >
            <motion.div
              className="absolute inset-0 bg-white/20"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ x: 50, opacity: 0, scale: 0.95 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: -50, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <Card className="border-none shadow-xl bg-card rounded-card-luxury p-8">
              <motion.h3 
                className="text-2xl font-semibold mb-8 leading-tight"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                {currentQuestion.question}
              </motion.h3>
              <motion.div 
                className="grid gap-4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {currentQuestion.options.map((option: string, idx: number) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentQuestion.correct;
                  const showSuccess = isAnswered && isCorrect;
                  const showError = isAnswered && isSelected && !isCorrect;

                  return (
                    <motion.button
                      key={idx}
                      variants={itemVariants}
                      onClick={() => handleOptionClick(idx)}
                      disabled={isAnswered}
                      whileHover={!isAnswered ? { scale: 1.02, x: 8 } : {}}
                      whileTap={!isAnswered ? { scale: 0.98 } : {}}
                      data-testid={`button-answer-${currentStep}-${idx}`}
                      className={`
                        w-full text-left p-6 rounded-2xl border-2 transition-colors flex items-center justify-between group
                        ${isSelected ? 'border-primary' : 'border-border hover:border-primary/50'}
                        ${showSuccess ? 'bg-green-500/10 border-green-500 text-green-700 dark:text-green-400' : ''}
                        ${showError ? 'bg-destructive/10 border-destructive text-destructive' : ''}
                      `}
                    >
                      <span className="text-lg font-medium">{option}</span>
                      {showSuccess && (
                        <motion.div
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <CheckCircle2 className="w-6 h-6 text-green-500" />
                        </motion.div>
                      )}
                      {showError && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <XCircle className="w-6 h-6 text-destructive" />
                        </motion.div>
                      )}
                    </motion.button>
                  );
                })}
              </motion.div>

              {isAnswered && (
                <motion.div 
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="mt-10"
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      onClick={nextQuestion} 
                      className="w-full h-14 rounded-full text-lg font-semibold gap-2 shadow-lg hover:shadow-xl transition-all"
                      data-testid="button-next-question"
                    >
                      {currentStep + 1 === questions.length ? t("finishQuiz") : t("nextQuestion")}
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        <ArrowRight className="w-5 h-5" />
                      </motion.span>
                    </Button>
                  </motion.div>
                </motion.div>
              )}
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

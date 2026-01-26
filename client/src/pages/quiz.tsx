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

const EASY_QUESTIONS = [
  {
    question: "What is self-care?",
    options: ["Ignoring your needs", "Taking care of your physical and mental health", "Only exercising", "Working overtime"],
    correct: 1
  },
  {
    question: "Which activity can help reduce stress?",
    options: ["Deep breathing", "Skipping meals", "Staying up all night", "Avoiding friends"],
    correct: 0
  },
  {
    question: "How many hours of sleep do adults typically need?",
    options: ["3-4 hours", "7-9 hours", "12-14 hours", "4-5 hours"],
    correct: 1
  },
  {
    question: "What is a healthy way to express emotions?",
    options: ["Bottling them up", "Talking to someone you trust", "Ignoring them", "Getting angry at others"],
    correct: 1
  },
  {
    question: "Which can improve your mood?",
    options: ["Physical exercise", "Isolation", "Skipping breakfast", "Watching TV all day"],
    correct: 0
  }
];

const MEDIUM_QUESTIONS = [
  {
    question: "What is mindfulness?",
    options: ["Worrying about the future", "Being fully present in the moment", "Thinking about the past", "Multitasking"],
    correct: 1
  },
  {
    question: "Which is a sign of burnout?",
    options: ["Feeling energized", "Emotional exhaustion and cynicism", "Increased productivity", "Better sleep"],
    correct: 1
  },
  {
    question: "What is cognitive behavioral therapy (CBT) based on?",
    options: ["Dreams", "Connection between thoughts, feelings, and behaviors", "Physical exercise only", "Medication only"],
    correct: 1
  },
  {
    question: "Which hormone is associated with stress?",
    options: ["Dopamine", "Serotonin", "Cortisol", "Melatonin"],
    correct: 2
  },
  {
    question: "What is emotional intelligence?",
    options: ["IQ score", "Ability to recognize and manage emotions", "Being always happy", "Avoiding conflict"],
    correct: 1
  },
  {
    question: "Which practice can help build resilience?",
    options: ["Avoiding all challenges", "Practicing gratitude", "Perfectionism", "Isolation"],
    correct: 1
  },
  {
    question: "What is the 'fight or flight' response?",
    options: ["A relaxation technique", "Body's stress response to danger", "A type of therapy", "A sleep disorder"],
    correct: 1
  }
];

const HARD_QUESTIONS = [
  {
    question: "What is neuroplasticity?",
    options: ["Brain's inability to change", "Brain's ability to reorganize and form new connections", "A mental disorder", "A type of medication"],
    correct: 1
  },
  {
    question: "Which neurotransmitter is often called the 'feel-good' chemical?",
    options: ["Cortisol", "Adrenaline", "Dopamine", "Glutamate"],
    correct: 2
  },
  {
    question: "What is the difference between anxiety and anxiety disorder?",
    options: ["There is no difference", "Disorder involves persistent, excessive worry affecting daily life", "Anxiety is always a disorder", "Disorder is less severe"],
    correct: 1
  },
  {
    question: "What is dialectical behavior therapy (DBT) primarily used for?",
    options: ["Sleep disorders only", "Borderline personality disorder and emotion regulation", "Physical injuries", "Memory improvement"],
    correct: 1
  },
  {
    question: "Which brain region is primarily associated with emotional processing?",
    options: ["Cerebellum", "Amygdala", "Brain stem", "Motor cortex"],
    correct: 1
  },
  {
    question: "What is 'maladaptive coping'?",
    options: ["Healthy stress management", "Coping strategies that provide short-term relief but long-term harm", "Exercise routine", "Professional therapy"],
    correct: 1
  },
  {
    question: "What is the window of tolerance in trauma therapy?",
    options: ["Time limit for sessions", "Optimal zone of arousal where emotions can be managed", "A medication dosage", "Amount of sleep needed"],
    correct: 1
  },
  {
    question: "Which attachment style is associated with inconsistent caregiving?",
    options: ["Secure", "Avoidant", "Anxious-ambivalent", "None of these"],
    correct: 2
  },
  {
    question: "What is 'rumination' in psychology?",
    options: ["Positive thinking", "Repetitively focusing on distressing thoughts", "A relaxation technique", "Problem-solving"],
    correct: 1
  },
  {
    question: "What is the biopsychosocial model of mental health?",
    options: ["Only biological factors matter", "Mental health is influenced by biological, psychological, and social factors", "Only social factors matter", "Only psychological factors matter"],
    correct: 1
  }
];

const getQuestionsByDifficulty = (difficulty: Difficulty) => {
  switch (difficulty) {
    case "easy":
      return EASY_QUESTIONS;
    case "medium":
      return MEDIUM_QUESTIONS;
    case "hard":
      return HARD_QUESTIONS;
    default:
      return MEDIUM_QUESTIONS;
  }
};

const getDifficultyInfo = (difficulty: Difficulty) => {
  switch (difficulty) {
    case "easy":
      return { label: "Easy", questions: 5, icon: Zap, color: "text-green-500", bgColor: "bg-green-500/10" };
    case "medium":
      return { label: "Medium", questions: 7, icon: Brain, color: "text-amber-500", bgColor: "bg-amber-500/10" };
    case "hard":
      return { label: "Hard", questions: 10, icon: Rocket, color: "text-red-500", bgColor: "bg-red-500/10" };
    default:
      return { label: "", questions: 0, icon: Brain, color: "", bgColor: "" };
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

  const questions = difficulty ? getQuestionsByDifficulty(difficulty) : [];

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
              Choose Your Challenge
            </motion.h1>
            <motion.p 
              className="text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              data-testid="text-difficulty-subtitle"
            >
              Select a difficulty level to test your mental wellness knowledge
            </motion.p>
          </motion.div>

          <motion.div 
            className="grid gap-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {(["easy", "medium", "hard"] as const).map((level) => {
              const info = getDifficultyInfo(level);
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
                      <p className="text-muted-foreground text-sm">{info.questions} questions</p>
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
                Back to Home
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
                    NEW PERSONAL BEST!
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
                  <span className="text-sm">Best: <span className="font-bold text-foreground">{personalBest}/{questions.length}</span></span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground" data-testid="text-max-streak">
                  <Flame className="w-5 h-5 text-orange-500" />
                  <span className="text-sm">Max Streak: <span className="font-bold text-foreground">{maxStreak}</span></span>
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
              <AlertDialogTitle>Quit Quiz?</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to quit? Your progress will be lost and you'll return to the difficulty selection.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel data-testid="button-cancel-quit">Continue Quiz</AlertDialogCancel>
              <AlertDialogAction 
                onClick={quitQuiz}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                data-testid="button-confirm-quit"
              >
                Quit Quiz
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

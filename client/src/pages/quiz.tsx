import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, ArrowRight, RefreshCcw, Moon, Sun } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/hooks/use-language";
import { useTheme } from "@/hooks/use-theme";
import { LanguageSelector } from "@/components/language-selector";

const QUIZ_QUESTIONS = (t: any) => [
  {
    question: t("q1"),
    options: [t("q1o1"), t("q1o2"), t("q1o3"), t("q1o4")],
    correct: 1
  },
  {
    question: t("q2"),
    options: [t("q2o1"), t("q2o2"), t("q2o3"), t("q2o4")],
    correct: 1
  },
  {
    question: t("q3"),
    options: [t("q3o1"), t("q3o2"), t("q3o3"), t("q3o4")],
    correct: 1
  },
  {
    question: t("q4"),
    options: [t("q4o1"), t("q4o2"), t("q4o3"), t("q4o4")],
    correct: 2
  },
  {
    question: t("q5"),
    options: [t("q5o1"), t("q5o2"), t("q5o3"), t("q5o4")],
    correct: 1
  },
  {
    question: t("q6"),
    options: [t("q6o1"), t("q6o2"), t("q6o3"), t("q6o4")],
    correct: 1
  },
  {
    question: t("q7"),
    options: [t("q7o1"), t("q7o2")],
    correct: 0
  },
  {
    question: t("q8"),
    options: [t("q8o1"), t("q8o2"), t("q8o3"), t("q8o4")],
    correct: 1
  },
  {
    question: t("q9"),
    options: [t("q9o1"), t("q9o2"), t("q9o3"), t("q9o4")],
    correct: 1
  },
  {
    question: t("q10"),
    options: [t("q10o1"), t("q10o2"), t("q10o3"), t("q10o4")],
    correct: 1
  }
];

export default function Quiz() {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
  const questions = QUIZ_QUESTIONS(t);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    if (index === questions[currentStep].correct) {
      setScore(score + 1);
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
  };

  if (showResult) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full"
        >
          <Card className="border-none shadow-2xl bg-card overflow-hidden rounded-luxury">
            <CardHeader className="bg-primary text-primary-foreground py-12 text-center">
              <div className="mx-auto w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <CardTitle className="text-3xl">{t("quizComplete")}</CardTitle>
            </CardHeader>
            <CardContent className="p-8 text-center">
              <div className="text-6xl font-bold text-primary mb-4">{score}/{questions.length}</div>
              <p className="text-muted-foreground text-lg mb-8 italic">
                {score === questions.length ? "Incredible! You truly understand the essence of growth." : 
                 score >= 3 ? "Great job! You're well on your journey." : 
                 "Every step is a learning opportunity. Keep exploring!"}
              </p>
              <div className="flex flex-col gap-4">
                <Button onClick={resetQuiz} variant="outline" className="h-12 rounded-full gap-2">
                  <RefreshCcw className="w-4 h-4" /> {t("tryAgain")}
                </Button>
                <Link href="/">
                  <Button className="w-full h-12 rounded-full gap-2">
                    {t("backHome")} <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  const currentQuestion = questions[currentStep];

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="mb-8 flex justify-between items-end px-2">
          <div>
            <span className="text-primary text-sm font-bold uppercase tracking-widest">Uplifterra Quiz</span>
            <h2 className="text-3xl font-bold mt-1">{t("question")} {currentStep + 1}</h2>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSelector />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              data-testid="button-theme-toggle"
            >
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>
            <div className="text-muted-foreground font-medium">
              {currentStep + 1} {t("of")} {questions.length}
            </div>
          </div>
        </div>

        <div className="w-full bg-muted h-2 rounded-full overflow-hidden mb-12">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
            className="h-full bg-primary"
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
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
                      className={`
                        w-full text-left p-6 rounded-2xl border-2 transition-all flex items-center justify-between group
                        ${isSelected ? 'border-primary' : 'border-border hover:border-primary/50'}
                        ${showSuccess ? 'bg-green-500/10 border-green-500 text-green-700 dark:text-green-400' : ''}
                        ${showError ? 'bg-destructive/10 border-destructive text-destructive' : ''}
                        ${!isAnswered ? 'hover:translate-x-1' : ''}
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
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-10"
                >
                  <Button 
                    onClick={nextQuestion} 
                    className="w-full h-14 rounded-full text-lg font-semibold gap-2 shadow-lg hover:shadow-xl transition-all"
                  >
                    {currentStep + 1 === questions.length ? t("finishQuiz") : t("nextQuestion")}
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </motion.div>
              )}
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

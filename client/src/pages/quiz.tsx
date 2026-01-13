import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, ArrowRight, RefreshCcw } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/hooks/use-language";

const QUIZ_QUESTIONS = [
  {
    question: "What is a common myth about mental health?",
    options: ["Mental health is just as important as physical health", "People with mental health issues can't work", "Therapy can be helpful for anyone", "Mental health conditions are common"],
    correct: 1
  },
  {
    question: "Which of these is a healthy way to cope with stress?",
    options: ["Ignoring the problem", "Regular physical activity and mindfulness", "Staying up late every night", "Withdrawing from friends"],
    correct: 1
  },
  {
    question: "What does 'stigma' mean in the context of mental health?",
    options: ["A type of medication", "A mark of disgrace or negative stereotype", "A diagnostic tool", "A feeling of intense joy"],
    correct: 1
  },
  {
    question: "Which professional can prescribe medication for mental health?",
    options: ["Life Coach", "Social Worker", "Psychiatrist", "Counselor"],
    correct: 2
  },
  {
    question: "What is the importance of 'Self-Care'?",
    options: ["It is selfish and unnecessary", "It helps maintain overall well-being and resilience", "It's only for people with diagnosed conditions", "It means ignoring other people's needs"],
    correct: 1
  },
  {
    question: "What is an effective way to support a friend struggling with their mental health?",
    options: ["Telling them to just 'snap out of it'", "Listening without judgment and encouraging professional help", "Avoiding them until they feel better", "Comparing their struggle to your own"],
    correct: 1
  },
  {
    question: "True or False: Most people with mental health problems can recover completely.",
    options: ["True", "False"],
    correct: 0
  },
  {
    question: "When things get difficult, why is 'perseverance' key?",
    options: ["It guarantees instant success", "It helps you learn from failure and keep moving forward", "It means you never have to ask for help", "It's a way to show off to others"],
    correct: 1
  },
  {
    question: "What should you do when you feel like giving up on a long-term goal?",
    options: ["Quit immediately", "Remind yourself of your 'why' and take a small break", "Change your goal every time it gets hard", "Blame others for the difficulty"],
    correct: 1
  },
  {
    question: "Which mindset best supports 'never giving up'?",
    options: ["Fixed Mindset (I'm born this way)", "Growth Mindset (I can learn and improve)", "Passive Mindset (Whatever happens, happens)", "Defensive Mindset (It's not my fault)"],
    correct: 1
  }
];

export default function Quiz() {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    if (index === QUIZ_QUESTIONS[currentStep].correct) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentStep + 1 < QUIZ_QUESTIONS.length) {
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
              <div className="text-6xl font-bold text-primary mb-4">{score}/{QUIZ_QUESTIONS.length}</div>
              <p className="text-muted-foreground text-lg mb-8 italic">
                {score === QUIZ_QUESTIONS.length ? "Incredible! You truly understand the essence of growth." : 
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

  const currentQuestion = QUIZ_QUESTIONS[currentStep];

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="mb-8 flex justify-between items-end px-2">
          <div>
            <span className="text-primary text-sm font-bold uppercase tracking-widest">Uplifterra Quiz</span>
            <h2 className="text-3xl font-bold mt-1">{t("question")} {currentStep + 1}</h2>
          </div>
          <div className="text-muted-foreground font-medium">
            {currentStep + 1} {t("of")} {QUIZ_QUESTIONS.length}
          </div>
        </div>

        <div className="w-full bg-muted h-2 rounded-full overflow-hidden mb-12">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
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
                {currentQuestion.options.map((option, idx) => {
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
                    {currentStep + 1 === QUIZ_QUESTIONS.length ? t("finishQuiz") : t("nextQuestion")}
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

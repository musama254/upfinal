import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { 
  ArrowLeft, Sparkles, CheckCircle2, Loader2, Moon, Sun, 
  Droplets, Footprints, Heart, Brain, Users, BedDouble,
  BookOpen, Wind, Zap, Target, PenLine, ChevronRight
} from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useLanguage } from "@/hooks/use-language";
import { useTheme } from "@/hooks/use-theme";
import { LanguageSelector } from "@/components/language-selector";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useAuth } from "@/hooks/use-auth";
import { useQuery, useMutation } from "@tanstack/react-query";

const WELLNESS_GOALS = [
  { key: "drinkWater", icon: Droplets, translationKey: "goalDrinkWater" },
  { key: "takeWalk", icon: Footprints, translationKey: "goalTakeWalk" },
  { key: "practiceGratitude", icon: Heart, translationKey: "goalPracticeGratitude" },
  { key: "meditate", icon: Brain, translationKey: "goalMeditate" },
  { key: "connect", icon: Users, translationKey: "goalConnect" },
  { key: "sleepWell", icon: BedDouble, translationKey: "goalSleepWell" },
];

const JOURNAL_PROMPTS = [
  "journalPrompt1",
  "journalPrompt2",
  "journalPrompt3",
  "journalPrompt4",
  "journalPrompt5",
];

function WellnessScoreRing({ score, size = 120 }: { score: number; size?: number }) {
  const prefersReducedMotion = useReducedMotion();
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getColor = (s: number) => {
    if (s >= 70) return "hsl(var(--chart-2))";
    if (s >= 40) return "hsl(var(--primary))";
    return "hsl(var(--destructive))";
  };

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="10"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={getColor(score)}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={prefersReducedMotion ? { strokeDashoffset } : { strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: prefersReducedMotion ? 0 : 1.2, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-2xl font-bold" data-testid="text-wellness-score">{score}</span>
        <span className="text-xs text-muted-foreground">/100</span>
      </div>
    </div>
  );
}

function DailyChecklist({ completedGoals, onToggle }: { completedGoals: string[]; onToggle: (key: string, completed: boolean) => void }) {
  const { t } = useLanguage();
  const completed = completedGoals.length;
  const total = WELLNESS_GOALS.length;

  return (
    <Card className="overflow-visible">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h3 className="font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            {t("dailyChecklist")}
          </h3>
          <span className="text-sm text-muted-foreground">
            {completed}/{total} {t("completedToday")}
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2 mt-2">
          <motion.div
            className="bg-primary h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(completed / total) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </CardHeader>
      <CardContent className="space-y-1 pt-0">
        {WELLNESS_GOALS.map((goal) => {
          const Icon = goal.icon;
          const isCompleted = completedGoals.includes(goal.key);
          return (
            <button
              key={goal.key}
              onClick={() => onToggle(goal.key, !isCompleted)}
              className={`w-full flex items-center gap-3 p-3 rounded-md transition-colors hover-elevate ${
                isCompleted ? "bg-primary/10" : ""
              }`}
              data-testid={`goal-${goal.key}`}
            >
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                isCompleted ? "bg-primary border-primary" : "border-muted-foreground/40"
              }`}>
                {isCompleted && <CheckCircle2 className="w-3 h-3 text-primary-foreground" />}
              </div>
              <Icon className={`w-4 h-4 ${isCompleted ? "text-primary" : "text-muted-foreground"}`} />
              <span className={`text-sm flex-1 text-left ${isCompleted ? "line-through text-muted-foreground" : ""}`}>
                {t(goal.translationKey)}
              </span>
            </button>
          );
        })}
      </CardContent>
    </Card>
  );
}

function GuidedJournal() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);
  const [content, setContent] = useState("");

  const saveMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/journal", { prompt: selectedPrompt, content });
    },
    onSuccess: () => {
      toast({ title: t("entrySaved") });
      setContent("");
      setSelectedPrompt(null);
      queryClient.invalidateQueries({ queryKey: ["/api/journal"] });
      queryClient.invalidateQueries({ queryKey: ["/api/wellness-score"] });
    },
  });

  return (
    <Card className="overflow-visible">
      <CardHeader className="pb-3">
        <h3 className="font-semibold flex items-center gap-2">
          <PenLine className="w-5 h-5 text-primary" />
          {t("guidedJournal")}
        </h3>
      </CardHeader>
      <CardContent className="space-y-3 pt-0">
        {!selectedPrompt ? (
          <div className="space-y-1">
            {JOURNAL_PROMPTS.map((promptKey) => (
              <button
                key={promptKey}
                onClick={() => setSelectedPrompt(t(promptKey))}
                className="w-full text-left flex items-center gap-2 p-3 rounded-md hover-elevate text-sm"
                data-testid={`journal-prompt-${promptKey}`}
              >
                <ChevronRight className="w-4 h-4 text-primary shrink-0" />
                <span>{t(promptKey)}</span>
              </button>
            ))}
          </div>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div className="bg-primary/5 rounded-md p-3 border border-primary/10">
                <p className="text-sm font-medium">{selectedPrompt}</p>
              </div>
              <Textarea
                placeholder={t("writeHere")}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[100px] resize-none"
                data-testid="input-journal"
              />
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => { setSelectedPrompt(null); setContent(""); }}
                  data-testid="button-journal-back"
                >
                  {t("backHome")}
                </Button>
                <Button
                  onClick={() => saveMutation.mutate()}
                  disabled={!content.trim() || saveMutation.isPending}
                  data-testid="button-save-journal"
                >
                  {saveMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                  {t("saveEntry")}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </CardContent>
    </Card>
  );
}

function QuickAccessCards() {
  const { t } = useLanguage();
  const links = [
    { href: "/dashboard", icon: Wind, label: t("breathingExercise"), color: "text-blue-500 dark:text-blue-400" },
    { href: "/dashboard", icon: Heart, label: t("moodTracking"), color: "text-pink-500 dark:text-pink-400" },
    { href: "/quiz", icon: Zap, label: t("takeQuiz"), color: "text-amber-500 dark:text-amber-400" },
    { href: "/tips", icon: BookOpen, label: t("viewGuides"), color: "text-emerald-500 dark:text-emerald-400" },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <Link key={link.label} href={link.href} data-testid={`link-quick-${link.href.replace("/", "")}`}>
            <Card className="hover-elevate cursor-pointer overflow-visible">
              <CardContent className="flex flex-col items-center justify-center p-4 gap-2">
                <div className="icon-container w-10 h-10">
                  <Icon className={`w-5 h-5 ${link.color}`} />
                </div>
                <span className="text-xs font-medium text-center">{link.label}</span>
              </CardContent>
            </Card>
          </Link>
          
        );
      })}
    </div>
  );
}

export default function Progress() {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
  const { isAuthenticated } = useAuth();
  const [showInput, setShowInput] = useState(false);
  const [improvement, setImprovement] = useState("");
  const [messageIndex, setMessageIndex] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  const { data: wellnessScore } = useQuery<any>({
    queryKey: ["/api/wellness-score"],
    enabled: isAuthenticated,
  });

  const { data: goalsData } = useQuery<any[]>({
    queryKey: ["/api/wellness-goals"],
    enabled: isAuthenticated,
  });

  const completedGoals = (goalsData || []).map((g: any) => g.goalKey || g.goal_key);

  const goalMutation = useMutation({
    mutationFn: async ({ goalKey, completed }: { goalKey: string; completed: boolean }) => {
      await apiRequest("POST", "/api/wellness-goals", { goalKey, completed });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wellness-goals"] });
      queryClient.invalidateQueries({ queryKey: ["/api/wellness-score"] });
      queryClient.invalidateQueries({ queryKey: ["/api/streak"] });
    },
  });

  const handlePress = () => {
    setShowInput(true);
    const nextIndex = (messageIndex + 1) % 7;
    setMessageIndex(nextIndex);
    toast({
      title: t("unstoppable"),
      description: t(`motivation${nextIndex + 1}`),
      duration: 5000,
      className: "bg-primary text-primary-foreground border-none font-black text-lg p-6 shadow-2xl animate-in zoom-in-95 duration-300",
    });
  };

  const handleSaveReflection = async () => {
    if (!improvement.trim()) return;
    setIsAnalyzing(true);
    try {
      const res = await apiRequest("POST", "/api/analyze-progress", { improvement });
      const data = await res.json();
      toast({ 
        title: t("reflectionSuccess"),
        description: data.message,
        duration: 5000,
      });
      setShowInput(false);
      setImprovement("");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: t("errorAnalyze")
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 overflow-x-hidden">
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <Button variant="ghost" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                {t("backHome")}
              </Button>
            </Link>
            <h1 className="text-2xl font-bold tracking-tight text-primary">{t("progress")}</h1>
            <div className="flex items-center gap-2">
              <LanguageSelector />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                data-testid="button-theme-toggle"
              >
                {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </Button>
              <Link href="/">
                <Button variant="ghost" className="text-sm font-medium">{t("home")}</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto">
        <Link href="/">
          <Button variant="outline" className="mb-8 w-full">{t("backHome")}</Button>
        </Link>

        {/* Wellness Hub Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">{t("wellnessHub")}</h1>
          <p className="text-muted-foreground mt-2">{t("wellnessHubDesc")}</p>
        </div>

        {isAuthenticated ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Left Column - Score & Quick Access */}
            <div className="space-y-6">
              {/* Wellness Score */}
              <Card className="overflow-visible">
                <CardContent className="flex flex-col items-center p-6 gap-3">
                  <h3 className="font-semibold flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    {t("wellnessScore")}
                  </h3>
                  <WellnessScoreRing score={wellnessScore?.totalScore || 0} />
                  <p className="text-sm text-muted-foreground">{t("todayScore")}</p>
                  {wellnessScore?.breakdown && (
                    <div className="w-full space-y-2 mt-2">
                      {[
                        { label: t("goalsLabel"), score: wellnessScore.breakdown.goals.score, max: wellnessScore.breakdown.goals.max },
                        { label: t("moodLabel"), score: wellnessScore.breakdown.mood.score, max: wellnessScore.breakdown.mood.max },
                        { label: t("streakLabel"), score: wellnessScore.breakdown.streak.score, max: wellnessScore.breakdown.streak.max },
                        { label: t("journalLabel"), score: wellnessScore.breakdown.journal.score, max: wellnessScore.breakdown.journal.max },
                      ].map((item) => (
                        <div key={item.label} className="flex items-center gap-2 text-xs">
                          <span className="w-14 text-muted-foreground">{item.label}</span>
                          <div className="flex-1 bg-muted rounded-full h-1.5">
                            <div
                              className="bg-primary h-1.5 rounded-full transition-all"
                              style={{ width: `${(item.score / item.max) * 100}%` }}
                            />
                          </div>
                          <span className="text-muted-foreground w-10 text-right">{item.score}/{item.max}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Quick Access */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary" />
                  {t("quickAccess")}
                </h3>
                <QuickAccessCards />
              </div>
            </div>

            {/* Middle Column - Daily Checklist */}
            <div className="space-y-6">
              <DailyChecklist
                completedGoals={completedGoals}
                onToggle={(key, completed) => goalMutation.mutate({ goalKey: key, completed })}
              />
            </div>

            {/* Right Column - Guided Journal */}
            <div className="space-y-6">
              <GuidedJournal />
            </div>
          </div>
        ) : (
          <Card className="mb-8 overflow-visible">
            <CardContent className="flex flex-col items-center p-8 gap-4 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">{t("loginToTrack")}</h3>
              <p className="text-muted-foreground">{t("signInRequired")}</p>
              <Link href="/login">
                <Button data-testid="button-login-cta">{t("startJourney")}</Button>
              </Link>
            </CardContent>
          </Card>
        )}

        {/* Existing Motivation Section */}
        <Card className="border-none shadow-xl bg-card/50 backdrop-blur overflow-visible">
          <CardHeader className="text-center pb-2">
            <h2 className="text-2xl font-bold tracking-tight">{t("progressJourney")}</h2>
          </CardHeader>
          <CardContent className="space-y-8 p-8">
            <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                {t("beforeProceed")}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {t("intentionalityDesc")}
              </p>
              <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">Building Confidence</li>
                <li className="flex items-center gap-2">Overcoming Fear</li>
                <li className="flex items-center gap-2">Emotional Resilience</li>
                <li className="flex items-center gap-2">Discipline & Consistency</li>
                <li className="flex items-center gap-2">Empathy for Others</li>
                <li className="flex items-center gap-2">Mental Clarity</li>
                <li className="flex items-center gap-2">Courage to Change</li>
              </ul>
            </div>

            <div className="text-center">
              <Button 
                size="lg" 
                className="text-xl font-bold rounded-full shadow-lg"
                onClick={handlePress}
                data-testid="button-motivation"
              >
                {t("pressMotivation")}
              </Button>
            </div>

            <AnimatePresence>
              {showInput && (
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 50 }}
                  className="space-y-4 pt-8 border-t"
                >
                  <label className="text-lg font-medium block text-center">
                    {t("tellUsImprove")}
                  </label>
                  <Textarea
                    placeholder={t("shareThoughts")}
                    className="min-h-[120px] text-lg rounded-xl resize-none focus-visible:ring-primary"
                    value={improvement}
                    onChange={(e) => setImprovement(e.target.value)}
                    data-testid="input-improvement"
                    disabled={isAnalyzing}
                  />
                  <div className="text-center">
                    <Button 
                      variant="outline" 
                      onClick={handleSaveReflection}
                      disabled={isAnalyzing || !improvement.trim()}
                      className="min-h-11"
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          {t("analyzing")}
                        </>
                      ) : (
                        t("saveReflection")
                      )}
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, CheckCircle2, Moon, Sun, Apple, Dumbbell, Brain, Coffee, Heart } from "lucide-react";
import { motion } from "framer-motion";

import { useLanguage } from "@/hooks/use-language";
import { useTheme } from "@/hooks/use-theme";
import { LanguageSelector } from "@/components/language-selector";

export default function StartBuilding() {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
  const healthTips = [
    {
      icon: Apple,
      title: t("nutrition"),
      description: t("nutritionDesc"),
      color: "from-emerald-500/10 to-teal-500/10"
    },
    {
      icon: Dumbbell,
      title: t("movement"),
      description: t("movementDesc"),
      color: "from-blue-500/10 to-indigo-500/10"
    },
    {
      icon: Moon,
      title: t("sleep"),
      description: t("sleepDesc"),
      color: "from-purple-500/10 to-violet-500/10"
    },
    {
      icon: Brain,
      title: t("mentalReset"),
      description: t("mentalResetDesc"),
      color: "from-rose-500/10 to-pink-500/10"
    },
    {
      icon: Coffee,
      title: t("mindfulCaffeine"),
      description: t("mindfulCaffeineDesc"),
      color: "from-amber-500/10 to-orange-500/10"
    },
    {
      icon: Heart,
      title: t("listenBody"),
      description: t("listenBodyDesc"),
      color: "from-cyan-500/10 to-sky-500/10"
    }
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Header */}
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <Button size="icon" variant="ghost">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold tracking-tight text-primary">{t("healthTipsTitle")}</h1>
            <Link href="/">
              <Button variant="ghost" className="text-sm font-medium">{t("home")}</Button>
            </Link>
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
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black tracking-tighter mb-6"
          >
            {t("smallSteps")}<span className="text-primary italic">{t("bigChanges")}</span>
          </motion.h2>
          <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
            {t("healthDescription")}
          </p>
        </div>
      </section>

      {/* Tips Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {healthTips.map((tip, index) => {
              const Icon = tip.icon;
              return (
                <motion.div key={index} whileHover={{ scale: 1.05 }} className="flex">
                  <Card 
                    className={`border-none shadow-md hover:shadow-xl transition-all bg-gradient-to-br ${tip.color} rounded-card-luxury w-full flex flex-col`}
                  >
                    <CardHeader>
                      <div className="w-12 h-12 rounded-2xl bg-white/50 dark:bg-black/20 flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle className="text-2xl font-bold tracking-tight">{tip.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <p className="text-muted-foreground leading-relaxed text-lg">
                        {tip.description}
                      </p>
                      <div className="mt-6 flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-widest">
                        <CheckCircle2 className="w-4 h-4" /> {t("recommended")}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-20 text-center">
            <Link href="/">
              <Button size="lg" className="min-h-14 px-10 rounded-full text-lg shadow-lg hover:shadow-primary/20 transition-all">
                {t("returnDashboard")}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

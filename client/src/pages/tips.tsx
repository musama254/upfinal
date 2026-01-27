import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft, Brain, Gauge, Zap, AlertCircle, Moon, Sun } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import wellnessImage from "@assets/generated_images/mental_wellness_meditation_space.png";
import { useTheme } from "@/hooks/use-theme";
import { LanguageSelector } from "@/components/language-selector";
import { motion } from "framer-motion";

export default function Tips() {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
  const tipCategories = [
    {
      icon: Brain,
      title: t("recoveringDepression"),
      description: t("recoveringDepressionDesc"),
      color: "hsl(291, 64%, 42%)",
      link: "/tips-depression",
    },
    {
      icon: Gauge,
      title: t("managingAnxiety"),
      description: t("managingAnxietyDesc"),
      color: "hsl(45, 93%, 47%)",
      link: "/tips-anxiety",
    },
    {
      icon: Zap,
      title: t("chronicMentalHealth"),
      description: t("chronicMentalHealthDesc"),
      color: "hsl(186, 100%, 42%)",
      link: "/tips-chronic",
    },
    {
      icon: AlertCircle,
      title: t("systemicChallenges"),
      description: t("systemicChallengesDesc"),
      color: "hsl(3, 90%, 52%)",
      link: "/tips-systemic",
    },
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <Button size="icon" variant="ghost" data-testid="button-back">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">{t("mentalWellnessTips")}</h1>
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

      <div className="max-w-4xl mx-auto text-center mt-8">
        <Link href="/">
          <Button variant="outline">{t("backHome")}</Button>
        </Link>
      </div>

      {/* Hero Image */}
      <section className="px-4 sm:px-6 lg:px-8 py-0">
        <div className="max-w-6xl mx-auto">
          <img src={wellnessImage} alt="Mental wellness meditation" className="w-full h-auto rounded-lg shadow-md" />
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t("mentalHealthGuidance")}
          </h2>
          <p className="text-lg text-muted-foreground">
            {t("mentalHealthDesc")}
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tipCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Link href={category.link}>
                    <Card
                      className="hover-elevate active-elevate-2 cursor-pointer h-full"
                      data-testid={`tip-category-${index}`}
                      style={{
                        "--primary": category.color,
                      } as React.CSSProperties}
                    >
                      <CardHeader className="pb-3">
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: `${category.color}20` }}>
                          <Icon className="w-6 h-6" style={{ color: category.color }} />
                        </div>
                        <h4 className="text-lg font-semibold">{category.title}</h4>
                      </CardHeader>
                      <CardContent className="flex-1">
                        <p className="text-muted-foreground mb-4">{category.description}</p>
                        <Button variant="outline" size="sm" data-testid={`button-view-${index}`}>
                          {t("readGuide")} →
                        </Button>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-muted/30">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">{t("rememberTitle")}</h3>
          <p className="text-lg text-muted-foreground mb-8">
            {t("rememberDesc")}
          </p>
          <Link href="/">
            <Button size="lg" className="min-h-12" data-testid="button-home">
              {t("backHome")}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

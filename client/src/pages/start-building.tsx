import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, CheckCircle2, Moon, Sun, Apple, Dumbbell, Brain, Coffee, Heart } from "lucide-react";
import { motion } from "framer-motion";

import { useLanguage } from "@/hooks/use-language";

export default function StartBuilding() {
  const { t } = useLanguage();
  const healthTips = [
    {
      icon: Apple,
      title: "Nutrition First",
      description: "Focus on whole foods. Incorporate more greens and stay hydrated throughout the day.",
      color: "from-emerald-500/10 to-teal-500/10"
    },
    {
      icon: Dumbbell,
      title: "Consistent Movement",
      description: "You don't need hours at the gym. A brisk 20-minute walk daily makes a massive difference.",
      color: "from-blue-500/10 to-indigo-500/10"
    },
    {
      icon: Moon,
      title: "Sleep Quality",
      description: "Aim for 7-9 hours of restful sleep. Create a wind-down routine without screens.",
      color: "from-purple-500/10 to-violet-500/10"
    },
    {
      icon: Brain,
      title: "Mental Reset",
      description: "Practice mindfulness or meditation for just 5 minutes to reduce cortisol levels.",
      color: "from-rose-500/10 to-pink-500/10"
    },
    {
      icon: Coffee,
      title: "Mindful Caffeine",
      description: "Limit caffeine intake after noon to ensure your natural sleep cycle isn't disrupted.",
      color: "from-amber-500/10 to-orange-500/10"
    },
    {
      icon: Heart,
      title: "Listen to Your Body",
      description: "Rest is just as important as work. If you feel burnt out, give yourself permission to pause.",
      color: "from-cyan-500/10 to-sky-500/10"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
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
            Small Steps, <span className="text-primary italic">Big Changes</span>
          </motion.h2>
          <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
            Improving your health isn't about perfection. It's about making better choices today than you did yesterday.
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
                <Card 
                  key={index} 
                  className={`border-none shadow-md hover:shadow-xl transition-all hover:-translate-y-1 bg-gradient-to-br ${tip.color} rounded-card-luxury`}
                >
                  <CardHeader>
                    <div className="w-12 h-12 rounded-2xl bg-white/50 dark:bg-black/20 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-bold tracking-tight">{tip.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      {tip.description}
                    </p>
                    <div className="mt-6 flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-widest">
                      <CheckCircle2 className="w-4 h-4" /> Recommended
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-20 text-center">
            <Link href="/">
              <Button size="lg" className="min-h-14 px-10 rounded-full text-lg shadow-lg hover:shadow-primary/20 transition-all">
                Return to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

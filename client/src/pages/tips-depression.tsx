import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft, Heart, Users, Lightbulb, Zap, Moon, Sun } from "lucide-react";
import wellnessImage from "@assets/generated_images/mental_wellness_meditation_space.png";
import { useTheme } from "@/hooks/use-theme";
import { LanguageSelector } from "@/components/language-selector";

export default function TipsDepression() {
  const { theme, setTheme } = useTheme();
  const tips = [
    {
      icon: Heart,
      title: "Reach Out",
      details: ["Tell someone you trust", "It's not weakness—it's wisdom", "Isolation amplifies depression"],
    },
    {
      icon: Zap,
      title: "Start Small",
      details: ["One small action daily", "A 10-minute walk counts", "Progress over perfection"],
    },
    {
      icon: Users,
      title: "Build Connection",
      details: ["Join a support group", "Spend time with safe people", "Community heals"],
    },
    {
      icon: Lightbulb,
      title: "Professional Help",
      details: ["Therapy is powerful", "Medication can help", "Both together are often best"],
    },
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden" style={{
      "--primary": "hsl(291, 64%, 42%)",
      "--muted": "hsl(291, 64%, 95%)",
    } as React.CSSProperties}>
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <Button size="icon" variant="ghost" data-testid="button-back">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">Recovering from Depression</h1>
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

      {/* Hero Image */}
      <section className="px-4 sm:px-6 lg:px-8 py-0">
        <div className="max-w-6xl mx-auto">
          <img src={wellnessImage} alt="Mental wellness meditation" className="w-full h-auto rounded-lg shadow-md" />
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            There is Light <span className="text-primary">Beyond This</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Depression is real, painful, and treatable. Recovery is possible. Here's how to start finding your way back.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tips.map((tip, index) => {
              const Icon = tip.icon;
              return (
                <Card key={index} className="hover-elevate active-elevate-2" data-testid={`tip-${index}`}>
                  <CardHeader className="pb-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="text-lg font-semibold">{tip.title}</h4>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {tip.details.map((detail, i) => (
                        <li key={i} className="text-muted-foreground flex items-start gap-2">
                          <span className="text-primary font-bold mt-1">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold mb-8">Important Truths</h3>
          <Card>
            <CardContent className="p-8 space-y-6">
              <div>
                <h4 className="font-semibold mb-2">Depression lies to you</h4>
                <p className="text-muted-foreground">It tells you that you're broken, that things won't get better, that people don't care. None of this is true. Depression is an illness, not reality.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Recovery isn't linear</h4>
                <p className="text-muted-foreground">You'll have good days and hard days. That's normal. Progress happens in spirals, not straight lines. Every day you choose to keep going matters.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">You deserve support</h4>
                <p className="text-muted-foreground">Asking for help is courageous. Therapy, medication, support groups—these are tools for healing, not weakness.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-primary/5">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-lg mb-8">If you're in crisis, please reach out:</p>
          <div className="space-y-3">
            <p className="font-semibold">National Suicide Prevention Lifeline: 988</p>
            <p className="text-muted-foreground">Crisis Text Line: Text HOME to 741741</p>
          </div>
          <div className="mt-8">
            <Link href="/tips">
              <Button size="lg" variant="outline" className="min-h-12" data-testid="button-back-tips">
                Back to Tips
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

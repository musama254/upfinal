import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft, Gauge, Brain, Wind, Shield, Moon, Sun } from "lucide-react";
import wellnessImage from "@assets/generated_images/mental_wellness_meditation_space.png";
import { useTheme } from "@/hooks/use-theme";
import { LanguageSelector } from "@/components/language-selector";

export default function TipsAnxiety() {
  const { theme, setTheme } = useTheme();
  const techniques = [
    {
      icon: Wind,
      title: "Breathing Techniques",
      details: ["4-7-8 breathing calms your nervous system", "Box breathing: 4 in, 4 hold, 4 out, 4 hold", "When anxious, breathing is your anchor"],
    },
    {
      icon: Brain,
      title: "Grounding Methods",
      details: ["Name 5 things you see, 4 you hear, 3 you feel, 2 you smell, 1 you taste", "Feel your feet on the ground", "Present moment is safe"],
    },
    {
      icon: Gauge,
      title: "Manage Stress",
      details: ["Regular exercise reduces anxiety", "Limit caffeine and alcohol", "Sleep is non-negotiable"],
    },
    {
      icon: Shield,
      title: "Professional Support",
      details: ["CBT effectively treats anxiety", "Medication can help severe cases", "Therapy teaches you coping tools"],
    },
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden" style={{
      "--primary": "hsl(45, 93%, 47%)",
      "--muted": "hsl(45, 93%, 95%)",
    } as React.CSSProperties}>
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <Button size="icon" variant="ghost" data-testid="button-back">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">Managing Anxiety</h1>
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
            From Temporary Worries to <span className="text-primary">Severe Anxiety</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Anxiety exists on a spectrum. Whether you're dealing with temporary stress or chronic anxiety, these tools can help you regain control.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {techniques.map((tech, index) => {
              const Icon = tech.icon;
              return (
                <Card key={index} className="hover-elevate active-elevate-2" data-testid={`technique-${index}`}>
                  <CardHeader className="pb-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="text-lg font-semibold">{tech.title}</h4>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {tech.details.map((detail, i) => (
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
          <h3 className="text-3xl font-bold mb-8">Understanding Your Anxiety</h3>
          <Card>
            <CardContent className="p-8 space-y-6">
              <div>
                <h4 className="font-semibold mb-2">Mild to Moderate Anxiety</h4>
                <p className="text-muted-foreground">You can manage it with breathing, lifestyle changes, and self-care. Start with basics: sleep, exercise, and connection.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Severe Anxiety</h4>
                <p className="text-muted-foreground">Seek professional help. Therapy and medication are evidence-based treatments. There's no shame in needing support.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Panic Attacks</h4>
                <p className="text-muted-foreground">They feel dangerous but aren't. Your body is in fight-or-flight. Slow breathing and grounding techniques help you through them.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-primary/5">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-lg mb-8 font-semibold">You are not your anxiety. You are stronger than it.</p>
          <Link href="/tips">
            <Button size="lg" variant="outline" className="min-h-12" data-testid="button-back-tips">
              Back to Tips
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

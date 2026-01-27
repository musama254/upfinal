import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft, AlertCircle, Zap, TrendingUp, Shield, Moon, Sun } from "lucide-react";
import triumphImage from "@assets/generated_images/overcoming_struggles_triumph.png";
import { useTheme } from "@/hooks/use-theme";
import { LanguageSelector } from "@/components/language-selector";

export default function RealStruggle() {
  const { theme, setTheme } = useTheme();
  const challenges = [
    {
      icon: AlertCircle,
      title: "Imposter Syndrome",
      description: "Feeling like you don't belong or that you're not good enough. This affects high achievers most. Remember: your doubts don't define your value.",
    },
    {
      icon: Zap,
      title: "Burnout & Fatigue",
      description: "Pushing too hard without rest leads to exhaustion. Growth requires recovery. It's not weakness to take breaks—it's wisdom.",
    },
    {
      icon: TrendingUp,
      title: "Fear of Failure",
      description: "The biggest obstacle to growth is often fear. Failures are learning opportunities. Every successful person has failed.",
    },
    {
      icon: Shield,
      title: "Comparison & Self-Doubt",
      description: "Comparing your journey to others stunts growth. Your path is unique. Focus on progress, not perfection.",
    },
  ];

  const truthBombs = [
    "Growth is uncomfortable—that's how you know it's working",
    "Your struggles today are your strengths tomorrow",
    "Everyone you admire has faced rejection and doubt",
    "Progress isn't linear—setbacks are part of the journey",
    "You are enough, right now, exactly as you are",
    "Asking for help is a sign of strength, not weakness",
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden" style={{
      "--primary": "hsl(34, 95%, 52%)",
      "--muted": "hsl(34, 95%, 95%)",
    } as React.CSSProperties}>
      {/* Header */}
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <Button size="icon" variant="ghost" data-testid="button-back">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">Real Struggle</h1>
            <Link href="/">
              <Button variant="ghost" className="text-sm font-medium">Home</Button>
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
          <Button variant="outline">Back to Home</Button>
        </Link>
      </div>

      {/* Hero Image */}
      <section className="px-4 sm:px-6 lg:px-8 py-0">
        <div className="max-w-6xl mx-auto">
          <img src={triumphImage} alt="Overcoming struggles" className="w-full h-auto rounded-lg shadow-md" />
        </div>
      </section>

      {/* Hero */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let's Talk About the <span className="text-primary">Real Struggles</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Growth isn't always glamorous. It involves real challenges, doubts, and setbacks. Let's acknowledge what you're really facing and find the strength within.
          </p>
        </div>
      </section>

      {/* Challenges */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-16">You're Not Alone</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {challenges.map((challenge, index) => {
              const Icon = challenge.icon;
              return (
                <Card key={index} className="hover-elevate active-elevate-2" data-testid={`challenge-${index}`}>
                  <CardHeader className="pb-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="text-lg font-semibold">{challenge.title}</h4>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{challenge.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Truth Bombs */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-16">Hard Truths That Liberate</h3>
          <div className="space-y-4">
            {truthBombs.map((truth, index) => (
              <Card key={index} className="hover-elevate active-elevate-2" data-testid={`truth-${index}`}>
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <p className="text-base font-medium">{truth}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-primary/5">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">You've Got This</h3>
          <p className="text-muted-foreground mb-8 text-lg">
            Your struggles are proof of your ambition. Keep going. You're closer than you think, and every step counts.
          </p>
          <Link href="/">
            <Button size="lg" className="min-h-12" data-testid="button-back-home">
              Back Home
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

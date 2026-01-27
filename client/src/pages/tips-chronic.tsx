import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft, Target, Users, Pill, Calendar, Moon, Sun } from "lucide-react";
import wellnessImage from "@assets/generated_images/mental_wellness_meditation_space.png";
import { useTheme } from "@/hooks/use-theme";
import { LanguageSelector } from "@/components/language-selector";

export default function TipsChronicMental() {
  const { theme, setTheme } = useTheme();
  const strategies = [
    {
      icon: Target,
      title: "Acceptance & Adaptation",
      details: ["Chronic doesn't mean unchangeable", "Learn to live alongside your condition", "Small wins compound over time"],
    },
    {
      icon: Pill,
      title: "Medication Management",
      details: ["Find the right treatment with your doctor", "It takes time to see effects", "Consistency matters more than perfection"],
    },
    {
      icon: Users,
      title: "Build Your Support System",
      details: ["Tell trusted people about your condition", "Connect with others who understand", "Professional support is essential"],
    },
    {
      icon: Calendar,
      title: "Create Structure",
      details: ["Routine reduces overwhelm", "Schedule self-care like appointments", "Track what helps you"],
    },
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden" style={{
      "--primary": "hsl(186, 100%, 42%)",
      "--muted": "hsl(186, 100%, 95%)",
    } as React.CSSProperties}>
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <Button size="icon" variant="ghost" data-testid="button-back">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">Chronic Mental Health</h1>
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
            Living with Chronic <span className="text-primary">Mental Health Conditions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Whether it's bipolar disorder, PTSD, schizophrenia, or chronic depression, long-term conditions require compassion and strategy.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {strategies.map((strategy, index) => {
              const Icon = strategy.icon;
              return (
                <Card key={index} className="hover-elevate active-elevate-2" data-testid={`strategy-${index}`}>
                  <CardHeader className="pb-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="text-lg font-semibold">{strategy.title}</h4>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {strategy.details.map((detail, i) => (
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
          <h3 className="text-3xl font-bold mb-8">Long-Term Living</h3>
          <Card>
            <CardContent className="p-8 space-y-6">
              <div>
                <h4 className="font-semibold mb-2">You Are Not Your Diagnosis</h4>
                <p className="text-muted-foreground">Chronic conditions are part of your story, not your entire identity. You have strengths, dreams, and value beyond your illness.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Relapse Doesn't Mean Failure</h4>
                <p className="text-muted-foreground">Setbacks happen. They're part of recovery. What matters is getting back up and being gentle with yourself in the process.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Quality of Life Is Possible</h4>
                <p className="text-muted-foreground">Many people live fulfilling lives with chronic mental health conditions. Medication, therapy, routine, and community make it possible.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Emergency Plans Save Lives</h4>
                <p className="text-muted-foreground">Create a crisis plan with your doctor. Know your warning signs. Have numbers to call and people to reach out to.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-primary/5">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-lg mb-8">You deserve care. You deserve support. You deserve to live well.</p>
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

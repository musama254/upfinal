import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft, Lightbulb, Network, Heart, Shield, Moon, Sun } from "lucide-react";
import teamImage from "@assets/generated_images/diverse_team_collaboration.png";
import { useTheme } from "@/hooks/use-theme";
import { LanguageSelector } from "@/components/language-selector";

export default function TipsSystemicChallenges() {
  const { theme, setTheme } = useTheme();
  const approaches = [
    {
      icon: Lightbulb,
      title: "Name the System",
      details: ["Oppression is real, and not your fault", "Your struggle is not personal failure", "Systemic problems need systemic solutions"],
    },
    {
      icon: Network,
      title: "Build Community Power",
      details: ["You're not alone—millions face this too", "Collective action creates change", "Your voice matters in community"],
    },
    {
      icon: Heart,
      title: "Practice Self-Compassion",
      details: ["Survival under oppression is strength", "Rest is resistance", "Your mental health matters"],
    },
    {
      icon: Shield,
      title: "Access Resources",
      details: ["Many organizations fight these battles", "Financial aid, housing, healthcare exist", "You deserve support while fighting for change"],
    },
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden" style={{
      "--primary": "hsl(3, 90%, 52%)",
      "--muted": "hsl(3, 90%, 95%)",
    } as React.CSSProperties}>
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <Button size="icon" variant="ghost" data-testid="button-back">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">Systemic Challenges</h1>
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
          <img src={teamImage} alt="Diverse team collaboration" className="w-full h-auto rounded-lg shadow-md" />
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Facing Discrimination, Poverty & <span className="text-primary">Systemic Injustice</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            When your mental health struggles are tied to real systemic barriers—racism, poverty, discrimination—healing requires both personal care and systemic change.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {approaches.map((approach, index) => {
              const Icon = approach.icon;
              return (
                <Card key={index} className="hover-elevate active-elevate-2" data-testid={`approach-${index}`}>
                  <CardHeader className="pb-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="text-lg font-semibold">{approach.title}</h4>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {approach.details.map((detail, i) => (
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
          <h3 className="text-3xl font-bold mb-8">The Reality of Systemic Trauma</h3>
          <Card>
            <CardContent className="p-8 space-y-6">
              <div>
                <h4 className="font-semibold mb-2">Poverty is Traumatic</h4>
                <p className="text-muted-foreground">Constant stress about food, housing, and survival physically damages your nervous system. Your anxiety and depression are logical responses to real danger. Healing requires both therapy AND addressing material needs.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Discrimination Causes Real Harm</h4>
                <p className="text-muted-foreground">Racism, sexism, homophobia, ableism—these aren't just inconveniences. They cause measurable psychological trauma. Your pain is valid. Your anger is justified.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">You Cannot Heal Alone</h4>
                <p className="text-muted-foreground">Individual therapy helps, but systems must change too. Seek culturally competent mental health providers. Connect with communities fighting these injustices alongside you.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Both/And Approach</h4>
                <p className="text-muted-foreground">Work on your personal healing while also working for systemic change. Advocate for policy. Support collective action. Your liberation is tied to everyone's liberation.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-primary/5">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-lg mb-4 font-semibold">Your struggle is real. Your pain is valid.</p>
          <p className="text-muted-foreground mb-8">And you are not alone. Millions are fighting. Together, we heal ourselves and our world.</p>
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

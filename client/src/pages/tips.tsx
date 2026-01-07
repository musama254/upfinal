import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft, Brain, Gauge, Zap, AlertCircle } from "lucide-react";
import wellnessImage from "@assets/generated_images/mental_wellness_meditation_space.png";

export default function Tips() {
  const tipCategories = [
    {
      icon: Brain,
      title: "Recovering from Depression",
      description: "Hope is real. Recovery is possible. Learn practical steps to emerge from depression's darkness.",
      color: "hsl(291, 64%, 42%)",
      link: "/tips-depression",
    },
    {
      icon: Gauge,
      title: "Managing Anxiety",
      description: "From temporary worries to severe anxiety—techniques that help you regain control and calm your nervous system.",
      color: "hsl(45, 93%, 47%)",
      link: "/tips-anxiety",
    },
    {
      icon: Zap,
      title: "Chronic Mental Health",
      description: "Living with long-term conditions requires strategy and compassion. You can thrive despite your diagnosis.",
      color: "hsl(186, 100%, 42%)",
      link: "/tips-chronic",
    },
    {
      icon: AlertCircle,
      title: "Systemic Challenges",
      description: "Facing discrimination, poverty, and injustice affects mental health. Your pain is valid. Healing includes fighting for change.",
      color: "hsl(3, 90%, 52%)",
      link: "/tips-systemic",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <Button size="icon" variant="ghost" data-testid="button-back">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">Tips for Mental Wellness</h1>
            <Link href="/">
              <Button variant="ghost" className="text-sm font-medium">Home</Button>
            </Link>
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
          <img src={wellnessImage} alt="Mental wellness meditation" className="w-full h-auto rounded-lg shadow-md" />
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Mental Health <span className="text-primary">Guidance</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Real support for real struggles. Whether you're facing depression, anxiety, chronic conditions, or systemic challenges, these guides offer practical wisdom and compassion.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tipCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Link key={index} href={category.link}>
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
                        Read Guide →
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-muted/30">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Remember</h3>
          <p className="text-lg text-muted-foreground mb-8">
            Your mental health matters. You deserve support. Healing is possible—not always easy, but always possible. Take these tips at your own pace, and reach out for professional help whenever you need it.
          </p>
          <Link href="/">
            <Button size="lg" className="min-h-12" data-testid="button-home">
              Back Home
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

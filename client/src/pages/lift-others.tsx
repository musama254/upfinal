import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft, Heart, Users, MessageCircle, Gift, Lightbulb, Handshake, Moon, Sun } from "lucide-react";
import communityImage from "@assets/generated_images/community_lifting_together.png";
import { useTheme } from "@/hooks/use-theme";
import { LanguageSelector } from "@/components/language-selector";

export default function LiftOthers() {
  const { theme, setTheme } = useTheme();
  const actions = [
    {
      icon: Heart,
      title: "Listen Deeply",
      description: "Sometimes people just need to be heard. Give your full attention and validate their feelings. Listening is a gift.",
    },
    {
      icon: Lightbulb,
      title: "Share Knowledge",
      description: "Teach what you've learned. Mentor others. Your experience is valuable and can illuminate someone's path.",
    },
    {
      icon: MessageCircle,
      title: "Offer Encouragement",
      description: "A genuine compliment or word of encouragement can change someone's entire day or perspective.",
    },
    {
      icon: Users,
      title: "Build Community",
      description: "Create spaces where people feel safe, valued, and connected. Community is where lifting happens.",
    },
    {
      icon: Gift,
      title: "Give Generously",
      description: "Whether time, resources, or skills—generosity creates positive momentum and abundance.",
    },
    {
      icon: Handshake,
      title: "Collaborate & Support",
      description: "Lift others by working together. Success is sweeter when shared, and collaboration multiplies impact.",
    },
  ];

  const stories = [
    {
      title: "The Power of One Conversation",
      quote: "A mentor took 30 minutes to listen to my struggles and gave me perspective I couldn't find alone. That conversation changed everything.",
    },
    {
      title: "Unexpected Kindness",
      quote: "Someone believed in me when I didn't believe in myself. That belief became the foundation of everything I've accomplished.",
    },
    {
      title: "A Network of Support",
      quote: "I surrounded myself with people who lifted me up. Their support made my journey not just possible, but joyful.",
    },
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden" style={{
      "--primary": "hsl(142, 76%, 36%)",
      "--muted": "hsl(142, 76%, 95%)",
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
            <h1 className="text-2xl font-bold">Lift Others</h1>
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
          <img src={communityImage} alt="Community lifting together" className="w-full h-auto rounded-lg shadow-md" />
        </div>
      </section>

      {/* Hero */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            The Art of <span className="text-primary">Lifting Others</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Lifting others isn't just kindness—it's a practice that transforms both the giver and receiver. When you elevate those around you, you create a culture of growth and possibility.
          </p>
        </div>
      </section>

      {/* Actions */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-16">Ways to Lift Others</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {actions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Card key={index} className="hover-elevate active-elevate-2" data-testid={`action-${index}`}>
                  <CardHeader className="pb-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="text-lg font-semibold">{action.title}</h4>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{action.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-16">Real Stories of Impact</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stories.map((story, index) => (
              <Card key={index} className="hover-elevate active-elevate-2" data-testid={`story-${index}`}>
                <CardHeader>
                  <h4 className="text-lg font-semibold">{story.title}</h4>
                </CardHeader>
                <CardContent>
                  <p className="italic text-muted-foreground">"{story.quote}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Message */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-primary/5">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Start Today</h3>
          <p className="text-muted-foreground mb-8 text-lg">
            You don't need to be famous or wealthy to lift others. One kind word, one moment of attention, one act of support—these ripple further than you'll ever know.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/">
              <Button size="lg" variant="outline" className="min-h-12" data-testid="button-back-home">
                Back Home
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

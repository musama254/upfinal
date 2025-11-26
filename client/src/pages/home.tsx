import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowRight, Heart, Users, Zap, Target } from "lucide-react";
import communityImage from "@assets/generated_images/community_lifting_together.png";

export default function Home() {
  const motivations = [
    {
      icon: Heart,
      title: "Lift Others",
      description: "Every action you take to help someone else creates ripples of positive change in the world.",
    },
    {
      icon: Users,
      title: "Build Community",
      description: "Together we're stronger. Connect with others who share your passion for growth and impact.",
    },
    {
      icon: Zap,
      title: "Stay Inspired",
      description: "Inspiration is contagious. Share your journey and watch others light up with possibility.",
    },
    {
      icon: Target,
      title: "Make It Count",
      description: "Your efforts matter. Transform data into insights that create real, meaningful change.",
    },
  ];

  const testimonials = [
    {
      quote: "The best way to lift yourself up is to lift others up.",
      author: "Booker T. Washington",
    },
    {
      quote: "Everybody can be great because everybody can serve.",
      author: "Martin Luther King Jr.",
    },
    {
      quote: "The purpose of our lives is to be happy and to lift the lives of others.",
      author: "Dalai Lama",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold">MotivateHub</h1>
            <Link href="/dashboard">
              <Button variant="default" className="gap-2" data-testid="button-go-dashboard">
                Dashboard Builder
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Image */}
      <section className="px-4 sm:px-6 lg:px-8 py-0">
        <div className="max-w-6xl mx-auto">
          <img src={communityImage} alt="Community lifting together" className="w-full h-auto rounded-lg shadow-md" />
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <Heart className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Elevate Together</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Your Potential is <span className="text-primary">Limitless</span>
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Every day is an opportunity to grow, inspire, and lift others up. When you invest in your growth and support those around you, you create a culture of excellence that elevates everyone.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg" className="min-h-12 gap-2" data-testid="button-start-building">
                Start Building
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="min-h-12" data-testid="button-learn-more">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Motivation Cards */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Why This Matters</h3>
            <p className="text-muted-foreground text-lg">The foundation of personal and collective growth</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {motivations.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card key={index} className="hover-elevate active-elevate-2" data-testid={`motivation-card-${index}`}>
                  <CardHeader className="pb-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="text-lg font-semibold">{item.title}</h4>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-muted/50">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-16">Words of Wisdom</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item, index) => (
              <Card key={index} className="flex flex-col" data-testid={`testimonial-${index}`}>
                <CardContent className="flex-1 flex flex-col justify-between p-6">
                  <p className="text-base mb-4 leading-relaxed">"{item.quote}"</p>
                  <p className="font-semibold text-sm">— {item.author}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-6">Ready to Make an Impact?</h3>
          <p className="text-muted-foreground mb-8 text-lg">
            Use our dashboard builder to transform your data into powerful insights that inspire and uplift your team.
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="min-h-12 gap-2" data-testid="button-start-now">
              Start Now
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Navigation Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-16">Learn More</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/lift-others">
              <Card className="hover-elevate active-elevate-2 cursor-pointer h-full" data-testid="card-lift-others">
                <CardHeader>
                  <h4 className="text-xl font-semibold">Lift Others</h4>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Discover practical ways to support and elevate those around you.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/real-struggle">
              <Card className="hover-elevate active-elevate-2 cursor-pointer h-full" data-testid="card-real-struggle">
                <CardHeader>
                  <h4 className="text-xl font-semibold">Real Struggle</h4>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Understand the real challenges of growth and how to overcome them.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/contact">
              <Card className="hover-elevate active-elevate-2 cursor-pointer h-full" data-testid="card-contact">
                <CardHeader>
                  <h4 className="text-xl font-semibold">Contact Us</h4>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Join our community and share your story with us.
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Tips CTA */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-primary/5">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-4">Mental Health Tips & Guidance</h3>
          <p className="text-muted-foreground mb-6">
            Practical support for depression, anxiety, chronic conditions, and systemic challenges.
          </p>
          <Link href="/tips">
            <Button size="lg" variant="outline" className="min-h-12 gap-2" data-testid="button-tips">
              Read Our Guides
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-4 sm:px-6 lg:px-8 py-12 bg-muted/30">
        <div className="max-w-6xl mx-auto text-center text-muted-foreground text-sm">
          <p>© 2025 MotivateHub. Lifting each other up, one dashboard at a time.</p>
        </div>
      </footer>
    </div>
  );
}

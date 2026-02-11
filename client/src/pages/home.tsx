import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ArrowRight, Heart, Users, Zap, Target, Moon, Sun, LayoutPanelLeft, LogIn, UserPlus, Home as HomeIcon, BookOpen, TrendingUp, BrainCircuit } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import heroImage1 from "@assets/optimized/hero1.jpg";
import heroImage2 from "@assets/optimized/hero2.jpg";
import heroImage3 from "@assets/optimized/hero3.jpg";
import heroImage4 from "@assets/optimized/hero4.jpg";
import { useTheme } from "@/hooks/use-theme";
import { useLanguage } from "@/hooks/use-language";
import { LanguageSelector } from "@/components/language-selector";
import { useAuth } from "@/hooks/use-auth";
import logoImage from "@assets/iiii-removebg-preview_1767771324733.png";

const HERO_IMAGES = [heroImage1, heroImage2, heroImage3, heroImage4];

interface ExpandableCardProps {
  href: string;
  title: string;
  desc: string;
  details: string;
  t: (key: string) => string;
}

function ExpandableCard({ href, title, desc, details, t }: ExpandableCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  return (
    <div 
      className="relative group"
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div
        className={`modern-card hover-elevate overflow-hidden cursor-pointer flex flex-col ${isExpanded ? 'z-20' : 'z-10'}`}
        style={{ minHeight: isExpanded ? 'auto' : '320px' }}
      >
        <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 p-6 sm:p-8 border-b border-primary/10">
          <h4 className="text-xl sm:text-2xl font-bold tracking-tight">
            {title}
          </h4>
        </CardHeader>
        <CardContent className="p-6 sm:p-8 flex-1 flex flex-col">
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-6">
            {desc}
          </p>
          
          {isExpanded && (
            <div className="overflow-hidden animate-in fade-in slide-in-from-top-2 duration-300">
              <p className="text-muted-foreground leading-relaxed mb-8 border-t border-primary/10 pt-6">
                {details}
              </p>
              <Link href={href}>
                <Button size="lg" className="w-full gap-2 rounded-full" onClick={(e) => e.stopPropagation()}>
                  View Full Guide <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          )}

          {!isExpanded && (
            <div className="mt-auto flex items-center text-primary font-medium">
              {t("clickToExpand")} <ArrowRight className="ml-2 w-4 h-4" />
            </div>
          )}
        </CardContent>
      </div>
    </div>
  );
}

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { theme, setTheme } = useTheme();
  const { user, isAuthenticated } = useAuth();

  const { t } = useLanguage();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const motivations = [
    {
      icon: Heart,
      title: t("liftOthersTitle"),
      description: t("liftOthersDesc"),
    },
    {
      icon: Users,
      title: t("buildCommunityTitle"),
      description: t("buildCommunityDesc"),
    },
    {
      icon: Zap,
      title: t("stayInspiredTitle"),
      description: t("stayInspiredDesc"),
    },
    {
      icon: Target,
      title: t("makeItCountTitle"),
      description: t("makeItCountDesc"),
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
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 gap-2">
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <img 
                src={logoImage} 
                alt="Uplifterra Logo" 
                className="h-9 w-9 sm:h-11 sm:w-11 object-contain" 
              />
              <span className="text-lg sm:text-xl font-bold tracking-tight text-primary">Uplifterra</span>
            </div>
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Language selector - hidden on small mobile, visible on larger screens */}
              <div className="hidden sm:block">
                <LanguageSelector />
              </div>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <LayoutPanelLeft className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right">
                  <SheetHeader>
                    <SheetTitle>Quick Access</SheetTitle>
                    <SheetDescription>
                      Explore Uplifterra's main features and community resources.
                    </SheetDescription>
                  </SheetHeader>
                  <div className="grid gap-4 py-4">
                    {/* Language selector in mobile menu */}
                    <div className="sm:hidden pb-2 border-b">
                      <p className="text-sm text-muted-foreground mb-2">Language</p>
                      <LanguageSelector />
                    </div>
                    <Link href="/">
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <Heart className="h-4 w-4" /> {t("home")}
                      </Button>
                    </Link>
                    <Link href="/tips">
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <Zap className="h-4 w-4" /> {t("guides")}
                      </Button>
                    </Link>
                    <Link href="/progress">
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <Target className="h-4 w-4" /> {t("progress")}
                      </Button>
                    </Link>
                    <Link href="/quiz">
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <ArrowRight className="h-4 w-4" /> {t("quiz")}
                      </Button>
                    </Link>
                  </div>
                </SheetContent>
              </Sheet>

              <div className="hidden md:flex items-center border border-border/50 rounded-full px-2 py-1 gap-1 bg-muted/30 backdrop-blur-sm mr-3">
                <Link href="/">
                  <span className="text-sm font-medium cursor-pointer px-3 py-1.5 rounded-full hover-elevate flex items-center gap-1.5" style={{ color: 'hsl(var(--nav-home))' }}>
                    <HomeIcon className="w-3.5 h-3.5" />
                    {t("home")}
                  </span>
                </Link>
                <Link href="/tips">
                  <span className="text-sm font-medium cursor-pointer px-3 py-1.5 rounded-full hover-elevate flex items-center gap-1.5" style={{ color: 'hsl(var(--nav-guides))' }}>
                    <BookOpen className="w-3.5 h-3.5" />
                    {t("guides")}
                  </span>
                </Link>
                <Link href="/progress">
                  <span className="text-sm font-medium cursor-pointer px-3 py-1.5 rounded-full hover-elevate flex items-center gap-1.5" style={{ color: 'hsl(var(--nav-progress))' }}>
                    <TrendingUp className="w-3.5 h-3.5" />
                    {t("progress")}
                  </span>
                </Link>
                <Link href="/quiz">
                  <span className="text-sm font-medium cursor-pointer px-3 py-1.5 rounded-full hover-elevate flex items-center gap-1.5" style={{ color: 'hsl(var(--nav-quiz))' }}>
                    <BrainCircuit className="w-3.5 h-3.5" />
                    {t("quiz")}
                  </span>
                </Link>
              </div>


              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                data-testid="button-theme-toggle"
              >
                {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </Button>
              
              {isAuthenticated ? (
                <Link href="/dashboard">
                  <Button variant="default" size="sm" className="gap-2" data-testid="button-dashboard">
                    <span className="hidden sm:inline">Dashboard</span>
                    <LayoutPanelLeft className="h-4 w-4 sm:hidden" />
                  </Button>
                </Link>
              ) : (
                <div className="flex items-center gap-1 sm:gap-2">
                  <Link href="/login">
                    <Button variant="ghost" size="icon" className="sm:hidden" data-testid="button-login-mobile">
                      <LogIn className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="hidden sm:flex gap-1" data-testid="button-login">
                      <LogIn className="h-4 w-4" />
                      Login
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button variant="default" size="icon" className="sm:hidden" data-testid="button-signup-mobile">
                      <UserPlus className="h-4 w-4" />
                    </Button>
                    <Button variant="default" size="sm" className="hidden sm:flex gap-1" data-testid="button-signup">
                      <UserPlus className="h-4 w-4" />
                      Sign Up
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[70vh] sm:h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 transition-opacity duration-1000">
          {HERO_IMAGES.map((img, idx) => {
            const isActive = idx === currentImageIndex;
            const isAdjacent = idx === (currentImageIndex + 1) % HERO_IMAGES.length;
            if (!isActive && !isAdjacent) return null;
            return (
              <img
                key={idx}
                src={img}
                alt={`Serene nature scene ${idx + 1}`}
                width={1920}
                height={1080}
                className={`absolute inset-0 w-full h-full object-cover brightness-[0.65] transition-opacity duration-1000 ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              />
            );
          })}
          <div className="absolute inset-0 hero-gradient" />
          
          {/* Brand Overlay - hidden on mobile */}
          <div className="hidden sm:block absolute top-12 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-white/20 text-[12rem] font-black tracking-[-0.05em] select-none leading-none"
            >
              Uplifterra
            </motion.h1>
          </div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="mb-4 sm:mb-6 inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
            <Heart className="w-4 h-4 text-primary-foreground" />
            <span className="text-xs sm:text-sm font-medium">Elevate Together</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl md:text-8xl font-black mb-4 sm:mb-8 leading-[0.95] tracking-tighter drop-shadow-2xl cinematic-slide-up">
            {t("heroTitle")} <span className="text-primary-foreground italic underline decoration-primary/30 underline-offset-4 sm:underline-offset-[12px]">{t("heroSubtitle")}</span>
          </h2>
          
          <p className="text-base sm:text-xl md:text-2xl text-white/80 mb-8 sm:mb-12 max-w-2xl mx-auto font-light leading-relaxed tracking-wide cinematic-fade-in [animation-delay:0.4s]">
            {t("heroDesc")}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 justify-center px-4 sm:px-0">
            <Link href="/tips">
              <Button 
                size="lg" 
                className="w-full sm:w-auto min-h-12 sm:min-h-14 px-6 sm:px-8 text-base sm:text-lg font-medium shadow-lg"
              >
                {t("startJourney")}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/quiz">
              <Button size="lg" variant="outline" className="w-full sm:w-auto min-h-12 sm:min-h-14 px-6 sm:px-8 text-base sm:text-lg font-medium bg-white/10 backdrop-blur-md border-white/30 text-white">
                {t("quiz")}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Motivation Cards */}
      <section className="px-4 sm:px-6 lg:px-8 section-padding-sm bg-muted/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">{t("coreValues")}</span>
            <h3 className="text-2xl sm:text-4xl font-bold mb-3 sm:mb-4 tracking-tight">{t("coreValues")}</h3>
            <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">The foundation of personal and collective growth</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {motivations.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="flex group"
                >
                  <Card className="modern-card hover-elevate w-full flex flex-col overflow-visible">
                    <CardHeader className="pb-3">
                      <div className="icon-container w-12 h-12 sm:w-14 sm:h-14 mb-4">
                        <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
                      </div>
                      <h4 className="text-lg sm:text-xl font-semibold tracking-tight">{item.title}</h4>
                    </CardHeader>
                    <CardContent className="flex-1 pt-0">
                      <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mental Health Information Section */}
      <section className="px-4 sm:px-6 lg:px-8 section-padding bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">Learn & Grow</span>
            <h3 className="text-2xl sm:text-4xl font-bold mb-3 sm:mb-4 tracking-tight">{t("mentalHealthTitle")}</h3>
            <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
              {t("knowledgeStep")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="flex group">
              <Card className="modern-card hover-elevate w-full flex flex-col overflow-visible">
                <CardHeader>
                  <h4 className="text-xl sm:text-2xl font-bold text-primary">{t("depressionTitle")}</h4>
                </CardHeader>
                <CardContent className="space-y-4 flex-1">
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                    {t("depressionDesc")}
                  </p>
                  <div className="pt-4 border-t border-border/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h5 className="font-semibold text-foreground mb-2 text-sm">{t("whatItLeadsTo")}</h5>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Chronic physical pain and fatigue</li>
                      <li>• Social isolation and withdrawal</li>
                      <li>• Difficulty maintaining relationships</li>
                      <li>• Self-harm or suicidal thoughts</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex group">
              <Card className="modern-card hover-elevate w-full flex flex-col overflow-visible">
                <CardHeader>
                  <h4 className="text-xl sm:text-2xl font-bold text-primary">{t("anxietyTitle")}</h4>
                </CardHeader>
                <CardContent className="space-y-4 flex-1">
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                    {t("anxietyDesc")}
                  </p>
                  <div className="pt-4 border-t border-border/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h5 className="font-semibold text-foreground mb-2 text-sm">{t("whatItLeadsTo")}</h5>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Panic attacks and heart palpitations</li>
                      <li>• Sleep disturbances and insomnia</li>
                      <li>• Digestive and immune system issues</li>
                      <li>• Avoidance of places or situations</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex group">
              <Card className="modern-card hover-elevate w-full flex flex-col overflow-visible">
                <CardHeader>
                  <h4 className="text-xl sm:text-2xl font-bold text-primary">{t("mentalHealthGeneral")}</h4>
                </CardHeader>
                <CardContent className="space-y-4 flex-1">
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                    {t("mentalHealthGeneralDesc")}
                  </p>
                  <div className="pt-4 border-t border-border/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h5 className="font-semibold text-foreground mb-2 text-sm">{t("impactOnLife")}</h5>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Affects decision-making abilities</li>
                      <li>• Influences how we relate to others</li>
                      <li>• Impacts productivity and energy</li>
                      <li>• Determines how we handle stress</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl sm:text-4xl font-bold text-center mb-8 sm:mb-16 tracking-tight cinematic-slide-up">Deepen Your Growth</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
            {[
              {
                href: "/lift-others",
                title: t("liftOthersTitle"),
                desc: t("liftOthersDesc"),
                details: "Learn how small acts of kindness and intentional support can transform communities. Explore our curated guides on active listening, mentorship, and communal care."
              },
              {
                href: "/real-struggle",
                title: t("realStruggleTitle"),
                desc: t("realStruggleDesc"),
                details: "Growth isn't linear. Dive deep into the psychology of resilience and discover how to navigate the 'valley of disappointment' that precedes every major breakthrough."
              },
              {
                href: "/contact",
                title: t("contactUsTitle"),
                desc: t("contactUsDesc"),
                details: "We're here to listen. Whether you need support, want to collaborate, or simply wish to share your progress, our doors are always open to you."
              }
            ].map((item, i) => (
              <ExpandableCard
                key={i}
                href={item.href}
                title={item.title}
                desc={item.desc}
                details={item.details}
                t={t}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-24 bg-primary/5">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl sm:text-4xl font-bold text-center mb-10 sm:mb-20 tracking-tight">{t("voicesOfWisdom")}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((item, index) => (
              <div key={index} className="flex flex-col text-center italic">
                <p className="text-lg sm:text-xl mb-4 sm:mb-6 leading-relaxed font-light">"{item.quote}"</p>
                <p className="font-semibold text-primary not-italic tracking-wide text-xs sm:text-sm">— {item.author.toUpperCase()}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-4 sm:px-6 lg:px-8 py-8 sm:py-16 bg-background">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-8">
          <div className="flex items-center gap-2 sm:gap-3">
            <img 
              src={logoImage} 
              alt="Uplifterra Logo" 
              className="h-10 w-10 sm:h-14 sm:w-14 object-contain" 
            />
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-primary">Uplifterra</span>
          </div>
          <p className="text-muted-foreground font-light text-center text-sm sm:text-base">© 2025 Uplifterra. Elevating potential through connection and compassion.</p>
          <div className="flex gap-4 sm:gap-6">
            <Link href="/tips"><span className="text-sm text-muted-foreground hover:text-primary cursor-pointer transition-colors">Guides</span></Link>
            <Link href="/contact"><span className="text-sm text-muted-foreground hover:text-primary cursor-pointer transition-colors">Contact</span></Link>
          </div>
        </div>
      </footer>
    </div>
  );
}


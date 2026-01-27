import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ArrowRight, Heart, Users, Zap, Target, Moon, Sun, LayoutPanelLeft, LogIn, UserPlus } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import heroImage1 from "@assets/stock_images/serene_nature_landsc_bb05d27b.jpg";
import heroImage2 from "@assets/stock_images/serene_peaceful_natu_694efe23.jpg";
import heroImage3 from "@assets/stock_images/serene_peaceful_natu_a2e58947.jpg";
import heroImage4 from "@assets/stock_images/serene_peaceful_natu_c1f7e546.jpg";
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
      <motion.div
        layout
        initial={{ borderRadius: 24 }}
        animate={{ 
          height: isExpanded ? "auto" : "320px",
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`bg-card border-2 border-transparent hover:border-primary/20 shadow-lg hover:shadow-2xl overflow-hidden cursor-pointer flex flex-col ${isExpanded ? 'z-20' : 'z-10'}`}
      >
        <CardHeader className="bg-primary/5 p-8 border-b border-primary/10">
          <motion.h4 layout="position" className="text-2xl font-bold tracking-tight group-hover:text-primary transition-colors">
            {title}
          </motion.h4>
        </CardHeader>
        <CardContent className="p-8 flex-1 flex flex-col">
          <motion.p layout="position" className="text-muted-foreground text-lg leading-relaxed mb-6">
            {desc}
          </motion.p>
          
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <p className="text-muted-foreground leading-relaxed mb-8 border-t border-primary/10 pt-6">
                  {details}
                </p>
                <Link href={href}>
                  <Button className="w-full gap-2 rounded-full h-12 text-lg font-medium" onClick={(e) => e.stopPropagation()}>
                    View Full Guide <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>

          {!isExpanded && (
            <div className="mt-auto flex items-center text-primary font-medium cinematic-fade-in">
              {t("clickToExpand")} <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          )}
        </CardContent>
      </motion.div>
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
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 gap-2">
            <div className="flex items-center gap-2 flex-shrink-0">
              <img 
                src={logoImage} 
                alt="Uplifterra Logo" 
                className="h-10 w-10 sm:h-12 sm:w-12 object-contain" 
              />
              <span className="text-lg sm:text-2xl font-bold tracking-tight text-primary">Uplifterra</span>
            </div>
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Language selector - hidden on small mobile, visible on larger screens */}
              <div className="hidden sm:block">
                <LanguageSelector />
              </div>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="hover-elevate active-elevate-2">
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

              <div className="hidden md:flex items-center border rounded-full px-4 py-1.5 gap-4 shadow-sm bg-background/50 backdrop-blur-sm mr-4">
                <Link href="/">
                  <span className="text-sm font-medium hover:text-primary cursor-pointer transition-colors px-1">{t("home")}</span>
                </Link>
                <div className="w-[1px] h-4 bg-border" />
                <Link href="/tips">
                  <span className="text-sm font-medium hover:text-primary cursor-pointer transition-colors px-1">{t("guides")}</span>
                </Link>
                <div className="w-[1px] h-4 bg-border" />
                <Link href="/progress">
                  <span className="text-sm font-medium hover:text-primary cursor-pointer transition-colors px-1">{t("progress")}</span>
                </Link>
                <div className="w-[1px] h-4 bg-border" />
                <Link href="/quiz">
                  <span className="text-sm font-medium hover:text-primary cursor-pointer transition-colors px-1">{t("quiz")}</span>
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
          {HERO_IMAGES.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`Serene scene ${idx + 1}`}
              className={`absolute inset-0 w-full h-full object-cover brightness-[0.7] transition-opacity duration-1000 ${
                idx === currentImageIndex ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-background" />
          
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
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-24 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-20">
            <h3 className="text-2xl sm:text-4xl font-bold mb-3 sm:mb-4 tracking-tight">{t("coreValues")}</h3>
            <p className="text-muted-foreground text-base sm:text-xl font-light">The foundation of personal and collective growth</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {motivations.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="flex"
                >
                  <Card className="border-none shadow-sm hover:shadow-md transition-all bg-background w-full flex flex-col">
                    <CardHeader className="pb-4">
                      <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center mb-4 border border-primary/10">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                      <h4 className="text-xl font-semibold tracking-tight">{item.title}</h4>
                    </CardHeader>
                    <CardContent className="flex-1 overflow-hidden group">
                      <p className="text-muted-foreground leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mental Health Information Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-24 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-16">
            <h3 className="text-2xl sm:text-4xl font-bold mb-3 sm:mb-4 tracking-tight">{t("mentalHealthTitle")}</h3>
            <p className="text-muted-foreground text-base sm:text-xl font-light max-w-3xl mx-auto">
              {t("knowledgeStep")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
            <motion.div whileHover={{ scale: 1.02 }} className="flex">
              <Card className="border-none shadow-md bg-muted/20 w-full flex flex-col">
                <CardHeader>
                  <h4 className="text-2xl font-bold text-primary">{t("depressionTitle")}</h4>
                </CardHeader>
                <CardContent className="space-y-4 flex-1 overflow-hidden group">
                  <p className="text-muted-foreground leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                    {t("depressionDesc")}
                  </p>
                  <div className="pt-4 border-t border-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h5 className="font-semibold text-foreground mb-2">{t("whatItLeadsTo")}</h5>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Chronic physical pain and fatigue</li>
                      <li>• Social isolation and withdrawal</li>
                      <li>• Difficulty maintaining relationships</li>
                      <li>• Self-harm or suicidal thoughts</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02 }} className="flex">
              <Card className="border-none shadow-md bg-muted/20 w-full flex flex-col">
                <CardHeader>
                  <h4 className="text-2xl font-bold text-primary">{t("anxietyTitle")}</h4>
                </CardHeader>
                <CardContent className="space-y-4 flex-1 overflow-hidden group">
                  <p className="text-muted-foreground leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                    {t("anxietyDesc")}
                  </p>
                  <div className="pt-4 border-t border-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h5 className="font-semibold text-foreground mb-2">{t("whatItLeadsTo")}</h5>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Panic attacks and heart palpitations</li>
                      <li>• Sleep disturbances and insomnia</li>
                      <li>• Digestive and immune system issues</li>
                      <li>• Avoidance of places or situations</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02 }} className="flex">
              <Card className="border-none shadow-md bg-muted/20 w-full flex flex-col">
                <CardHeader>
                  <h4 className="text-2xl font-bold text-primary">{t("mentalHealthGeneral")}</h4>
                </CardHeader>
                <CardContent className="space-y-4 flex-1 overflow-hidden group">
                  <p className="text-muted-foreground leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                    {t("mentalHealthGeneralDesc")}
                  </p>
                  <div className="pt-4 border-t border-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h5 className="font-semibold text-foreground mb-2">{t("impactOnLife")}</h5>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Affects decision-making abilities</li>
                      <li>• Influences how we relate to others</li>
                      <li>• Impacts productivity and energy</li>
                      <li>• Determines how we handle stress</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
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


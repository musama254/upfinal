import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { useEffect } from "react";
import { 
  LogOut, 
  Target, 
  Zap, 
  BookOpen, 
  Heart,
  ArrowRight,
  Moon,
  Sun,
  MessageSquare,
  Library,
  Flame
} from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { useLanguage } from "@/hooks/use-language";
import { LanguageSelector } from "@/components/language-selector";
import { BreathingExercise } from "@/components/breathing-exercise";
import { MoodTracker } from "@/components/mood-tracker";
import { AffirmationGenerator } from "@/components/affirmation-generator";
import { useQuery } from "@tanstack/react-query";
import logoImage from "@assets/iiii-removebg-preview_1767771324733.png";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { user, isLoading, logoutAsync, isAuthenticated, isLoggingOut } = useAuth();
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      setLocation("/login");
    }
  }, [isLoading, isAuthenticated, setLocation]);

  const { data: streakData } = useQuery<any>({
    queryKey: ["/api/streak"],
    enabled: isAuthenticated,
  });

  const handleLogout = async () => {
    try {
      await logoutAsync();
    } catch (error) {
      console.error("Logout error:", error);
    }
    setLocation("/");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const quickActions = [
    {
      icon: Target,
      title: t("progress"),
      description: "Track your wellness goals and achievements",
      href: "/progress",
    },
    {
      icon: BookOpen,
      title: t("guides"),
      description: "Explore mental health tips and guides",
      href: "/tips",
    },
    {
      icon: Zap,
      title: t("quiz"),
      description: "Take a wellness quiz to learn more",
      href: "/quiz",
    },
    {
      icon: MessageSquare,
      title: t("forum") || "Forum",
      description: "Join discussions with the community",
      href: "/forum",
    },
    {
      icon: Library,
      title: t("resources") || "Resources",
      description: "Professional mental health resources",
      href: "/resources",
    },
    {
      icon: Heart,
      title: t("liftOthersTitle"),
      description: "Learn how to support others in their journey",
      href: "/lift-others",
    },
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <div className="flex items-center gap-2 sm:gap-3 cursor-pointer">
                <img 
                  src={logoImage} 
                  alt="Uplifterra Logo" 
                  className="h-9 w-9 sm:h-10 sm:w-10 object-contain" 
                />
                <span className="text-lg sm:text-xl font-bold tracking-tight text-primary">Uplifterra</span>
              </div>
            </Link>
            <div className="flex items-center gap-2 sm:gap-3">
              <LanguageSelector />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                data-testid="button-theme-toggle"
              >
                {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </Button>
              <Button 
                variant="outline" 
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="gap-2"
                data-testid="button-logout"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">{isLoggingOut ? "Signing out..." : "Sign Out"}</span>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Welcome Section */}
        <div className="mb-8 sm:mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-3">Dashboard</span>
          <h1 className="text-2xl sm:text-4xl font-bold mb-2" data-testid="text-welcome">
            Welcome, {user.username}!
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg">
            Your personal wellness dashboard. Continue your journey to better mental health.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          <Card className="modern-card hover-elevate overflow-visible">
            <CardContent className="pt-5 sm:pt-6">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="icon-container w-10 h-10 sm:w-12 sm:h-12">
                  <Flame className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground">Current Streak</p>
                  <p className="text-lg sm:text-2xl font-bold" data-testid="text-current-streak">
                    {streakData?.currentStreak || 0} {streakData?.currentStreak === 1 ? "Day" : "Days"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="modern-card hover-elevate overflow-visible">
            <CardContent className="pt-5 sm:pt-6">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="icon-container w-10 h-10 sm:w-12 sm:h-12">
                  <Target className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground">Best Streak</p>
                  <p className="text-lg sm:text-2xl font-bold" data-testid="text-longest-streak">
                    {streakData?.longestStreak || 0} {streakData?.longestStreak === 1 ? "Day" : "Days"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="modern-card hover-elevate overflow-visible">
            <CardContent className="pt-5 sm:pt-6">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="icon-container w-10 h-10 sm:w-12 sm:h-12">
                  <Zap className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground">Total Activities</p>
                  <p className="text-lg sm:text-2xl font-bold" data-testid="text-total-activities">
                    {streakData?.totalActivities || 0}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Interactive Wellness Tools */}
        <div className="mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">{t("wellnessTools")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <MoodTracker />
            <BreathingExercise />
            <AffirmationGenerator />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link key={index} href={action.href}>
                  <Card className="modern-card hover-elevate cursor-pointer group h-full overflow-visible">
                    <CardHeader className="pb-2 p-4 sm:p-6">
                      <div className="icon-container w-10 h-10 sm:w-12 sm:h-12 mb-2 sm:mb-3">
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                      </div>
                      <CardTitle className="text-sm sm:text-lg flex items-center gap-1 sm:gap-2">
                        {action.title}
                        <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 sm:p-6 pt-0">
                      <CardDescription className="text-xs sm:text-sm line-clamp-2">{action.description}</CardDescription>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Motivational Quote */}
        <Card className="modern-card glow-primary bg-gradient-to-r from-primary/5 to-primary/10 overflow-visible">
          <CardContent className="py-6 sm:py-8 text-center">
            <p className="text-base sm:text-xl italic text-muted-foreground mb-3 sm:mb-4">
              "The journey of a thousand miles begins with a single step."
            </p>
            <p className="font-semibold text-primary text-sm sm:text-base">— Lao Tzu</p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

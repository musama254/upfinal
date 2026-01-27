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
  Sun
} from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { useLanguage } from "@/hooks/use-language";
import { LanguageSelector } from "@/components/language-selector";
import { BreathingExercise } from "@/components/breathing-exercise";
import { MoodTracker } from "@/components/mood-tracker";
import { AffirmationGenerator } from "@/components/affirmation-generator";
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
      color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
    {
      icon: BookOpen,
      title: t("guides"),
      description: "Explore mental health tips and guides",
      href: "/tips",
      color: "bg-green-500/10 text-green-600 dark:text-green-400",
    },
    {
      icon: Zap,
      title: t("quiz"),
      description: "Take a wellness quiz to learn more",
      href: "/quiz",
      color: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    },
    {
      icon: Heart,
      title: t("liftOthersTitle"),
      description: "Learn how to support others in their journey",
      href: "/lift-others",
      color: "bg-pink-500/10 text-pink-600 dark:text-pink-400",
    },
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <div className="flex items-center gap-3 cursor-pointer">
                <img 
                  src={logoImage} 
                  alt="Uplifterra Logo" 
                  className="h-10 w-10 object-contain" 
                />
                <span className="text-xl font-bold tracking-tight text-primary">Uplifterra</span>
              </div>
            </Link>
            <div className="flex items-center gap-3">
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
                {isLoggingOut ? "Signing out..." : "Sign Out"}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2" data-testid="text-welcome">
            Welcome, {user.username}!
          </h1>
          <p className="text-muted-foreground text-lg">
            Your personal wellness dashboard. Continue your journey to better mental health.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="border-none shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Wellness Score</p>
                  <p className="text-2xl font-bold">Start Today</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-none shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center">
                  <Target className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Daily Streak</p>
                  <p className="text-2xl font-bold">Day 1</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-none shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center">
                  <Zap className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Achievements</p>
                  <p className="text-2xl font-bold">New Member</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Interactive Wellness Tools */}
        <h2 className="text-2xl font-bold mb-6">{t("wellnessTools")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <MoodTracker />
          <BreathingExercise />
          <AffirmationGenerator />
        </div>

        {/* Quick Actions */}
        <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link key={index} href={action.href}>
                <Card className="border-none shadow-sm hover:shadow-md transition-all cursor-pointer group h-full">
                  <CardHeader className="pb-2">
                    <div className={`w-12 h-12 rounded-xl ${action.color} flex items-center justify-center mb-2`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors flex items-center gap-2">
                      {action.title}
                      <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{action.description}</CardDescription>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Motivational Quote */}
        <Card className="mt-12 border-none shadow-md bg-primary/5">
          <CardContent className="py-8 text-center">
            <p className="text-xl italic text-muted-foreground mb-4">
              "The journey of a thousand miles begins with a single step."
            </p>
            <p className="font-semibold text-primary">— Lao Tzu</p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

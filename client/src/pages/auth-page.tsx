import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sparkles, Heart, Zap, Target } from "lucide-react";
import logoImage from "@assets/iiii-removebg-preview_1767771324733.png";

export default function AuthPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left Side: Branding */}
        <div className="hidden md:flex flex-col gap-6 p-8">
          <div className="flex items-center gap-3">
            <img src={logoImage} alt="Uplifterra Logo" className="h-16 w-16 object-contain" />
            <span className="text-3xl font-bold tracking-tight text-primary">Uplifterra</span>
          </div>
          <h1 className="text-5xl font-black leading-tight tracking-tighter">
            Elevate your <span className="text-primary italic">potential</span> through connection.
          </h1>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            Join a supportive community focused on mental wellness, personal growth, and collective empowerment.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="flex items-center gap-2 text-sm font-medium">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Heart className="w-4 h-4 text-primary" />
              </div>
              Supportive Community
            </div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Zap className="w-4 h-4 text-primary" />
              </div>
              Daily Inspiration
            </div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Target className="w-4 h-4 text-primary" />
              </div>
              Goal Tracking
            </div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
              AI Wellness Insights
            </div>
          </div>
        </div>

        {/* Right Side: Auth Card */}
        <Card className="border-none shadow-2xl bg-card/50 backdrop-blur-sm">
          <CardHeader className="text-center space-y-2 pb-8">
            <div className="md:hidden flex flex-col items-center gap-4 mb-4">
              <img src={logoImage} alt="Uplifterra Logo" className="h-12 w-12 object-contain" />
              <span className="text-2xl font-bold tracking-tight text-primary">Uplifterra</span>
            </div>
            <CardTitle className="text-3xl font-bold">Welcome Home</CardTitle>
            <CardDescription className="text-base">
              Ready to start your journey of growth and connection?
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Button 
              className="w-full h-14 text-lg font-semibold rounded-full shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
              onClick={() => window.location.href = "/api/login"}
              data-testid="button-login"
            >
              Sign In with Replit
            </Button>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Secure access provided by Replit
                </span>
              </div>
            </div>
            <p className="text-center text-sm text-muted-foreground px-8 leading-relaxed">
              By joining, you agree to our community guidelines and focus on mutual support.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

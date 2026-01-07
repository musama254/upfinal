import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft, Sparkles, CheckCircle2, Loader2 } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { apiRequest } from "@/lib/queryClient";

const MOTIVATION_MESSAGES = [
  "YOUR POTENTIAL IS ABSOLUTELY LIMITLESS! You are crushing your goals and every single step you take is a massive victory.",
  "YOU ARE A FORCE OF NATURE! Nothing can stop your growth. Keep pushing forward with relentless passion!",
  "THE WORLD NEEDS YOUR UNIQUE LIGHT! Every challenge you face is just fuel for your eventual triumph.",
  "YOU HAVE THE STRENGTH OF A THOUSAND SUNS! Your discipline is building a future beyond your wildest dreams.",
  "YOUR PROGRESS IS INSPIRING! The effort you put in today is the success you celebrate tomorrow.",
  "BREAK ALL LIMITS! You were born to achieve greatness, and you are well on your way there right now!",
  "STAY FOCUSED, STAY HUNGRY! Your journey is unique and your destination is absolute victory."
];

export default function Progress() {
  const [showInput, setShowInput] = useState(false);
  const [improvement, setImprovement] = useState("");
  const [messageIndex, setMessageIndex] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  const handlePress = () => {
    setShowInput(true);
    const nextIndex = (messageIndex + 1) % MOTIVATION_MESSAGES.length;
    setMessageIndex(nextIndex);

    toast({
      title: "🔥 UNSTOPPABLE!",
      description: MOTIVATION_MESSAGES[messageIndex],
      duration: 5000,
      className: "bg-primary text-primary-foreground border-none font-black text-lg p-6 shadow-2xl animate-in zoom-in-95 duration-300",
    });
  };

  const handleSaveReflection = async () => {
    if (!improvement.trim()) return;
    
    setIsAnalyzing(true);
    try {
      const res = await apiRequest("POST", "/api/analyze-progress", { improvement });
      const data = await res.json();
      
      toast({ 
        title: data.rating,
        description: data.message,
        duration: 5000,
      });
      setShowInput(false);
      setImprovement("");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to analyze progress. Please try again."
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <Button variant="ghost" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back Home
              </Button>
            </Link>
            <h1 className="text-2xl font-bold tracking-tight text-primary">Progress</h1>
            <Link href="/">
              <Button variant="ghost" className="text-sm font-medium">Home</Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto">
        <Link href="/">
          <Button variant="outline" className="mb-8 w-full">Go to Home</Button>
        </Link>
        <Card className="border-none shadow-xl bg-card/50 backdrop-blur">
          <CardHeader className="text-center pb-2">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Your Progress Journey</h1>
          </CardHeader>
          <CardContent className="space-y-8 p-8">
            <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                Before you proceed...
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                True growth requires intentionality. Before you press the button below, we invite you to reflect on <span className="text-foreground font-semibold">7 things</span> you can improve about yourself.
              </p>
              <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">• Building Confidence</li>
                <li className="flex items-center gap-2">• Overcoming Fear</li>
                <li className="flex items-center gap-2">• Emotional Resilience</li>
                <li className="flex items-center gap-2">• Discipline & Consistency</li>
                <li className="flex items-center gap-2">• Empathy for Others</li>
                <li className="flex items-center gap-2">• Mental Clarity</li>
                <li className="flex items-center gap-2">• Courage to Change</li>
              </ul>
            </div>

            <div className="text-center">
              <Button 
                size="lg" 
                className="min-h-16 px-12 text-xl font-bold rounded-full shadow-lg hover:shadow-primary/20 transition-all hover:scale-105"
                onClick={handlePress}
                data-testid="button-motivation"
              >
                Press for Motivation
              </Button>
            </div>

            <AnimatePresence>
              {showInput && (
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 50 }}
                  className="space-y-4 pt-8 border-t"
                >
                  <label className="text-lg font-medium block text-center">
                    Tell us what you want to improve about yourself
                  </label>
                  <Textarea
                    placeholder="Share your thoughts here..."
                    className="min-h-[120px] text-lg p-4 rounded-xl resize-none focus-visible:ring-primary"
                    value={improvement}
                    onChange={(e) => setImprovement(e.target.value)}
                    data-testid="input-improvement"
                    disabled={isAnalyzing}
                  />
                  <div className="text-center">
                    <Button 
                      variant="outline" 
                      onClick={handleSaveReflection}
                      disabled={isAnalyzing || !improvement.trim()}
                      className="min-h-11"
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        "Save Reflection"
                      )}
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

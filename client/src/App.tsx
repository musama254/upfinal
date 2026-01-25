import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/hooks/use-language";
import { AnimatePresence, motion } from "framer-motion";
import { ScrollToTop } from "@/components/scroll-to-top";
import { RandomMotivation } from "@/components/random-motivation";
import { useAuth } from "@/hooks/use-auth";
import Home from "@/pages/home";
import LiftOthers from "@/pages/lift-others";
import RealStruggle from "@/pages/real-struggle";
import Contact from "@/pages/contact";
import Tips from "@/pages/tips";
import TipsDepression from "@/pages/tips-depression";
import TipsAnxiety from "@/pages/tips-anxiety";
import TipsChronicMental from "@/pages/tips-chronic";
import TipsSystemicChallenges from "@/pages/tips-systemic";
import StartBuilding from "@/pages/start-building";
import Progress from "@/pages/progress";
import Quiz from "@/pages/quiz";
import Login from "@/pages/login";
import Signup from "@/pages/signup";
import Dashboard from "@/pages/dashboard";
import NotFound from "@/pages/not-found";

function Router() {
  const [location] = useLocation();
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  // If user is not logged in, show the landing page (Home) 
  // with a "Get Started" button that triggers /api/login
  // The Home component already has this CTA.
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="page-transition-wrapper"
      >
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/login" component={Login} />
          <Route path="/signup" component={Signup} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/progress" component={Progress} />
          <Route path="/quiz" component={Quiz} />
          <Route path="/lift-others" component={LiftOthers} />
          <Route path="/real-struggle" component={RealStruggle} />
          <Route path="/contact" component={Contact} />
          <Route path="/tips" component={Tips} />
          <Route path="/tips-depression" component={TipsDepression} />
          <Route path="/tips-anxiety" component={TipsAnxiety} />
          <Route path="/tips-chronic" component={TipsChronicMental} />
          <Route path="/tips-systemic" component={TipsSystemicChallenges} />
          <Route path="/start-building" component={StartBuilding} />
          <Route component={NotFound} />
        </Switch>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LanguageProvider>
          <Toaster />
          <Router />
          <ScrollToTop />
          <RandomMotivation />
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

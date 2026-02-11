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
import Forum from "@/pages/forum";
import Resources from "@/pages/resources";
import NotFound from "@/pages/not-found";

function Router() {
  const [location] = useLocation();
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="loading-spinner rounded-full h-12 w-12 border-3 border-primary/20 border-t-primary"></div>
          <motion.span 
            className="text-muted-foreground text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Loading...
          </motion.span>
        </motion.div>
      </div>
    );
  }

  // Page transition variants for smooth animations
  const pageVariants = {
    initial: { 
      opacity: 0, 
      y: 8,
      scale: 0.99
    },
    animate: { 
      opacity: 1, 
      y: 0,
      scale: 1
    },
    exit: { 
      opacity: 0, 
      y: -8,
      scale: 0.99
    }
  };

  const pageTransition = {
    type: "tween",
    ease: [0.25, 0.46, 0.45, 0.94],
    duration: 0.3
  };
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={pageTransition}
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
          <Route path="/forum" component={Forum} />
          <Route path="/resources" component={Resources} />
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
          <a 
            href="#main-content" 
            className="skip-link"
            data-testid="link-skip-to-content"
          >
            Skip to main content
          </a>
          <div id="main-content" tabIndex={-1}>
            <Router />
          </div>
          <Toaster />
          <ScrollToTop />
          <RandomMotivation />
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

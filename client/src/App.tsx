import { Switch, Route, useLocation } from "wouter";
import { lazy, Suspense } from "react";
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
import NotFound from "@/pages/not-found";

const LiftOthers = lazy(() => import("@/pages/lift-others"));
const RealStruggle = lazy(() => import("@/pages/real-struggle"));
const Contact = lazy(() => import("@/pages/contact"));
const Tips = lazy(() => import("@/pages/tips"));
const TipsDepression = lazy(() => import("@/pages/tips-depression"));
const TipsAnxiety = lazy(() => import("@/pages/tips-anxiety"));
const TipsChronicMental = lazy(() => import("@/pages/tips-chronic"));
const TipsSystemicChallenges = lazy(() => import("@/pages/tips-systemic"));
const StartBuilding = lazy(() => import("@/pages/start-building"));
const Progress = lazy(() => import("@/pages/progress"));
const Quiz = lazy(() => import("@/pages/quiz"));
const Login = lazy(() => import("@/pages/login"));
const Signup = lazy(() => import("@/pages/signup"));
const Dashboard = lazy(() => import("@/pages/dashboard"));
const Forum = lazy(() => import("@/pages/forum"));
const Resources = lazy(() => import("@/pages/resources"));

function LazyFallback() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="loading-spinner rounded-full h-10 w-10 border-3 border-primary/20 border-t-primary"></div>
        <span className="text-muted-foreground text-sm">Loading...</span>
      </div>
    </div>
  );
}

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
        <Suspense fallback={<LazyFallback />}>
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
        </Suspense>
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

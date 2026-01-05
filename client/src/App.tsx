import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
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
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/progress" component={Progress} />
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
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

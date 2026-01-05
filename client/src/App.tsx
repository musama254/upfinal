import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import Dashboard from "@/pages/dashboard";
import LiftOthers from "@/pages/lift-others";
import RealStruggle from "@/pages/real-struggle";
import Contact from "@/pages/contact";
import Tips from "@/pages/tips";
import TipsDepression from "@/pages/tips-depression";
import TipsAnxiety from "@/pages/tips-anxiety";
import TipsChronicMental from "@/pages/tips-chronic";
import TipsSystemicChallenges from "@/pages/tips-systemic";
import StartBuilding from "@/pages/start-building";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/lift-others" component={LiftOthers} />
      <Route path="/real-struggle" component={RealStruggle} />
      <Route path="/contact" component={Contact} />
      <Route path="/tips" component={Tips} />
      <Route path="/tips-depression" component={TipsDepression} />
      <Route path="/tips-anxiety" component={TipsAnxiety} />
      <Route path="/tips-chronic" component={TipsChronicMental} />
      <Route path="/tips-systemic" component={TipsSystemicChallenges} />
      <Route path="/start-building" component={StartBuilding} />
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

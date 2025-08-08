import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import RiderMode from "@/pages/rider-mode";
import DriverMode from "@/pages/driver-mode";
import RideTracking from "@/pages/ride-tracking";
import TripComplete from "@/pages/trip-complete";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/rider" component={RiderMode} />
      <Route path="/driver" component={DriverMode} />
      <Route path="/ride/:rideId" component={RideTracking} />
      <Route path="/trip-complete/:rideId" component={TripComplete} />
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

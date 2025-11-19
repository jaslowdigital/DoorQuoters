import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import Home from "@/pages/Home";
import Services from "@/pages/Services";
import About from "@/pages/About";
import QuoteCalculator from "@/pages/QuoteCalculator";
import Contact from "@/pages/Contact";
import FAQ from "@/pages/FAQ";
import DoorsByMaterial from "@/pages/DoorsByMaterial";
import DoorsByDesign from "@/pages/DoorsByDesign";
import DoorTypes from "@/pages/DoorTypes";
import DoorDetail from "@/pages/DoorDetail";
import AboutDoors from "@/pages/AboutDoors";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import SiteMap from "@/pages/SiteMap";
import LocationDetail from "@/pages/LocationDetail";
import MontgomeryCounty from "@/pages/MontgomeryCounty";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services" component={Services} />
      <Route path="/about" component={About} />
      <Route path="/quote" component={QuoteCalculator} />
      <Route path="/contact" component={Contact} />
      <Route path="/faq" component={FAQ} />
      <Route path="/doors-by-material" component={DoorsByMaterial} />
      <Route path="/doors-by-design" component={DoorsByDesign} />
      <Route path="/door-types" component={DoorTypes} />
      <Route path="/doors/:id" component={DoorDetail} />
      <Route path="/about-doors" component={AboutDoors} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/terms-of-service" component={TermsOfService} />
      <Route path="/sitemap" component={SiteMap} />
      <Route path="/pennsylvania/montgomery-county" component={MontgomeryCounty} />
      <Route path="/pennsylvania/montgomery-county/:location" component={LocationDetail} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="flex flex-col min-h-screen">
          <Navigation />
          <main className="flex-1">
            <Router />
          </main>
          <Footer />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

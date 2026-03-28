import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import Registration from "./pages/Registration";
import CutoffExplorer from "./pages/CutoffExplorer";
import Predictor from "./pages/Predictor";
import Documents from "./pages/Documents";
import ImportantDates from "./pages/ImportantDates";
import Downloads from "./pages/Downloads";
import ImportantLinks from "./pages/ImportantLinks";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/cutoffs" element={<CutoffExplorer />} />
          <Route path="/predictor" element={<Predictor />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/dates" element={<ImportantDates />} />
          <Route path="/downloads" element={<Downloads />} />
          <Route path="/links" element={<ImportantLinks />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { GlobalMusicProvider } from "@/components/GlobalMusicPlayer";
import JourneyNavigation from "@/components/JourneyNavigation";

// Pages
import Landing from "./pages/Landing";
import CartoonJourney from "./pages/CartoonJourney";
import CakeCutting from "./pages/CakeCutting";
import LoveLetter from "./pages/LoveLetter";
import PhotoMemory from "./pages/PhotoMemory";
import PersonalityScanner from "./pages/PersonalityScanner";
import LoveMeter from "./pages/LoveMeter";
import MoodPicker from "./pages/MoodPicker";
import SecretMessage from "./pages/SecretMessage";
import GiftChooser from "./pages/GiftChooser";
import DigitalHug from "./pages/DigitalHug";
import GrandFinale from "./pages/GrandFinale";
import HeartbeatSync from "./pages/HeartbeatSync";
import BrothersPromise from "./pages/BrothersPromise";
import FutureVision from "./pages/FutureVision";
import MemoryLock from "./pages/MemoryLock";
import HeartfeltClosing from "./pages/HeartfeltClosing";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <GlobalMusicProvider>
          <JourneyNavigation />
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/journey" element={<CartoonJourney />} />
              <Route path="/cake" element={<CakeCutting />} />
              <Route path="/letter" element={<LoveLetter />} />
              <Route path="/memories" element={<PhotoMemory />} />
              <Route path="/scanner" element={<PersonalityScanner />} />
              <Route path="/love-meter" element={<LoveMeter />} />
              <Route path="/mood" element={<MoodPicker />} />
              <Route path="/secret" element={<SecretMessage />} />
              <Route path="/heartbeat" element={<HeartbeatSync />} />
              <Route path="/promise" element={<BrothersPromise />} />
              <Route path="/vision" element={<FutureVision />} />
              <Route path="/memory-lock" element={<MemoryLock />} />
              <Route path="/gifts" element={<GiftChooser />} />
              <Route path="/hug" element={<DigitalHug />} />
              <Route path="/closing" element={<HeartfeltClosing />} />
              <Route path="/finale" element={<GrandFinale />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </GlobalMusicProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

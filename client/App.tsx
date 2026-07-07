import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UserProvider } from "./contexts/UserContext";
import { UpgradeProvider } from "./contexts/UpgradeContext";
import { UpgradeModal } from "./components/UpgradeModal";
import Index from "./pages/Index";
import Live from "./pages/Live";
import Results from "./pages/Results";
import Leaderboard from "./pages/Leaderboard";
import Statistics from "./pages/Statistics";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

export const App = () => (
  <QueryClientProvider client={queryClient}>
    <UserProvider>
      <UpgradeProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <UpgradeModal />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/live" element={<Live />} />
              <Route path="/results" element={<Results />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/stats" element={<Statistics />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </UpgradeProvider>
    </UserProvider>
  </QueryClientProvider>
);

let root: ReturnType<typeof createRoot> | null = null;
const rootElement = document.getElementById("root");

if (rootElement) {
  if (!root) {
    root = createRoot(rootElement);
  }
  root.render(<App />);
}

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    if (root) {
      root.unmount();
      root = null;
    }
  });
}

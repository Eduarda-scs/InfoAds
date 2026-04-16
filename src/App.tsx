import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "@/components/app/AppLayout";
import Dashboard from "@/pages/app/Dashboard";
import Campanhas from "@/pages/app/Campanhas";
import CampaignDetails from "@/pages/app/CampaignDetails";
import TrafegoSite from "@/pages/app/TrafegoSite";
import Configuracoes from "@/pages/app/Configuracoes";
import CreateCampaign from "@/pages/app/CreateCampaign";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/app" replace />} />
          <Route path="/app" element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="campanhas" element={<Campanhas />} />
            <Route path="campanha/:id" element={<CampaignDetails />} />
            <Route path="criar-campanha/:platform" element={<CreateCampaign />} />
            <Route path="trafego" element={<TrafegoSite />} />
            <Route path="configuracoes" element={<Configuracoes />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

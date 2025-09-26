import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import Dashboard from "./pages/Dashboard";
import Clientes from "./pages/Clientes";
import Imoveis from "./pages/Imoveis";
import ImovelDetalhes from "./pages/ImovelDetalhes";
import MapaDemanda from "./pages/MapaDemanda";
import Segmentacao from "./pages/Segmentacao";
import Previsoes from "./pages/Previsoes";
import Analises from "./pages/Analises";
import Relatorios from "./pages/Relatorios";
import NotFound from "./pages/NotFound";
import { ThemeProvider } from "next-themes"; // Importando ThemeProvider

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="light" attribute="class"> {/* Adicionado ThemeProvider */}
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <SidebarProvider>
            <div className="min-h-screen flex w-full bg-background"> {/* Alterado bg-white para bg-background */}
              <AppSidebar />
              <SidebarInset className="bg-background"> {/* Alterado bg-white para bg-background */}
                <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 px-4">
                  <SidebarTrigger />
                  <div className="flex-1" />
                </header>
                <main className="flex-1 p-6 bg-background"> {/* Alterado bg-white para bg-background */}
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/clientes" element={<Clientes />} />
                    <Route path="/imoveis" element={<Imoveis />} />
                    <Route path="/imovel/:id" element={<ImovelDetalhes />} />
                    <Route path="/mapa" element={<MapaDemanda />} />
                    <Route path="/segmentos" element={<Segmentacao />} />
                    <Route path="/previsoes" element={<Previsoes />} />
                    <Route path="/analises" element={<Analises />} />
                    <Route path="/relatorios" element={<Relatorios />} />
                    {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </main>
              </SidebarInset>
            </div>
          </SidebarProvider>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider> {/* Fechando ThemeProvider */}
  </QueryClientProvider>
);

export default App;
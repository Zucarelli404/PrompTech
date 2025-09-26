import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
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
import ApiPage from "./pages/ApiPage";
import Configuracoes from "./pages/Configuracoes";
import CompanyManagement from "./pages/CompanyManagement";
import UserManagement from "./pages/UserManagement";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import { SessionProvider, useSession } from "./context/SessionContext";
import { AdminProtectedRoute } from "@/components/auth/AdminProtectedRoute";
import { Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next"; // Importar useTranslation

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { t } = useTranslation('common'); // Inicializar useTranslation
  const { session, isLoading } = useSession();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen w-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">{t("loading_session")}</p>
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

const AppContent = () => {
  const { session, isLoading } = useSession();
  const { t } = useTranslation('common'); // Inicializar useTranslation

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen w-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">{t("loading_session")}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex w-full bg-background">
      {session && <AppSidebar />}
      <SidebarInset className="bg-background">
        {session && (
          <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 px-4">
            <SidebarTrigger />
            <div className="flex-1" />
          </header>
        )}
        <main className="flex-1 p-6 bg-background">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/clientes"
              element={
                <ProtectedRoute>
                  <Clientes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/imoveis"
              element={
                <ProtectedRoute>
                  <Imoveis />
                </ProtectedRoute>
              }
            />
            <Route
              path="/imovel/:id"
              element={
                <ProtectedRoute>
                  <ImovelDetalhes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/mapa"
              element={
                <ProtectedRoute>
                  <MapaDemanda />
                </ProtectedRoute>
              }
            />
            <Route
              path="/segmentos"
              element={
                <ProtectedRoute>
                  <Segmentacao />
                </ProtectedRoute>
              }
            />
            <Route
              path="/previsoes"
              element={
                <ProtectedRoute>
                  <Previsoes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/analises"
              element={
                <ProtectedRoute>
                  <Analises />
                </ProtectedRoute>
              }
            />
            <Route
              path="/relatorios"
              element={
                <AdminProtectedRoute requiredRole="admin">
                  <Relatorios />
                </AdminProtectedRoute>
              }
            />
            <Route
              path="/api"
              element={
                <AdminProtectedRoute requiredRole="admin">
                  <ApiPage />
                </AdminProtectedRoute>
              }
            />
            <Route
              path="/configuracoes"
              element={
                <AdminProtectedRoute requiredRole="admin">
                  <Configuracoes />
                </AdminProtectedRoute>
              }
            />
            <Route
              path="/companies"
              element={
                <AdminProtectedRoute requiredRole="superadmin">
                  <CompanyManagement />
                </AdminProtectedRoute>
              }
            />
            <Route
              path="/users"
              element={
                <AdminProtectedRoute requiredRole="admin">
                  <UserManagement />
                </AdminProtectedRoute>
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </SidebarInset>
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <BrowserRouter>
        <SessionProvider>
          <SidebarProvider>
            <AppContent />
          </SidebarProvider>
        </SessionProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
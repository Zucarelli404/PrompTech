import { NavLink } from "react-router-dom";
import {
  Home,
  Users,
  BarChart3,
  FileText,
  Settings,
  MapPin,
  Target,
  TrendingUp,
  Building2,
  Code,
  LogOut,
  UserCog,
  ShieldCheck, 
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { useSession } from "@/context/SessionContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { CompanySwitcher } from "@/components/layout/CompanySwitcher"; // Importando o CompanySwitcher

const navigationItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: Home,
    description: "Visão geral dos indicadores",
  },
  {
    title: "Clientes",
    url: "/clientes",
    icon: Users,
    description: "Gestão de leads e clientes",
  },
  {
    title: "Imóveis",
    url: "/imoveis",
    icon: Building2,
    description: "Catálogo de propriedades",
  },
  {
    title: "Análises",
    url: "/analises",
    icon: BarChart3,
    description: "Relatórios avançados",
  },
];

const toolsItems = [
  {
    title: "Mapa de Demanda",
    url: "/mapa",
    icon: MapPin,
    description: "Visualização geográfica",
  },
  {
    title: "Segmentação",
    url: "/segmentos",
    icon: Target,
    description: "Análise de público",
  },
  {
    title: "Previsões",
    url: "/previsoes",
    icon: TrendingUp,
    description: "Modelos preditivos",
  },
];

const systemItems = [ // Renomeado para systemItems
  {
    title: "Relatórios",
    url: "/relatorios",
    icon: FileText,
    description: "Exportar dados",
  },
  {
    title: "API",
    url: "/api",
    icon: Code,
    description: "Documentação e gerenciamento da API",
  },
  {
    title: "Configurações",
    url: "/configuracoes",
    icon: Settings,
    description: "Ajustes do sistema",
  },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const { session, profile } = useSession();

  const getNavClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "bg-primary-light/20 text-primary font-medium border-r-2 border-primary"
      : "text-foreground hover:bg-muted/70 hover:text-foreground";

  const handleLogout = async () => {
    await supabase.auth.signOut();
    // O redirecionamento será tratado pelo SessionProvider e ProtectedRoute
  };

  if (!session) {
    return null; // Não renderiza o sidebar se não houver sessão
  }

  const isSuperadmin = profile?.role === 'superadmin';
  const isAdmin = profile?.role === 'admin' || isSuperadmin; // Um superadmin também é um admin

  return (
    <Sidebar className="border-r border-border/50 bg-background">
      <SidebarHeader className="border-b border-border/50 p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Building2 className="h-4 w-4 text-primary-foreground" />
          </div>
          {state !== "collapsed" && (
            <div>
              <h1 className="text-lg font-semibold text-foreground">PropTech</h1>
              <p className="text-xs text-muted-foreground">Dashboard CRM</p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Principal</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.description}>
                    <NavLink to={item.url} className={getNavClass}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Ferramentas</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {toolsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.description}>
                    <NavLink to={item.url} className={getNavClass}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {isAdmin && ( // Renderiza a seção "Sistema" apenas para admins e superadmins
          <SidebarGroup>
            <SidebarGroupLabel>Sistema</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {systemItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild tooltip={item.description}>
                      <NavLink to={item.url} className={getNavClass}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {isSuperadmin && (
          <SidebarGroup>
            <SidebarGroupLabel className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" />
              Administração
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <CompanySwitcher /> {/* Adicionando o CompanySwitcher aqui */}
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Gerenciar empresas">
                    <NavLink to="/companies" className={getNavClass}>
                      <Building2 className="h-4 w-4" />
                      <span>Gerenciar Empresas</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Gerenciar usuários">
                    <NavLink to="/users" className={getNavClass}>
                      <UserCog className="h-4 w-4" />
                      <span>Gerenciar Usuários</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="border-t border-border/50 p-4">
        <Button 
          variant="ghost" 
          className="w-full justify-start text-foreground hover:bg-muted/70 hover:text-foreground"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4 mr-2" />
          {state !== "collapsed" && <span>Sair</span>}
        </Button>
        {state !== "collapsed" && (
          <div className="text-xs text-muted-foreground mt-4">
            © 2024 PropTech Dashboard
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
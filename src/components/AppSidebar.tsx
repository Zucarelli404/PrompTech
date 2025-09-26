import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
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
import { ThemeToggle } from "@/components/ui/ThemeToggle"; // Importando ThemeToggle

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

const settingsItems = [
  {
    title: "Relatórios",
    url: "/relatorios",
    icon: FileText,
    description: "Exportar dados",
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
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => currentPath === path;
  const getNavClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "bg-primary-light/20 text-primary font-medium border-r-2 border-primary" // Alterado para usar cores da paleta primary
      : "text-foreground hover:bg-muted/70 hover:text-foreground"; // Hover mais sutil

  return (
    <Sidebar className="border-r border-border/50 bg-background"> {/* Alterado bg-white para bg-background */}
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

        <SidebarGroup>
          <SidebarGroupLabel>Sistema</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {settingsItems.map((item) => (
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
      </SidebarContent>

      <SidebarFooter className="border-t border-border/50 p-4">
        <ThemeToggle /> {/* Adicionado o ThemeToggle aqui */}
        {state !== "collapsed" && (
          <div className="text-xs text-muted-foreground mt-4">
            © 2024 PropTech Dashboard
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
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
import { CompanySwitcher } from "@/components/layout/CompanySwitcher";
import { useTranslation } from "react-i18next"; // Importar useTranslation

const navigationItems = [
  {
    titleKey: "dashboard",
    url: "/",
    icon: Home,
    descriptionKey: "overview_indicators",
  },
  {
    titleKey: "clients",
    url: "/clientes",
    icon: Users,
    descriptionKey: "lead_client_management",
  },
  {
    titleKey: "properties",
    url: "/imoveis",
    icon: Building2,
    descriptionKey: "property_catalog",
  },
  {
    titleKey: "analytics",
    url: "/analises",
    icon: BarChart3,
    descriptionKey: "advanced_reports",
  },
];

const toolsItems = [
  {
    titleKey: "demand_map",
    url: "/mapa",
    icon: MapPin,
    descriptionKey: "geographical_visualization",
  },
  {
    titleKey: "segmentation",
    url: "/segmentos",
    icon: Target,
    descriptionKey: "audience_analysis",
  },
  {
    titleKey: "forecasts",
    url: "/previsoes",
    icon: TrendingUp,
    descriptionKey: "predictive_models",
  },
];

const systemItems = [
  {
    titleKey: "reports",
    url: "/relatorios",
    icon: FileText,
    descriptionKey: "export_data",
  },
  {
    titleKey: "api",
    url: "/api",
    icon: Code,
    descriptionKey: "api_docs_management",
  },
  {
    titleKey: "settings",
    url: "/configuracoes",
    icon: Settings,
    descriptionKey: "system_settings",
  },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const { session, profile } = useSession();
  const { t } = useTranslation('common'); // Inicializar useTranslation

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
              <p className="text-xs text-muted-foreground">{t("dashboard_crm")}</p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{t("common:main")}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.titleKey}>
                  <SidebarMenuButton asChild tooltip={t(item.descriptionKey)}>
                    <NavLink to={item.url} className={getNavClass}>
                      <item.icon className="h-4 w-4" />
                      <span>{t(item.titleKey)}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>{t("common:tools")}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {toolsItems.map((item) => (
                <SidebarMenuItem key={item.titleKey}>
                  <SidebarMenuButton asChild tooltip={t(item.descriptionKey)}>
                    <NavLink to={item.url} className={getNavClass}>
                      <item.icon className="h-4 w-4" />
                      <span>{t(item.titleKey)}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {isAdmin && (
          <SidebarGroup>
            <SidebarGroupLabel>{t("common:system")}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {systemItems.map((item) => (
                  <SidebarMenuItem key={item.titleKey}>
                    <SidebarMenuButton asChild tooltip={t(item.descriptionKey)}>
                      <NavLink to={item.url} className={getNavClass}>
                        <item.icon className="h-4 w-4" />
                        <span>{t(item.titleKey)}</span>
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
              {t("administration")}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <CompanySwitcher />
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip={t("manage_companies")}>
                    <NavLink to="/companies" className={getNavClass}>
                      <Building2 className="h-4 w-4" />
                      <span>{t("manage_companies")}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip={t("manage_users")}>
                    <NavLink to="/users" className={getNavClass}>
                      <UserCog className="h-4 w-4" />
                      <span>{t("manage_users")}</span>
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
          {state !== "collapsed" && <span>{t("logout")}</span>}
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
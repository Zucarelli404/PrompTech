import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code, ExternalLink, BookOpen, ChevronRight, Settings, CheckCircle } from "lucide-react";
import { useTranslation } from "react-i18next"; // Importar useTranslation

export default function ApiPage() {
  const { t } = useTranslation('common'); // Inicializar useTranslation
  const supabaseProjectId = "kuklwvzchylgjoodktfn";

  const openExternalLink = (url: string) => {
    window.open(url, "_blank");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{t("api_page")}</h1>
          <p className="text-muted-foreground mt-2">
            {t("manage_explore_api_features")}
          </p>
        </div>
        <Button 
          className="flex items-center gap-2"
          onClick={() => openExternalLink("https://supabase.com/docs/reference/javascript")}
        >
          <ExternalLink className="h-4 w-4" />
          {t("api_documentation")}
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="h-5 w-5" />
              {t("available_endpoints")}
            </CardTitle>
            <CardDescription>
              {t("explore_resources")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {t("explore_resources")}
            </p>
            <Button 
              variant="link" 
              className="px-0 mt-2"
              onClick={() => openExternalLink("https://supabase.com/docs/reference/javascript")}
            >
              {t("view_endpoints")} <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              {t("integration_guide")}
            </CardTitle>
            <CardDescription>
              {t("step_by_step_integrate_app")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {t("step_by_step_integrate_app")}
            </p>
            <Button 
              variant="link" 
              className="px-0 mt-2"
              onClick={() => openExternalLink("https://supabase.com/docs/guides/client-libraries")}
            >
              {t("read_guide")} <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              {t("api_keys")}
            </CardTitle>
            <CardDescription>
              {t("manage_access_permissions")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {t("manage_access_permissions")}
            </p>
            <Button 
              variant="link" 
              className="px-0 mt-2"
              onClick={() => openExternalLink(`https://app.supabase.com/project/${supabaseProjectId}/settings/api`)}
            >
              {t("manage_keys")} <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t("api_status")}</CardTitle>
          <CardDescription>
            {t("monitor_availability_performance")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-success">
              <CheckCircle className="h-5 w-5" />
              <span className="font-medium">{t("all_services_operational")}</span>
            </div>
            <span className="text-sm text-muted-foreground">{t("last_updated")}</span>
          </div>
          <Button 
            variant="link" 
            className="px-0 mt-4"
            onClick={() => openExternalLink("https://status.supabase.com/")}
          >
            {t("view_status_page")} <ExternalLink className="h-4 w-4 ml-1" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
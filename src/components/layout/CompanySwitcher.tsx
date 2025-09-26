import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCompanies } from "@/hooks/use-companies";
import { useSession } from "@/context/SessionContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { Building2, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next"; // Importar useTranslation

export function CompanySwitcher() {
  const { t } = useTranslation('common'); // Inicializar useTranslation
  const { user, profile, companyId, isLoading: isLoadingSession } = useSession();
  const { data: companies, isLoading: isLoadingCompanies, isError: isErrorCompanies } = useCompanies();
  const queryClient = useQueryClient();

  const isSuperadmin = profile?.role === 'superadmin';
  const isLoading = isLoadingSession || isLoadingCompanies;

  const handleCompanyChange = async (newCompanyId: string) => {
    if (!user || !isSuperadmin) {
      toast.error(t("only_superadmins_can_switch_companies"));
      return;
    }

    const companyToUpdate = newCompanyId === "null" ? null : newCompanyId;

    try {
      const { error } = await supabase
        .from("profiles")
        .update({ company_id: companyToUpdate })
        .eq("id", user.id);

      if (error) {
        throw error;
      }

      toast.success(t("company_switched_successfully", { name: companies?.find(c => c.id === companyToUpdate)?.name || t("no_company") }));
      queryClient.invalidateQueries({ queryKey: ['profile', user.id] });
      queryClient.invalidateQueries({ queryKey: ['companies'] });
      queryClient.invalidateQueries({ queryKey: ['imoveis'] });
      queryClient.invalidateQueries({ queryKey: ['clientes'] });
      queryClient.invalidateQueries({ queryKey: ['segmentos'] });
      queryClient.invalidateQueries({ queryKey: ['alertas'] });
      queryClient.invalidateQueries({ queryKey: ['relatorios'] });
      queryClient.invalidateQueries({ queryKey: ['estatisticas_gerais_demanda'] });
      queryClient.invalidateQueries({ queryKey: ['insights_mercado'] });
      queryClient.invalidateQueries({ queryKey: ['regioes_demanda'] });
      queryClient.invalidateQueries({ queryKey: ['funil_conversao_metricas'] });
      queryClient.invalidateQueries({ queryKey: ['performance_imoveis_tipo'] });
      queryClient.invalidateQueries({ queryKey: ['company'] });
    } catch (error: any) {
      toast.error(t("error_switching_company", { message: error.message }));
    }
  };

  if (!isSuperadmin) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-2 text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin mr-2" />
        {t("loading_companies")}
      </div>
    );
  }

  if (isErrorCompanies) {
    return (
      <div className="flex items-center justify-center p-2 text-destructive text-sm">
        <Building2 className="h-4 w-4 mr-2" />
        {t("error_loading_companies")}
      </div>
    );
  }

  return (
    <div className="p-4 border-t border-border/50">
      <p className="text-xs text-muted-foreground mb-2">{t("active_company")}:</p>
      <Select value={companyId || "null"} onValueChange={handleCompanyChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder={t("select_company")} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="null">{t("no_company")}</SelectItem>
          {(companies || []).map((comp) => (
            <SelectItem key={comp.id} value={comp.id}>
              {comp.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCompanies } from "@/hooks/use-companies";
import { useSession } from "@/context/SessionContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { Building2, Loader2 } from "lucide-react";

export function CompanySwitcher() {
  const { user, profile, companyId, isLoading: isLoadingSession } = useSession();
  const { data: companies, isLoading: isLoadingCompanies, isError: isErrorCompanies } = useCompanies();
  const queryClient = useQueryClient();

  const isSuperadmin = profile?.role === 'superadmin';
  const isLoading = isLoadingSession || isLoadingCompanies;

  const handleCompanyChange = async (newCompanyId: string) => {
    if (!user || !isSuperadmin) {
      toast.error("Apenas superadministradores podem trocar de empresa.");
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

      toast.success(`Empresa alterada para ${companies?.find(c => c.id === companyToUpdate)?.name || 'Nenhuma Empresa'}.`);
      queryClient.invalidateQueries({ queryKey: ['profile', user.id] }); // Invalida o perfil para recarregar o company_id
      queryClient.invalidateQueries({ queryKey: ['companies'] }); // Invalida companies caso haja alguma mudança
      queryClient.invalidateQueries({ queryKey: ['imoveis'] }); // Invalida dados dependentes da empresa
      queryClient.invalidateQueries({ queryKey: ['clientes'] });
      queryClient.invalidateQueries({ queryKey: ['segmentos'] });
      queryClient.invalidateQueries({ queryKey: ['alertas'] });
      queryClient.invalidateQueries({ queryKey: ['relatorios'] });
      queryClient.invalidateQueries({ queryKey: ['estatisticas_gerais_demanda'] });
      queryClient.invalidateQueries({ queryKey: ['insights_mercado'] });
      queryClient.invalidateQueries({ queryKey: ['regioes_demanda'] });
      queryClient.invalidateQueries({ queryKey: ['funil_conversao_metricas'] });
      queryClient.invalidateQueries({ queryKey: ['performance_imoveis_tipo'] });
      queryClient.invalidateQueries({ queryKey: ['company'] }); // Invalida a empresa atual
    } catch (error: any) {
      toast.error(`Erro ao trocar de empresa: ${error.message}`);
    }
  };

  if (!isSuperadmin) {
    return null; // Não renderiza se não for superadministrador
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-2 text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin mr-2" />
        Carregando empresas...
      </div>
    );
  }

  if (isErrorCompanies) {
    return (
      <div className="flex items-center justify-center p-2 text-destructive text-sm">
        <Building2 className="h-4 w-4 mr-2" />
        Erro ao carregar empresas
      </div>
    );
  }

  return (
    <div className="p-4 border-t border-border/50">
      <p className="text-xs text-muted-foreground mb-2">Empresa Ativa:</p>
      <Select value={companyId || "null"} onValueChange={handleCompanyChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Selecionar Empresa" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="null">Nenhuma Empresa</SelectItem>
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
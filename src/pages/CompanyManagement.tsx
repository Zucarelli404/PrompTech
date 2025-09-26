import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Building2, Loader2, AlertTriangle, Save } from "lucide-react";
import { useCompanies } from "@/hooks/use-companies";
import { useSession } from "@/context/SessionContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next"; // Importar useTranslation

export default function CompanyManagement() {
  const { t } = useTranslation('common'); // Inicializar useTranslation
  const { profile, isLoading: isLoadingSession } = useSession();
  const { data: companies, isLoading: isLoadingCompanies, isError: isErrorCompanies, error: errorCompanies } = useCompanies();
  const queryClient = useQueryClient();

  const [newCompanyName, setNewCompanyName] = useState("");
  const [isCreatingCompany, setIsCreatingCompany] = useState(false);

  const isSuperadmin = profile?.role === 'superadmin';
  const isLoading = isLoadingSession || isLoadingCompanies;

  const handleCreateCompany = async () => {
    if (!newCompanyName.trim()) {
      toast.error(t("company_name_cannot_be_empty"));
      return;
    }
    setIsCreatingCompany(true);
    try {
      const { data, error } = await supabase
        .from("companies")
        .insert({ name: newCompanyName })
        .select()
        .single();

      if (error) {
        throw error;
      }

      toast.success(t("company_created_successfully", { name: data.name }));
      setNewCompanyName("");
      queryClient.invalidateQueries({ queryKey: ['companies'] });
    } catch (error: any) {
      toast.error(t("error_creating_company", { message: error.message }));
    } finally {
      setIsCreatingCompany(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">{t("loading_company_management")}</p>
      </div>
    );
  }

  if (!isSuperadmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <AlertTriangle className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold mb-2">{t("access_denied")}</h2>
        <p className="text-muted-foreground mb-4">
          {t("not_authorized_superadmin")}
        </p>
      </div>
    );
  }

  if (isErrorCompanies) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <Building2 className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold mb-2">{t("error_loading_companies")}</h2>
        <p className="text-muted-foreground mb-4">{errorCompanies?.message || t("unexpected_error_occurred")}</p>
        <Button onClick={() => queryClient.invalidateQueries({ queryKey: ['companies'] })}>{t("try_again")}</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{t("company_management_page")}</h1>
          <p className="text-muted-foreground mt-2">
            {t("create_view_registered_companies")}
          </p>
        </div>
      </div>

      {/* Criar Nova Empresa */}
      <Card className="transition-all duration-200 hover:scale-[1.005]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            {t("create_new_company")}
          </CardTitle>
          <CardDescription>
            {t("add_new_company_to_system")}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="newCompanyName">{t("company_name")}</Label>
            <Input
              id="newCompanyName"
              value={newCompanyName}
              onChange={(e) => setNewCompanyName(e.target.value)}
              placeholder="Ex: Imobiliária Alpha"
              disabled={isCreatingCompany}
            />
          </div>
          <Button onClick={handleCreateCompany} className="w-full" disabled={isCreatingCompany}>
            {isCreatingCompany ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            {isCreatingCompany ? t("creating") : t("create_company")}
          </Button>
        </CardContent>
      </Card>

      {/* Lista de Empresas */}
      <Card className="transition-all duration-200 hover:scale-[1.005]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            {t("registered_companies")}
          </CardTitle>
          <CardDescription>
            {t("list_all_companies_in_system")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {companies && companies.length > 0 ? (
            <div className="space-y-4">
              {companies.map((companyItem) => (
                <div key={companyItem.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="space-y-1">
                    <h3 className="font-semibold">{companyItem.name}</h3>
                    <p className="text-sm text-muted-foreground">ID: {companyItem.id}</p>
                  </div>
                  <Button variant="outline" size="sm">{t("details")}</Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">{t("no_companies_found")}</h3>
              <p className="text-muted-foreground">
                {t("create_your_first_company_above")}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
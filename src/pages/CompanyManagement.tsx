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

export default function CompanyManagement() {
  const { profile, isLoading: isLoadingSession } = useSession();
  const { data: companies, isLoading: isLoadingCompanies, isError: isErrorCompanies, error: errorCompanies } = useCompanies();
  const queryClient = useQueryClient();

  const [newCompanyName, setNewCompanyName] = useState("");
  const [isCreatingCompany, setIsCreatingCompany] = useState(false);

  const isSuperadmin = profile?.role === 'superadmin';
  const isLoading = isLoadingSession || isLoadingCompanies;

  const handleCreateCompany = async () => {
    if (!newCompanyName.trim()) {
      toast.error("O nome da empresa não pode ser vazio.");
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

      toast.success(`Empresa "${data.name}" criada com sucesso!`);
      setNewCompanyName("");
      queryClient.invalidateQueries({ queryKey: ['companies'] });
    } catch (error: any) {
      toast.error(`Erro ao criar empresa: ${error.message}`);
    } finally {
      setIsCreatingCompany(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">Carregando gerenciamento de empresas...</p>
      </div>
    );
  }

  if (!isSuperadmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <AlertTriangle className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold mb-2">Acesso Negado</h2>
        <p className="text-muted-foreground mb-4">
          Você não tem permissão para acessar esta página. Apenas superadministradores podem gerenciar empresas.
        </p>
      </div>
    );
  }

  if (isErrorCompanies) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <Building2 className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold mb-2">Erro ao carregar empresas</h2>
        <p className="text-muted-foreground mb-4">{errorCompanies?.message || "Ocorreu um erro inesperado."}</p>
        <Button onClick={() => queryClient.invalidateQueries({ queryKey: ['companies'] })}>Tentar novamente</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gerenciamento de Empresas</h1>
          <p className="text-muted-foreground mt-2">
            Crie e visualize as empresas cadastradas no sistema.
          </p>
        </div>
      </div>

      {/* Criar Nova Empresa */}
      <Card className="transition-all duration-200 hover:scale-[1.005]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Criar Nova Empresa
          </CardTitle>
          <CardDescription>
            Adicione uma nova empresa ao sistema.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="newCompanyName">Nome da Empresa</Label>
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
            {isCreatingCompany ? "Criando..." : "Criar Empresa"}
          </Button>
        </CardContent>
      </Card>

      {/* Lista de Empresas */}
      <Card className="transition-all duration-200 hover:scale-[1.005]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Empresas Cadastradas
          </CardTitle>
          <CardDescription>
            Lista de todas as empresas no sistema.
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
                  {/* Futuras ações como editar/deletar/gerenciar usuários */}
                  <Button variant="outline" size="sm">Detalhes</Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Nenhuma empresa encontrada</h3>
              <p className="text-muted-foreground">
                Crie sua primeira empresa acima.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  User,
  Building2,
  Loader2,
  AlertTriangle,
  Mail,
  Edit,
  XCircle,
  CheckCircle
} from "lucide-react";
import { useSession } from "@/context/SessionContext";
import { useProfiles } from "@/hooks/use-profiles";
import { useCompanies } from "@/hooks/use-companies";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { Profile } from "@/types/profile";

export default function UserManagement() {
  const { profile: currentUserProfile, isLoading: isLoadingSession } = useSession();
  const { data: users, isLoading: isLoadingUsers, isError: isErrorUsers, error: errorUsers } = useProfiles();
  const { data: companies, isLoading: isLoadingCompanies, isError: isErrorCompanies, error: errorCompanies } = useCompanies();
  const queryClient = useQueryClient();

  const [editingUser, setEditingUser] = useState<Profile | null>(null);
  const [selectedRole, setSelectedRole] = useState<Profile['role'] | undefined>(undefined);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | undefined>(undefined);
  const [isSaving, setIsSaving] = useState(false);

  const isSuperadmin = currentUserProfile?.role === 'superadmin';
  const isLoading = isLoadingSession || isLoadingUsers || isLoadingCompanies;
  const anyError = isErrorUsers || isErrorCompanies;
  const errorMessage = errorUsers?.message || errorCompanies?.message || "Ocorreu um erro inesperado.";

  useEffect(() => {
    if (editingUser) {
      setSelectedRole(editingUser.role);
      setSelectedCompanyId(editingUser.company_id);
    }
  }, [editingUser]);

  const handleEditClick = (userProfile: Profile) => {
    setEditingUser(userProfile);
  };

  const handleCancelEdit = () => {
    setEditingUser(null);
    setSelectedRole(undefined);
    setSelectedCompanyId(undefined);
  };

  const handleSaveUser = async () => {
    if (!editingUser) return;

    setIsSaving(true);
    try {
      const { error } = await supabase
        .from("profiles")
        .update({ 
          role: selectedRole, 
          company_id: selectedCompanyId === "null" ? null : selectedCompanyId 
        })
        .eq("id", editingUser.id);

      if (error) {
        throw error;
      }

      toast.success("Perfil do usuário atualizado com sucesso!");
      queryClient.invalidateQueries({ queryKey: ['profiles'] });
      setEditingUser(null);
    } catch (error: any) {
      toast.error(`Erro ao atualizar perfil: ${error.message}`);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">Carregando gerenciamento de usuários...</p>
      </div>
    );
  }

  if (!isSuperadmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <AlertTriangle className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold mb-2">Acesso Negado</h2>
        <p className="text-muted-foreground mb-4">
          Você não tem permissão para acessar esta página. Apenas superadministradores podem gerenciar usuários.
        </p>
      </div>
    );
  }

  if (anyError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <Building2 className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold mb-2">Erro ao carregar dados</h2>
        <p className="text-muted-foreground mb-4">{errorMessage}</p>
        <Button onClick={() => queryClient.invalidateQueries()}>Tentar novamente</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gerenciamento de Usuários</h1>
          <p className="text-muted-foreground mt-2">
            Visualize e gerencie os perfis de todos os usuários do sistema.
          </p>
        </div>
      </div>

      <Card className="transition-all duration-200 hover:scale-[1.005]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Perfis de Usuários
          </CardTitle>
          <CardDescription>
            Lista de todos os usuários e suas informações de perfil.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {users && users.length > 0 ? (
            <div className="space-y-4">
              {users.map((userProfile) => (
                <div key={userProfile.id} className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-4 flex-1">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={userProfile.avatar_url || "/placeholder.svg"} alt={userProfile.first_name || "User"} />
                      <AvatarFallback>
                        {userProfile.first_name ? userProfile.first_name[0] : ""}{userProfile.last_name ? userProfile.last_name[0] : ""}
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                      <h3 className="font-semibold">{userProfile.first_name} {userProfile.last_name}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {userProfile.id} {/* Exibindo o ID do usuário para referência */}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Papel: <span className="font-medium capitalize">{userProfile.role || 'user'}</span>
                      </p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Building2 className="h-3 w-3" />
                        Empresa: <span className="font-medium">{companies?.find(c => c.id === userProfile.company_id)?.name || 'N/A'}</span>
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0">
                    {editingUser?.id === userProfile.id ? (
                      <div className="flex flex-col sm:flex-row gap-2">
                        <Select value={selectedRole} onValueChange={(value) => setSelectedRole(value as Profile['role'])}>
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Selecionar Papel" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="user">Usuário</SelectItem>
                            <SelectItem value="admin">Administrador</SelectItem>
                            <SelectItem value="superadmin">Superadministrador</SelectItem>
                          </SelectContent>
                        </Select>
                        <Select value={selectedCompanyId || "null"} onValueChange={(value) => setSelectedCompanyId(value)}>
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Selecionar Empresa" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="null">Nenhuma Empresa</SelectItem>
                            {(companies || []).map(companyItem => (
                              <SelectItem key={companyItem.id} value={companyItem.id}>
                                {companyItem.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Button size="sm" onClick={handleSaveUser} disabled={isSaving}>
                          {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle className="h-4 w-4" />}
                          <span className="ml-2">Salvar</span>
                        </Button>
                        <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                          <XCircle className="h-4 w-4" />
                          <span className="ml-2">Cancelar</span>
                        </Button>
                      </div>
                    ) : (
                      <Button size="sm" variant="outline" onClick={() => handleEditClick(userProfile)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Editar
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Nenhum usuário encontrado</h3>
              <p className="text-muted-foreground">
                Não há perfis de usuário para exibir.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
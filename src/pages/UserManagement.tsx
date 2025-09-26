import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  User,
  Building2,
  Loader2,
  AlertTriangle,
  Mail,
  Edit,
  XCircle,
  CheckCircle,
  Plus,
} from "lucide-react";
import { useSession } from "@/context/SessionContext";
import { useProfiles } from "@/hooks/use-profiles";
import { useCompanies } from "@/hooks/use-companies";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { Profile } from "@/types/profile";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useTranslation } from "react-i18next"; // Importar useTranslation

// Schema de validação para o novo usuário
const newUserSchema = z.object({
  first_name: z.string().min(1, "Primeiro nome é obrigatório"),
  last_name: z.string().min(1, "Sobrenome é obrigatório"),
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "A senha deve ter no mínimo 6 caracteres"),
  role: z.enum(["user", "admin", "superadmin"], {
    required_error: "O papel é obrigatório",
  }),
  company_id: z.string().optional().nullable(),
});

export default function UserManagement() {
  const { t } = useTranslation('common'); // Inicializar useTranslation
  const { profile: currentUserProfile, isLoading: isLoadingSession } = useSession();
  const { data: users, isLoading: isLoadingUsers, isError: isErrorUsers, error: errorUsers } = useProfiles();
  const { data: companies, isLoading: isLoadingCompanies, isError: isErrorCompanies, error: errorCompanies } = useCompanies();
  const queryClient = useQueryClient();

  const [editingUser, setEditingUser] = useState<Profile | null>(null);
  const [selectedRole, setSelectedRole] = useState<Profile['role'] | undefined>(undefined);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | undefined>(undefined);
  const [isSaving, setIsSaving] = useState(false);
  const [isAddUserDialogOpen, setIsAddUserDialogOpen] = useState(false);

  const isSuperadmin = currentUserProfile?.role === 'superadmin';
  const isLoading = isLoadingSession || isLoadingUsers || isLoadingCompanies;
  const anyError = isErrorUsers || isErrorCompanies;
  const errorMessage = errorUsers?.message || errorCompanies?.message || t("unexpected_error_occurred");

  const form = useForm<z.infer<typeof newUserSchema>>({
    resolver: zodResolver(newUserSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      role: "user",
      company_id: isSuperadmin ? undefined : currentUserProfile?.company_id,
    },
  });

  useEffect(() => {
    if (editingUser) {
      setSelectedRole(editingUser.role);
      setSelectedCompanyId(editingUser.company_id);
    }
  }, [editingUser]);

  useEffect(() => {
    if (!isSuperadmin && currentUserProfile?.company_id) {
      form.setValue("company_id", currentUserProfile.company_id);
    } else if (isSuperadmin) {
      form.setValue("company_id", undefined);
    }
  }, [currentUserProfile, isSuperadmin, form]);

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

      toast.success(t("user_profile_updated_successfully"));
      queryClient.invalidateQueries({ queryKey: ['profiles'] });
      setEditingUser(null);
    } catch (error: any) {
      toast.error(t("error_updating_profile_message", { message: error.message }));
    } finally {
      setIsSaving(false);
    }
  };

  const onSubmitNewUser = async (values: z.infer<typeof newUserSchema>) => {
    setIsSaving(true);
    try {
      const { data, error } = await supabase.functions.invoke('create-user', {
        body: JSON.stringify({
          email: values.email,
          password: values.password,
          first_name: values.first_name,
          last_name: values.last_name,
          role: values.role,
          company_id: values.company_id,
        }),
      });

      if (error) {
        throw error;
      }

      if (data.error) {
        throw new Error(data.error);
      }

      toast.success(t("new_user_created_successfully"));
      queryClient.invalidateQueries({ queryKey: ['profiles'] });
      setIsAddUserDialogOpen(false);
      form.reset();
    } catch (error: any) {
      toast.error(t("error_creating_user", { message: error.message }));
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">{t("loading_user_management")}</p>
      </div>
    );
  }

  if (!isSuperadmin && currentUserProfile?.role !== 'admin') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <AlertTriangle className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold mb-2">{t("access_denied")}</h2>
        <p className="text-muted-foreground mb-4">
          {t("not_authorized_admin_superadmin")}
        </p>
      </div>
    );
  }

  if (anyError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <Building2 className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold mb-2">{t("error_loading_data")}</h2>
        <p className="text-muted-foreground mb-4">{errorMessage}</p>
        <Button onClick={() => queryClient.invalidateQueries()}>{t("try_again")}</Button>
      </div>
    );
  }

  const filteredUsers = isSuperadmin
    ? users
    : users?.filter(user => user.company_id === currentUserProfile?.company_id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{t("user_management_page")}</h1>
          <p className="text-muted-foreground mt-2">
            {t("view_manage_all_user_profiles")}
          </p>
        </div>
        <Button onClick={() => setIsAddUserDialogOpen(true)} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          {t("add_new_user")}
        </Button>
      </div>

      <Card className="transition-all duration-200 hover:scale-[1.005]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            {t("user_profiles")}
          </CardTitle>
          <CardDescription>
            {t("list_all_users_profile_info")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredUsers && filteredUsers.length > 0 ? (
            <div className="space-y-4">
              {filteredUsers.map((userProfile) => (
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
                        {userProfile.id}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {t("role")}: <span className="font-medium capitalize">{userProfile.role || t("user")}</span>
                      </p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Building2 className="h-3 w-3" />
                        {t("company")}: <span className="font-medium">{companies?.find(c => c.id === userProfile.company_id)?.name || 'N/A'}</span>
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0">
                    {editingUser?.id === userProfile.id ? (
                      <div className="flex flex-col sm:flex-row gap-2">
                        <Select value={selectedRole} onValueChange={(value) => setSelectedRole(value as Profile['role'])}>
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder={t("select_role")} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="user">{t("user")}</SelectItem>
                            <SelectItem value="admin">{t("admin")}</SelectItem>
                            {isSuperadmin && <SelectItem value="superadmin">{t("superadmin")}</SelectItem>}
                          </SelectContent>
                        </Select>
                        {isSuperadmin && (
                          <Select value={selectedCompanyId || "null"} onValueChange={(value) => setSelectedCompanyId(value)}>
                            <SelectTrigger className="w-[180px]">
                              <SelectValue placeholder={t("select_company")} />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="null">{t("no_company")}</SelectItem>
                              {(companies || []).map(companyItem => (
                                <SelectItem key={companyItem.id} value={companyItem.id}>
                                  {companyItem.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                        <Button size="sm" onClick={handleSaveUser} disabled={isSaving}>
                          {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle className="h-4 w-4" />}
                          <span className="ml-2">{t("save")}</span>
                        </Button>
                        <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                          <XCircle className="h-4 w-4" />
                          <span className="ml-2">{t("cancel")}</span>
                        </Button>
                      </div>
                    ) : (
                      <Button size="sm" variant="outline" onClick={() => handleEditClick(userProfile)}>
                        <Edit className="h-4 w-4 mr-2" />
                        {t("edit_user")}
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">{t("no_users_found")}</h3>
              <p className="text-muted-foreground">
                {t("no_user_profiles_to_display")}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dialog para Adicionar Novo Usuário */}
      <Dialog open={isAddUserDialogOpen} onOpenChange={setIsAddUserDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{t("add_new_user")}</DialogTitle>
            <DialogDescription>
              {t("fill_details_create_new_user_account")}
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmitNewUser)} className="grid gap-4 py-4">
              <FormField
                control={form.control}
                name="first_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("first_name")}</FormLabel>
                    <FormControl>
                      <Input placeholder={t("first_name")} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="last_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("last_name")}</FormLabel>
                    <FormControl>
                      <Input placeholder={t("last_name")} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("email")}</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="email@exemplo.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("temporary_password")}</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="********" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("role")}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t("select_role")} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="user">{t("user")}</SelectItem>
                        <SelectItem value="admin">{t("admin")}</SelectItem>
                        {isSuperadmin && <SelectItem value="superadmin">{t("superadmin")}</SelectItem>}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {(isSuperadmin || currentUserProfile?.role === 'admin') && (
                <FormField
                  control={form.control}
                  name="company_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("company")}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value || "null"}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t("select_company")} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="null">{t("no_company")}</SelectItem>
                          {(companies || []).map(companyItem => (
                            <SelectItem key={companyItem.id} value={companyItem.id}>
                              {companyItem.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsAddUserDialogOpen(false)}>
                  {t("cancel")}
                </Button>
                <Button type="submit" disabled={isSaving}>
                  {isSaving ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Plus className="h-4 w-4 mr-2" />
                  )}
                  {t("create_user")}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
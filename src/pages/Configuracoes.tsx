import { useState, useEffect, useRef } from "react"; // Importar useRef
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  User,
  Building2,
  Lock,
  Bell,
  Palette,
  Save,
  Loader2,
  Upload,
  AlertTriangle
} from "lucide-react";
import { useSession } from "@/context/SessionContext";
import { useCompany } from "@/hooks/use-company";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner"; // Usando sonner para notificações
import { useQueryClient } from "@tanstack/react-query"; // Importar useQueryClient

export default function Configuracoes() {
  const { user, profile, isLoading: isLoadingSession } = useSession();
  const { data: company, isLoading: isLoadingCompany } = useCompany();
  const queryClient = useQueryClient(); // Inicializar queryClient

  const [firstName, setFirstName] = useState(profile?.first_name || "");
  const [lastName, setLastName] = useState(profile?.last_name || "");
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatar_url || "");
  const [companyName, setCompanyName] = useState(company?.name || "");
  const [theme, setTheme] = useState("dark"); // Assumindo tema dark como padrão
  const [language, setLanguage] = useState("pt-BR");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [inAppNotifications, setInAppNotifications] = useState(true);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false); // Estado para upload de avatar

  const fileInputRef = useRef<HTMLInputElement>(null); // Referência para o input de arquivo

  // Atualiza os estados locais quando o perfil ou a empresa são carregados/alterados
  useEffect(() => {
    if (profile) {
      setFirstName(profile.first_name || "");
      setLastName(profile.last_name || "");
      setAvatarUrl(profile.avatar_url || "");
    }
    if (company) {
      setCompanyName(company.name || "");
    }
  }, [profile, company]);

  const isLoading = isLoadingSession || isLoadingCompany;

  const handleProfileUpdate = async () => {
    if (!user) {
      toast.error("Você precisa estar logado para atualizar o perfil.");
      return;
    }
    const { error } = await supabase
      .from("profiles")
      .update({ first_name: firstName, last_name: lastName, avatar_url: avatarUrl })
      .eq("id", user.id);

    if (error) {
      toast.error(`Erro ao atualizar perfil: ${error.message}`);
    } else {
      toast.success("Perfil atualizado com sucesso!");
      queryClient.invalidateQueries({ queryKey: ['profile', user.id] }); // Invalidate query para rebuscar o perfil atualizado
    }
  };

  const handleCompanyUpdate = async () => {
    if (!company?.id) {
      toast.error("Nenhuma empresa associada para atualizar.");
      return;
    }
    const { error } = await supabase
      .from("companies")
      .update({ name: companyName })
      .eq("id", company.id);

    if (error) {
      toast.error(`Erro ao atualizar empresa: ${error.message}`);
    } else {
      toast.success("Nome da empresa atualizado com sucesso!");
      queryClient.invalidateQueries({ queryKey: ['company', company.id] }); // Invalidate query para rebuscar a empresa atualizada
    }
  };

  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleAvatarUpload(file);
    }
  };

  const handleAvatarUpload = async (file: File) => {
    if (!user) {
      toast.error("Você precisa estar logado para fazer upload de avatar.");
      return;
    }

    setIsUploadingAvatar(true);
    const fileExt = file.name.split('.').pop();
    const fileName = `${user.id}.${fileExt}`;
    const filePath = `${fileName}`;

    try {
      // Upload da imagem para o Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: true, // Sobrescreve se o arquivo já existir
        });

      if (uploadError) {
        throw uploadError;
      }

      // Obtém a URL pública da imagem
      const { data: publicUrlData } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);
      
      const newAvatarUrl = publicUrlData.publicUrl;

      // Atualiza a URL do avatar no perfil do usuário
      const { error: updateProfileError } = await supabase
        .from('profiles')
        .update({ avatar_url: newAvatarUrl })
        .eq('id', user.id);

      if (updateProfileError) {
        throw updateProfileError;
      }

      setAvatarUrl(newAvatarUrl);
      toast.success("Avatar atualizado com sucesso!");
      queryClient.invalidateQueries({ queryKey: ['profile', user.id] }); // Invalidate query para rebuscar o perfil atualizado

    } catch (error: any) {
      toast.error(`Erro ao fazer upload do avatar: ${error.message}`);
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">Carregando configurações...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Configurações</h1>
          <p className="text-muted-foreground mt-2">
            Gerencie suas preferências pessoais e do sistema.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {/* Configurações de Perfil */}
        <Card className="transition-all duration-200 hover:scale-[1.005]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Perfil do Usuário
            </CardTitle>
            <CardDescription>
              Atualize suas informações pessoais e avatar.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={avatarUrl || "/placeholder.svg"} alt={profile?.first_name || "User"} />
                <AvatarFallback>
                  {profile?.first_name ? profile.first_name[0] : ""}{profile?.last_name ? profile.last_name[0] : ""}
                </AvatarFallback>
              </Avatar>
              <Input
                type="file"
                ref={fileInputRef}
                onChange={handleAvatarChange}
                className="hidden"
                accept="image/*"
                disabled={isUploadingAvatar}
              />
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploadingAvatar}
              >
                {isUploadingAvatar ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4 mr-2" />
                )}
                {isUploadingAvatar ? "Enviando..." : "Alterar Avatar"}
              </Button>
            </div>
            <div className="space-y-2">
              <Label htmlFor="firstName">Primeiro Nome</Label>
              <Input
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Sobrenome</Label>
              <Input
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" value={user?.email || ""} disabled />
            </div>
            <Button onClick={handleProfileUpdate} className="w-full">
              <Save className="h-4 w-4 mr-2" />
              Salvar Alterações
            </Button>
          </CardContent>
        </Card>

        {/* Configurações da Empresa */}
        <Card className="transition-all duration-200 hover:scale-[1.005]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Configurações da Empresa
            </CardTitle>
            <CardDescription>
              Gerencie as informações da sua empresa.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="companyName">Nome da Empresa</Label>
              <Input
                id="companyName"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                disabled={profile?.role !== 'superadmin'} // Apenas superadmins podem alterar
              />
              {profile?.role !== 'superadmin' && (
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3 text-warning" />
                  Apenas administradores podem alterar o nome da empresa.
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label>ID da Empresa</Label>
              <Input value={company?.id || "N/A"} disabled />
            </div>
            <Button onClick={handleCompanyUpdate} className="w-full" disabled={profile?.role !== 'superadmin'}>
              <Save className="h-4 w-4 mr-2" />
              Salvar Alterações da Empresa
            </Button>
          </CardContent>
        </Card>

        {/* Configurações Gerais */}
        <Card className="transition-all duration-200 hover:scale-[1.005]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5" />
              Geral
            </CardTitle>
            <CardDescription>
              Ajuste o tema e o idioma da aplicação.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="theme-switch">Tema Escuro</Label>
              <Switch
                id="theme-switch"
                checked={theme === "dark"}
                onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
                disabled // Desabilitado por enquanto, pois o tema é fixo como dark
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="language">Idioma</Label>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger id="language">
                  <SelectValue placeholder="Selecione o idioma" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pt-BR">Português (Brasil)</SelectItem>
                  <SelectItem value="en-US">English (US)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Configurações de Notificações */}
        <Card className="transition-all duration-200 hover:scale-[1.005]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notificações
            </CardTitle>
            <CardDescription>
              Gerencie como você recebe alertas e atualizações.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="email-notifications">Notificações por Email</Label>
              <Switch
                id="email-notifications"
                checked={emailNotifications}
                onCheckedChange={setEmailNotifications}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="inapp-notifications">Notificações no Aplicativo</Label>
              <Switch
                id="inapp-notifications"
                checked={inAppNotifications}
                onCheckedChange={setInAppNotifications}
              />
            </div>
          </CardContent>
        </Card>

        {/* Configurações de Segurança */}
        <Card className="transition-all duration-200 hover:scale-[1.005]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Segurança
            </CardTitle>
            <CardDescription>
              Gerencie suas credenciais e opções de segurança.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full">
              Alterar Senha
            </Button>
            <div className="flex items-center justify-between">
              <Label htmlFor="2fa-switch">Autenticação de Dois Fatores (2FA)</Label>
              <Switch id="2fa-switch" disabled />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
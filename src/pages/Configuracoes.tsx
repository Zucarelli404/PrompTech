import { useState, useEffect, useRef } from "react";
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
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next"; // Importar useTranslation

export default function Configuracoes() {
  const { t, i18n } = useTranslation('common'); // Inicializar useTranslation
  const { user, profile, isLoading: isLoadingSession } = useSession();
  const { data: company, isLoading: isLoadingCompany } = useCompany();
  const queryClient = useQueryClient();

  const [firstName, setFirstName] = useState(profile?.first_name || "");
  const [lastName, setLastName] = useState(profile?.last_name || "");
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatar_url || "");
  const [companyName, setCompanyName] = useState(company?.name || "");
  const [language, setLanguage] = useState(i18n.language); // Usar o idioma atual do i18n
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [inAppNotifications, setInAppNotifications] = useState(true);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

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

  // Atualiza o idioma quando o i18n.language muda
  useEffect(() => {
    setLanguage(i18n.language);
  }, [i18n.language]);

  const isLoading = isLoadingSession || isLoadingCompany;

  const handleProfileUpdate = async () => {
    if (!user) {
      toast.error(t("you_need_to_be_logged_in_to_update_profile"));
      return;
    }
    const { error } = await supabase
      .from("profiles")
      .update({ first_name: firstName, last_name: lastName, avatar_url: avatarUrl })
      .eq("id", user.id);

    if (error) {
      toast.error(t("error_updating_profile", { message: error.message }));
    } else {
      toast.success(t("profile_updated_successfully"));
      queryClient.invalidateQueries({ queryKey: ['profile', user.id] });
    }
  };

  const handleCompanyUpdate = async () => {
    if (!company?.id) {
      toast.error(t("no_company_associated_to_update"));
      return;
    }
    const { error } = await supabase
      .from("companies")
      .update({ name: companyName })
      .eq("id", company.id);

    if (error) {
      toast.error(t("error_updating_company", { message: error.message }));
    } else {
      toast.success(t("company_name_updated_successfully"));
      queryClient.invalidateQueries({ queryKey: ['company', company.id] });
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
      toast.error(t("you_need_to_be_logged_in_to_upload_avatar"));
      return;
    }

    setIsUploadingAvatar(true);
    const fileExt = file.name.split('.').pop();
    const fileName = `${user.id}.${fileExt}`;
    const filePath = `${fileName}`;

    try {
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: true,
        });

      if (uploadError) {
        throw uploadError;
      }

      const { data: publicUrlData } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);
      
      const newAvatarUrl = publicUrlData.publicUrl;

      const { error: updateProfileError } = await supabase
        .from('profiles')
        .update({ avatar_url: newAvatarUrl })
        .eq('id', user.id);

      if (updateProfileError) {
        throw updateProfileError;
      }

      setAvatarUrl(newAvatarUrl);
      toast.success(t("avatar_updated_successfully"));
      queryClient.invalidateQueries({ queryKey: ['profile', user.id] });

    } catch (error: any) {
      toast.error(t("error_uploading_avatar", { message: error.message }));
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  const handleLanguageChange = (newLang: string) => {
    i18n.changeLanguage(newLang);
    setLanguage(newLang);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">{t("loading_settings")}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{t("settings")}</h1>
          <p className="text-muted-foreground mt-2">
            {t("system_settings")}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {/* Configurações de Perfil */}
        <Card className="transition-all duration-200 hover:scale-[1.005]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              {t("user_profile")}
            </CardTitle>
            <CardDescription>
              {t("update_personal_info_avatar")}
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
                {isUploadingAvatar ? t("uploading") : t("change_avatar")}
              </Button>
            </div>
            <div className="space-y-2">
              <Label htmlFor="firstName">{t("first_name")}</Label>
              <Input
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">{t("last_name")}</Label>
              <Input
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">{t("email")}</Label>
              <Input id="email" value={user?.email || ""} disabled />
            </div>
            <Button onClick={handleProfileUpdate} className="w-full">
              <Save className="h-4 w-4 mr-2" />
              {t("save_changes")}
            </Button>
          </CardContent>
        </Card>

        {/* Configurações da Empresa */}
        <Card className="transition-all duration-200 hover:scale-[1.005]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              {t("company_settings")}
            </CardTitle>
            <CardDescription>
              {t("manage_company_info")}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="companyName">{t("company_name")}</Label>
              <Input
                id="companyName"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                disabled={profile?.role !== 'superadmin'}
              />
              {profile?.role !== 'superadmin' && (
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3 text-warning" />
                  {t("only_superadmins_can_change_company_name")}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label>{t("company_id")}</Label>
              <Input value={company?.id || "N/A"} disabled />
            </div>
            <Button onClick={handleCompanyUpdate} className="w-full" disabled={profile?.role !== 'superadmin'}>
              <Save className="h-4 w-4 mr-2" />
              {t("save_company_changes")}
            </Button>
          </CardContent>
        </Card>

        {/* Configurações Gerais */}
        <Card className="transition-all duration-200 hover:scale-[1.005]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5" />
              {t("general")}
            </CardTitle>
            <CardDescription>
              {t("adjust_app_language")}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="language">{t("language")}</Label>
              <Select value={language} onValueChange={handleLanguageChange}>
                <SelectTrigger id="language">
                  <SelectValue placeholder={t("select_language")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pt">{t("portuguese_brazil")}</SelectItem>
                  <SelectItem value="en">{t("english_us")}</SelectItem>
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
              {t("notifications")}
            </CardTitle>
            <CardDescription>
              {t("manage_alerts_updates")}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="email-notifications">{t("email_notifications")}</Label>
              <Switch
                id="email-notifications"
                checked={emailNotifications}
                onCheckedChange={setEmailNotifications}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="inapp-notifications">{t("in_app_notifications")}</Label>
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
              {t("security")}
            </CardTitle>
            <CardDescription>
              {t("manage_credentials_security_options")}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full">
              {t("change_password")}
            </Button>
            <div className="flex items-center justify-between">
              <Label htmlFor="2fa-switch">{t("two_factor_authentication")}</Label>
              <Switch id="2fa-switch" disabled />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
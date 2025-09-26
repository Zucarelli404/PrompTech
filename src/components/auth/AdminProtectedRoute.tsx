import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSession } from '@/context/SessionContext';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next'; // Importar useTranslation

interface AdminProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'admin' | 'superadmin';
}

export const AdminProtectedRoute = ({ children, requiredRole = 'admin' }: AdminProtectedRouteProps) => {
  const { t } = useTranslation('common'); // Inicializar useTranslation
  const { session, profile, isLoading } = useSession();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen w-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">{t("verifying_permissions")}</p>
      </div>
    );
  }

  if (!session) {
    toast.error(t("you_need_to_be_logged_in"));
    return <Navigate to="/login" replace />;
  }

  const userRole = profile?.role;

  if (requiredRole === 'superadmin' && userRole !== 'superadmin') {
    toast.error(t("not_authorized_superadmin"));
    return <Navigate to="/" replace />;
  }

  if (requiredRole === 'admin' && userRole !== 'admin' && userRole !== 'superadmin') {
    toast.error(t("not_authorized_admin_superadmin"));
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
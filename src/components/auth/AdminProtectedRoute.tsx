import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSession } from '@/context/SessionContext';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface AdminProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'admin' | 'superadmin';
}

export const AdminProtectedRoute = ({ children, requiredRole = 'admin' }: AdminProtectedRouteProps) => {
  const { session, profile, isLoading } = useSession();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen w-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">Verificando permissões...</p>
      </div>
    );
  }

  if (!session) {
    toast.error("Você precisa estar logado para acessar esta página.");
    return <Navigate to="/login" replace />;
  }

  const userRole = profile?.role;

  if (requiredRole === 'superadmin' && userRole !== 'superadmin') {
    toast.error("Acesso negado. Apenas superadministradores podem acessar esta página.");
    return <Navigate to="/" replace />;
  }

  if (requiredRole === 'admin' && userRole !== 'admin' && userRole !== 'superadmin') {
    toast.error("Acesso negado. Apenas administradores ou superadministradores podem acessar esta página.");
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
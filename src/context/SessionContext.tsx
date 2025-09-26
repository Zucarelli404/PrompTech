import React, { createContext, useContext, useState, useEffect } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { useQuery } from '@tanstack/react-query';

interface Profile {
  id: string;
  first_name?: string;
  last_name?: string;
  avatar_url?: string;
  role?: string;
  company_id?: string;
}

interface SessionContextType {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  companyId: string | null;
  isLoading: boolean;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

const fetchProfile = async (userId: string): Promise<Profile | null> => {
  console.log("Fetching profile for userId:", userId); // Log adicionado
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
  if (error) {
    if (error.code === 'PGRST116') {
      console.warn("Profile not found for userId:", userId); // Log para perfil não encontrado
      return null;
    }
    console.error("Error fetching profile:", error.message); // Log de erro detalhado
    throw new Error(error.message);
  }
  console.log("Profile fetched successfully:", data); // Log de sucesso
  return data;
};

export const SessionProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoadingSession, setIsLoadingSession] = useState(true);

  const { 
    data: profileData, 
    isLoading: isLoadingProfile, 
    isError: isErrorProfile, // Adicionado
    error: profileError // Adicionado
  } = useQuery<Profile | null, Error>({
    queryKey: ['profile', user?.id],
    queryFn: () => fetchProfile(user?.id!),
    enabled: !!user?.id,
    retry: false, // Desabilitar retry para ver erros imediatamente
  });

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user || null);
      setIsLoadingSession(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user || null);
      setIsLoadingSession(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const companyId = profileData?.company_id || null;
  const isLoading = isLoadingSession || isLoadingProfile;

  // Garante que profile seja Profile | null
  const profile = profileData === undefined ? null : profileData;

  // Adicionando logs para depuração
  useEffect(() => {
    console.log("SessionContext - Session:", session);
    console.log("SessionContext - User:", user);
    console.log("SessionContext - Profile:", profile);
    console.log("SessionContext - Company ID:", companyId);
    console.log("SessionContext - Is Loading:", isLoading);
    if (isErrorProfile) { // Log de erro da query
      console.error("SessionContext - Profile Query Error:", profileError);
    }
  }, [session, user, profile, companyId, isLoading, isErrorProfile, profileError]);

  return (
    <SessionContext.Provider value={{ session, user, profile, companyId, isLoading }}>
      {children}
    </SessionContext.Provider>
  );
};

export const useSession = () => {
  const context = useContext(SessionContext);
  if (context === undefined) {
    throw new Error('useSession must be used within a SessionProvider');
  }
  return context;
};
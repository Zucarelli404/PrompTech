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
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
  if (error && error.code !== 'PGRST116') throw new Error(error.message);
  return data;
};

export const SessionProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoadingSession, setIsLoadingSession] = useState(true);

  const { data: profileData, isLoading: isLoadingProfile } = useQuery<Profile | null, Error>({
    queryKey: ['profile', user?.id],
    queryFn: () => fetchProfile(user?.id!),
    enabled: !!user?.id,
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
  }, [session, user, profile, companyId, isLoading]);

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
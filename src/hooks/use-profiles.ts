import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Profile } from "@/types/profile";
import { useSession } from "@/context/SessionContext";

const fetchProfiles = async (currentCompanyId: string | null, isSuperadmin: boolean): Promise<Profile[]> => {
  let query = supabase.from("profiles").select("*").order("first_name", { ascending: true });

  if (!isSuperadmin && currentCompanyId) {
    query = query.eq('company_id', currentCompanyId);
  } else if (!isSuperadmin && !currentCompanyId) {
    // If not superadmin and no companyId, they shouldn't see any profiles
    return [];
  }

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data;
};

export const useProfiles = () => {
  const { profile, companyId } = useSession();
  const isSuperadmin = profile?.role === 'superadmin';

  return useQuery<Profile[], Error>({
    queryKey: ["profiles", companyId, isSuperadmin],
    queryFn: () => fetchProfiles(companyId, isSuperadmin),
    enabled: !!profile && (isSuperadmin || !!companyId), // Only run if session profile exists and is superadmin or has a companyId
  });
};
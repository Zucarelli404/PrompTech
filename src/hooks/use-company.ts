import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Company } from "@/types/company";
import { useSession } from "@/context/SessionContext";

const fetchCompany = async (companyId: string): Promise<Company | null> => {
  const { data, error } = await supabase.from("companies").select("*").eq("id", companyId).single();
  if (error) {
    if (error.code === 'PGRST116') return null; // Not found
    throw new Error(error.message);
  }
  return data;
};

export const useCompany = () => {
  const { companyId } = useSession();
  return useQuery<Company | null, Error>({
    queryKey: ["company", companyId],
    queryFn: () => fetchCompany(companyId!),
    enabled: !!companyId, // Only run the query if companyId is available
  });
};
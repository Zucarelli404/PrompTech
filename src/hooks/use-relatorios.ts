import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Relatorio } from "@/types/relatorio";
import { useSession } from "@/context/SessionContext"; // Importando useSession

const fetchRelatorios = async (companyId: string): Promise<Relatorio[]> => {
  const { data, error } = await supabase.from("relatorios").select("*").eq('company_id', companyId).order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const useRelatorios = () => {
  const { companyId } = useSession();
  return useQuery<Relatorio[], Error>({
    queryKey: ["relatorios", companyId],
    queryFn: () => fetchRelatorios(companyId!),
    enabled: !!companyId, // Only run the query if companyId is available
  });
};
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ImovelSummaryStat } from "@/types/imovel_summary_stat";
import { useSession } from "@/context/SessionContext";

const fetchImoveisSummaryStats = async (companyId: string): Promise<ImovelSummaryStat | null> => {
  const { data, error } = await supabase.from("imoveis_summary_stats").select("*").eq('company_id', companyId).single();
  if (error) {
    if (error.code === 'PGRST116') return null; // Not found
    throw new Error(error.message);
  }
  return data;
};

export const useImoveisSummaryStats = () => {
  const { companyId } = useSession();
  return useQuery<ImovelSummaryStat | null, Error>({
    queryKey: ["imoveis_summary_stats", companyId],
    queryFn: () => fetchImoveisSummaryStats(companyId!),
    enabled: !!companyId,
  });
};
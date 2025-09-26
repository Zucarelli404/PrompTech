import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { RelatorioQuickStat } from "@/types/relatorio_quick_stat";
import { useSession } from "@/context/SessionContext";

const fetchRelatoriosQuickStats = async (companyId: string): Promise<RelatorioQuickStat[]> => {
  const { data, error } = await supabase.from("relatorios_quick_stats").select("*").eq('company_id', companyId).order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const useRelatoriosQuickStats = () => {
  const { companyId } = useSession();
  return useQuery<RelatorioQuickStat[], Error>({
    queryKey: ["relatorios_quick_stats", companyId],
    queryFn: () => fetchRelatoriosQuickStats(companyId!),
    enabled: !!companyId,
  });
};
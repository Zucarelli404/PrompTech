import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AnaliseSummaryMetric } from "@/types/analise_summary_metric";
import { useSession } from "@/context/SessionContext";

const fetchAnalisesSummaryMetrics = async (companyId: string): Promise<AnaliseSummaryMetric[]> => {
  const { data, error } = await supabase.from("analises_summary_metrics").select("*").eq('company_id', companyId).order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const useAnalisesSummaryMetrics = () => {
  const { companyId } = useSession();
  return useQuery<AnaliseSummaryMetric[], Error>({
    queryKey: ["analises_summary_metrics", companyId],
    queryFn: () => fetchAnalisesSummaryMetrics(companyId!),
    enabled: !!companyId,
  });
};
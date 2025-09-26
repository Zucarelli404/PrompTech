import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { DashboardSummaryStat } from "@/types/dashboard_summary_stat";
import { useSession } from "@/context/SessionContext";

const fetchDashboardSummaryStats = async (companyId: string): Promise<DashboardSummaryStat[]> => {
  const { data, error } = await supabase.from("dashboard_summary_stats").select("*").eq('company_id', companyId).order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const useDashboardSummaryStats = () => {
  const { companyId } = useSession();
  return useQuery<DashboardSummaryStat[], Error>({
    queryKey: ["dashboard_summary_stats", companyId],
    queryFn: () => fetchDashboardSummaryStats(companyId!),
    enabled: !!companyId,
  });
};
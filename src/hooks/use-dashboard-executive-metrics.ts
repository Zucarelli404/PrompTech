import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { DashboardExecutiveMetric } from "@/types/dashboard_executive_metric";
import { useSession } from "@/context/SessionContext";

const fetchDashboardExecutiveMetrics = async (companyId: string): Promise<DashboardExecutiveMetric[]> => {
  const { data, error } = await supabase.from("dashboard_executive_metrics").select("*").eq('company_id', companyId).order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const useDashboardExecutiveMetrics = () => {
  const { companyId } = useSession();
  return useQuery<DashboardExecutiveMetric[], Error>({
    queryKey: ["dashboard_executive_metrics", companyId],
    queryFn: () => fetchDashboardExecutiveMetrics(companyId!),
    enabled: !!companyId,
  });
};
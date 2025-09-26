import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { DashboardCanalPerformance } from "@/types/dashboard_canal_performance";
import { useSession } from "@/context/SessionContext";

const fetchDashboardCanalPerformance = async (companyId: string): Promise<DashboardCanalPerformance[]> => {
  const { data, error } = await supabase.from("dashboard_canal_performance").select("*").eq('company_id', companyId).order("value", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const useDashboardCanalPerformance = () => {
  const { companyId } = useSession();
  return useQuery<DashboardCanalPerformance[], Error>({
    queryKey: ["dashboard_canal_performance", companyId],
    queryFn: () => fetchDashboardCanalPerformance(companyId!),
    enabled: !!companyId,
  });
};
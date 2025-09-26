import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { DashboardTimeSeriesData } from "@/types/dashboard_time_series_data";
import { useSession } from "@/context/SessionContext";

const fetchDashboardTimeSeriesData = async (companyId: string): Promise<DashboardTimeSeriesData[]> => {
  const { data, error } = await supabase.from("dashboard_time_series_data").select("*").eq('company_id', companyId).order("date_label", { ascending: true });
  if (error) throw new Error(error.message);
  return data;
};

export const useDashboardTimeSeriesData = () => {
  const { companyId } = useSession();
  return useQuery<DashboardTimeSeriesData[], Error>({
    queryKey: ["dashboard_time_series_data", companyId],
    queryFn: () => fetchDashboardTimeSeriesData(companyId!),
    enabled: !!companyId,
  });
};
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AnaliseTimeSeriesData } from "@/types/analise_time_series_data";
import { useSession } from "@/context/SessionContext";

const fetchAnalisesTimeSeriesData = async (companyId: string): Promise<AnaliseTimeSeriesData[]> => {
  const { data, error } = await supabase.from("analises_time_series_data").select("*").eq('company_id', companyId).order("date_label", { ascending: true });
  if (error) throw new Error(error.message);
  return data;
};

export const useAnalisesTimeSeriesData = () => {
  const { companyId } = useSession();
  return useQuery<AnaliseTimeSeriesData[], Error>({
    queryKey: ["analises_time_series_data", companyId],
    queryFn: () => fetchAnalisesTimeSeriesData(companyId!),
    enabled: !!companyId,
  });
};
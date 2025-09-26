import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { InsightMercado } from "@/types/insight_mercado";

const fetchInsightsMercado = async (): Promise<InsightMercado[]> => {
  const { data, error } = await supabase.from("insights_mercado").select("*").order("urgencia", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const useInsightsMercado = () => {
  return useQuery<InsightMercado[], Error>({
    queryKey: ["insights_mercado"],
    queryFn: fetchInsightsMercado,
  });
};
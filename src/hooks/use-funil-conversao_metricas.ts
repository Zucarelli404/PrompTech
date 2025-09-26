import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { FunilConversaoMetrica } from "@/types/funil_conversao_metrica";

const fetchFunilConversaoMetricas = async (): Promise<FunilConversaoMetrica[]> => {
  const { data, error } = await supabase.from("funil_conversao_metricas").select("*").order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const useFunilConversaoMetricas = () => {
  return useQuery<FunilConversaoMetrica[], Error>({
    queryKey: ["funil_conversao_metricas"],
    queryFn: fetchFunilConversaoMetricas,
  });
};
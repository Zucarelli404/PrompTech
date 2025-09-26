import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { EstatisticasGeraisDemanda } from "@/types/estatisticas_gerais_demanda";

const fetchEstatisticasGeraisDemanda = async (): Promise<EstatisticasGeraisDemanda | null> => {
  const { data, error } = await supabase.from("estatisticas_gerais_demanda").select("*").single();
  if (error) {
    if (error.code === 'PGRST116') return null; // Not found
    throw new Error(error.message);
  }
  return data;
};

export const useEstatisticasGeraisDemanda = () => {
  return useQuery<EstatisticasGeraisDemanda | null, Error>({
    queryKey: ["estatisticas_gerais_demanda"],
    queryFn: fetchEstatisticasGeraisDemanda,
  });
};
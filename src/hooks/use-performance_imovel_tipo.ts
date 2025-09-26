import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { PerformanceImovelTipo } from "@/types/performance_imovel_tipo";

const fetchPerformanceImovelTipo = async (): Promise<PerformanceImovelTipo[]> => {
  const { data, error } = await supabase.from("performance_imoveis_tipo").select("*").order("sales", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const usePerformanceImovelTipo = () => {
  return useQuery<PerformanceImovelTipo[], Error>({
    queryKey: ["performance_imoveis_tipo"],
    queryFn: fetchPerformanceImovelTipo,
  });
};
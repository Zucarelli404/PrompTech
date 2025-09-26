import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { RegiaoDemanda } from "@/types/regiao_demanda";

const fetchRegioesDemanda = async (): Promise<RegiaoDemanda[]> => {
  const { data, error } = await supabase.from("regioes_demanda").select("*").order("demanda", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const useRegioesDemanda = () => {
  return useQuery<RegiaoDemanda[], Error>({
    queryKey: ["regioes_demanda"],
    queryFn: fetchRegioesDemanda,
  });
};
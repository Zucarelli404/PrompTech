import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Relatorio } from "@/types/relatorio";

const fetchRelatorios = async (): Promise<Relatorio[]> => {
  const { data, error } = await supabase.from("relatorios").select("*").order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const useRelatorios = () => {
  return useQuery<Relatorio[], Error>({
    queryKey: ["relatorios"],
    queryFn: fetchRelatorios,
  });
};
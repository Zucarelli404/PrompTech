import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Imovel } from "@/types/imovel";

const fetchImoveis = async (): Promise<Imovel[]> => {
  const { data, error } = await supabase.from("imoveis").select("*");
  if (error) throw new Error(error.message);
  return data;
};

const fetchImovel = async (id: string): Promise<Imovel | null> => {
  const { data, error } = await supabase.from("imoveis").select("*").eq("id", id).single();
  if (error) {
    if (error.code === 'PGRST116') return null; // Not found
    throw new Error(error.message);
  }
  return data;
};

export const useImoveis = () => {
  return useQuery<Imovel[], Error>({
    queryKey: ["imoveis"],
    queryFn: fetchImoveis,
  });
};

export const useImovel = (id: string) => {
  return useQuery<Imovel | null, Error>({
    queryKey: ["imoveis", id],
    queryFn: () => fetchImovel(id),
    enabled: !!id, // Only run the query if id is available
  });
};
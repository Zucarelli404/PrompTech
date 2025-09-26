import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Segmento } from "@/types/segmento";

const fetchSegmentos = async (): Promise<Segmento[]> => {
  const { data, error } = await supabase.from("segmentos").select("*");
  if (error) throw new Error(error.message);
  return data;
};

export const useSegmentos = () => {
  return useQuery<Segmento[], Error>({
    queryKey: ["segmentos"],
    queryFn: fetchSegmentos,
  });
};
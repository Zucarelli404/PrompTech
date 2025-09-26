import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Alerta } from "@/types/alerta";

const fetchAlertas = async (): Promise<Alerta[]> => {
  const { data, error } = await supabase.from("alertas").select("*").order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const useAlertas = () => {
  return useQuery<Alerta[], Error>({
    queryKey: ["alertas"],
    queryFn: fetchAlertas,
  });
};
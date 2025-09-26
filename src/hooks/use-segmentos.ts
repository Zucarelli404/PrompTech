import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Segmento } from "@/types/segmento";
// import { useSession } from "@/context/SessionContext"; // Removido, pois não é mais multi-tenant

const fetchSegmentos = async (): Promise<Segmento[]> => {
  const { data, error } = await supabase.from("segmentos").select("*").order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const useSegmentos = () => {
  // const { companyId } = useSession(); // Removido
  return useQuery<Segmento[], Error>({
    queryKey: ["segmentos"], // Removido companyId do queryKey
    queryFn: fetchSegmentos, // Removido o argumento companyId
    // enabled: !!companyId, // Removido
  });
};
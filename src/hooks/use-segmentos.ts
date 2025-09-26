import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Segmento } from "@/types/segmento";
import { useSession } from "@/context/SessionContext"; // Importando useSession

const fetchSegmentos = async (companyId: string): Promise<Segmento[]> => {
  const { data, error } = await supabase.from("segmentos").select("*").eq('company_id', companyId);
  if (error) throw new Error(error.message);
  return data;
};

export const useSegmentos = () => {
  const { companyId } = useSession();
  return useQuery<Segmento[], Error>({
    queryKey: ["segmentos", companyId],
    queryFn: () => fetchSegmentos(companyId!),
    enabled: !!companyId, // Only run the query if companyId is available
  });
};
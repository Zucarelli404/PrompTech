import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Alerta } from "@/types/alerta";
import { useSession } from "@/context/SessionContext"; // Importando useSession

const fetchAlertas = async (companyId: string): Promise<Alerta[]> => {
  const { data, error } = await supabase.from("alertas").select("*").eq('company_id', companyId).order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const useAlertas = () => {
  const { companyId } = useSession();
  return useQuery<Alerta[], Error>({
    queryKey: ["alertas", companyId],
    queryFn: () => fetchAlertas(companyId!),
    enabled: !!companyId, // Only run the query if companyId is available
  });
};
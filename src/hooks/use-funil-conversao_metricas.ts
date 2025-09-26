import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { FunilConversaoMetrica } from "@/types/funil_conversao_metrica";
import { useSession } from "@/context/SessionContext"; // Importando useSession

const fetchFunilConversaoMetricas = async (companyId: string): Promise<FunilConversaoMetrica[]> => {
  const { data, error } = await supabase.from("funil_conversao_metricas").select("*").eq('company_id', companyId).order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const useFunilConversaoMetricas = () => {
  const { companyId } = useSession();
  return useQuery<FunilConversaoMetrica[], Error>({
    queryKey: ["funil_conversao_metricas", companyId],
    queryFn: () => fetchFunilConversaoMetricas(companyId!),
    enabled: !!companyId, // Habilita a query apenas se companyId estiver disponível
  });
};
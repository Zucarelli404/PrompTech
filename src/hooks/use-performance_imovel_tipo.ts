import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { PerformanceImovelTipo } from "@/types/performance_imovel_tipo";
import { useSession } from "@/context/SessionContext"; // Importando useSession

const fetchPerformanceImovelTipo = async (companyId: string): Promise<PerformanceImovelTipo[]> => {
  const { data, error } = await supabase.from("performance_imoveis_tipo").select("*").eq('company_id', companyId).order("sales", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const usePerformanceImovelTipo = () => {
  const { companyId } = useSession();
  return useQuery<PerformanceImovelTipo[], Error>({
    queryKey: ["performance_imoveis_tipo", companyId],
    queryFn: () => fetchPerformanceImovelTipo(companyId!),
    enabled: !!companyId, // Habilita a query apenas se companyId estiver disponível
  });
};
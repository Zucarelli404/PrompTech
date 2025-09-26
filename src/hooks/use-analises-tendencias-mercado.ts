import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AnaliseTendenciaMercado } from "@/types/analise_tendencia_mercado";
import { useSession } from "@/context/SessionContext";

const fetchAnalisesTendenciasMercado = async (companyId: string): Promise<AnaliseTendenciaMercado[]> => {
  const { data, error } = await supabase.from("analises_tendencias_mercado").select("*").eq('company_id', companyId).order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const useAnalisesTendenciasMercado = () => {
  const { companyId } = useSession();
  return useQuery<AnaliseTendenciaMercado[], Error>({
    queryKey: ["analises_tendencias_mercado", companyId],
    queryFn: () => fetchAnalisesTendenciasMercado(companyId!),
    enabled: !!companyId,
  });
};
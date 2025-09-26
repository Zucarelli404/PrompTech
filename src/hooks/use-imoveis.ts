import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Imovel } from "@/types/imovel";
import { useSession } from "@/context/SessionContext"; // Importando useSession

const fetchImoveis = async (companyId: string): Promise<Imovel[]> => {
  const { data, error } = await supabase.from("imoveis").select("*").eq('company_id', companyId);
  if (error) throw new Error(error.message);
  return data;
};

const fetchImovel = async (id: string, companyId: string): Promise<Imovel | null> => {
  const { data, error } = await supabase.from("imoveis").select("*").eq("id", id).eq('company_id', companyId).single();
  if (error) {
    if (error.code === 'PGRST116') return null; // Not found
    throw new Error(error.message);
  }
  return data;
};

export const useImoveis = () => {
  const { companyId } = useSession();
  return useQuery<Imovel[], Error>({
    queryKey: ["imoveis", companyId],
    queryFn: () => fetchImoveis(companyId!),
    enabled: !!companyId, // Only run the query if companyId is available
  });
};

export const useImovel = (id: string) => {
  const { companyId } = useSession();
  return useQuery<Imovel | null, Error>({
    queryKey: ["imoveis", id, companyId],
    queryFn: () => fetchImovel(id, companyId!),
    enabled: !!id && !!companyId, // Only run the query if id and companyId are available
  });
};
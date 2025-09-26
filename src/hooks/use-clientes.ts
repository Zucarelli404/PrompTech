import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Cliente } from "@/types/cliente";
import { useSession } from "@/context/SessionContext"; // Importando useSession

const fetchClientes = async (companyId: string): Promise<Cliente[]> => {
  const { data, error } = await supabase.from("clientes").select("*").eq('company_id', companyId);
  if (error) throw new Error(error.message);
  return data;
};

export const useClientes = () => {
  const { companyId } = useSession();
  return useQuery<Cliente[], Error>({
    queryKey: ["clientes", companyId],
    queryFn: () => fetchClientes(companyId!),
    enabled: !!companyId, // Only run the query if companyId is available
  });
};
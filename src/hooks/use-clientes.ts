import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Cliente } from "@/types/cliente";

const fetchClientes = async (): Promise<Cliente[]> => {
  const { data, error } = await supabase.from("clientes").select("*");
  if (error) throw new Error(error.message);
  return data;
};

export const useClientes = () => {
  return useQuery<Cliente[], Error>({
    queryKey: ["clientes"],
    queryFn: fetchClientes,
  });
};
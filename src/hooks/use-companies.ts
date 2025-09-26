import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Company } from "@/types/company";

const fetchCompanies = async (): Promise<Company[]> => {
  const { data, error } = await supabase.from("companies").select("*").order("name", { ascending: true });
  if (error) throw new Error(error.message);
  return data;
};

export const useCompanies = () => {
  return useQuery<Company[], Error>({
    queryKey: ["companies"],
    queryFn: fetchCompanies,
  });
};
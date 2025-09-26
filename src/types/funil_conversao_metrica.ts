export type FunilConversaoMetrica = {
  id: string;
  company_id?: string; // Adicionado company_id
  stage: string;
  total: number;
  conversion_rate: number;
  color: string;
  created_at?: string;
};
export type Segmento = {
  id: string;
  user_id?: string;
  nome: string;
  descricao?: string;
  criterios?: object; // JSONB type in Supabase
  leads_count?: number;
  taxa_conversao?: number;
  ticket_medio?: number;
  roi?: number;
  crescimento?: number;
  cor?: string;
  ativo?: boolean;
  created_at?: string;
};
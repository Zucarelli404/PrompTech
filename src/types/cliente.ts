export type Cliente = {
  id: string;
  user_id?: string;
  nome: string;
  email: string;
  telefone?: string;
  cidade?: string;
  bairro?: string;
  status?: string; // e.g., "novo", "qualificado", "visita", "proposta", "ganho", "perdido"
  tipologia?: string; // e.g., "studio", "1-quarto", "2-quartos", "casa"
  faixa_renda?: string; // e.g., "ate-5k", "5k-10k"
  origem?: string; // e.g., "meta", "google", "indicacao"
  timeframe?: string; // e.g., "imediato", "3-meses"
  parcela_estimada?: number;
  entrada_estimada?: number;
  score?: number;
  ultimo_contato?: string; // ISO string for timestamp
  visitas_agendadas?: number;
  propensao?: string; // e.g., "muito-alta", "alta", "media", "baixa", "convertido"
  tipo_interesse?: string; // e.g., "compra", "aluguel"
  orcamento_min?: number;
  orcamento_max?: number;
  preferencias_tipo?: string[]; // ARRAY of text
  preferencias_bairros?: string[]; // ARRAY of text
  preferencias_quartos_min?: number;
  preferencias_quartos_max?: number;
  preferencias_area_min?: number;
  preferencias_area_max?: number;
  perfil?: string;
  avatar_url?: string;
  created_at?: string; // ISO string for timestamp
};
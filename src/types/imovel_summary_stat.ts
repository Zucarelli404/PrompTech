export type ImovelSummaryStat = {
  id: string;
  company_id: string;
  total_imoveis: number;
  valor_total_portfolio: number;
  receita_mensal_aluguel: number;
  taxa_ocupacao: number;
  tempo_medio_venda: number;
  rentabilidade_media: number;
  created_at?: string;
};
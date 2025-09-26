export type PerformanceImovelTipo = {
  id: string;
  company_id?: string; // Adicionado company_id
  type: string;
  sales: number;
  avg_price: number;
  performance_score: number;
  created_at?: string;
};
export type InsightMercado = {
  id: string;
  titulo: string;
  descricao: string;
  tipo: "oportunidade" | "tendencia" | "estabilidade" | "alerta";
  urgencia: "alta" | "media" | "baixa";
  impacto: string;
  created_at?: string;
};
export type EstatisticasGeraisDemanda = {
  id: string;
  demanda_media_geral: number;
  variacao_media_precos: number;
  tempo_medio_busca: number;
  total_procuras: number;
  regioes_em_alta: number;
  oportunidades_detectadas: number;
  created_at?: string;
};
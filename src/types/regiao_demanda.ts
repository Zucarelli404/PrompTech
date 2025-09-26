export type RegiaoDemanda = {
  id: string;
  bairro: string;
  demanda: number;
  tendencia: "muito_alta" | "alta" | "media" | "baixa";
  preco_medio: number;
  variacao: number;
  imoveis_disponiveis: number;
  procuras: number;
  perfil: string;
  tipo_preferido: string;
  faixa_etaria: string;
  renda_media: number;
  tempo_busca: number;
  coordenadas_lat: number;
  coordenadas_lng: number;
  created_at?: string;
};
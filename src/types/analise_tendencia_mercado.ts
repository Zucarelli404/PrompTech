export type AnaliseTendenciaMercado = {
  id: string;
  company_id: string;
  type: 'Tendência' | 'Oportunidade' | 'Alerta';
  title: string;
  description: string;
  created_at?: string;
};
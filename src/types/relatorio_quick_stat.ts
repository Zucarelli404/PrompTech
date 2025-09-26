export type RelatorioQuickStat = {
  id: string;
  company_id: string;
  name: string;
  value: string;
  icon_name?: string; // Nome do ícone Lucide React
  color?: string; // Cor para o ícone, e.g., 'text-green-500'
  created_at?: string;
};
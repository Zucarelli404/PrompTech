export type DashboardSummaryStat = {
  id: string;
  company_id: string;
  title: string;
  value: string;
  description?: string;
  trend?: 'up' | 'down' | 'neutral';
  trend_value?: string;
  icon_name?: string; // Nome do ícone Lucide React
  variant?: 'success' | 'warning' | 'danger' | 'default';
  created_at?: string;
};
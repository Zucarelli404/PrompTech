export type DashboardTimeSeriesData = {
  id: string;
  company_id: string;
  date_label: string;
  value: number;
  secondary_value?: number;
  created_at?: string;
};
export type Alerta = {
  id: string;
  user_id?: string;
  title: string;
  description?: string;
  type?: "success" | "warning" | "danger" | "info";
  priority?: "high" | "medium" | "low";
  timestamp?: string; // ISO string for timestamp
  is_read?: boolean;
  created_at?: string;
};
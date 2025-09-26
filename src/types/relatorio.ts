export type Relatorio = {
  id: string;
  user_id?: string;
  name: string;
  description?: string;
  type?: string;
  frequency?: string;
  last_generated?: string; // ISO string for timestamp
  next_run?: string; // ISO string for timestamp
  status?: string;
  recipients?: string[]; // ARRAY of text
  config?: object; // JSONB type in Supabase
  created_at?: string;
};
export type Profile = {
  id: string;
  first_name?: string;
  last_name?: string;
  avatar_url?: string;
  role?: 'user' | 'admin' | 'superadmin'; // Adicionando papéis explícitos
  company_id?: string;
  created_at?: string;
  updated_at?: string;
};
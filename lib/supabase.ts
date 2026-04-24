import { createClient } from '@supabase/supabase-js';

const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseUrl = rawUrl.trim().replace(/\/+$/, '');
const supabaseAnonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim();

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  size: string;
  category: string;
  gender: 'Herr' | 'Dame' | 'Unisex';
  condition: 'Neu' | 'Gebraucht';
  status: 'verfügbar' | 'reserviert' | 'verkauft';
  image_url: string;
  created_at: string;
};

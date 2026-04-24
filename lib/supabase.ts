import { createClient } from '@supabase/supabase-js';

function normalizeSupabaseUrl(input: string): string {
  const trimmed = (input || '').trim();
  if (!trimmed) return '';
  try {
    const u = new URL(trimmed);
    return `${u.protocol}//${u.host}`;
  } catch {
    return trimmed.replace(/\/+$/, '');
  }
}

const supabaseUrl = normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL || '');
const supabaseAnonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim();

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  original_price: number | null;
  size: string;
  category: string;
  gender: 'Herr' | 'Dame' | 'Unisex';
  condition: 'Neu' | 'Gebraucht';
  status: 'verfügbar' | 'reserviert' | 'verkauft';
  image_url: string;
  created_at: string;
};

export function getDiscountPercent(product: Pick<Product, 'price' | 'original_price'>): number {
  if (!product.original_price || product.original_price <= product.price) return 0;
  return Math.round((1 - product.price / product.original_price) * 100);
}

export function formatEuro(value: number): string {
  return value.toFixed(2).replace('.', ',') + ' €';
}

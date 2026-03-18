import { supabase } from './supabase';
import { PropertyData } from '@/types/property';

// Maps a DB row (snake_case) to PropertyData (camelCase)
function mapRow(row: Record<string, unknown>): PropertyData {
  const type = row.type as 'sale' | 'rent';
  const price = Number(row.price);

  return {
    id: row.id as string,
    slug: (row.slug as string) || (row.id as string),
    title: row.title as string,
    location: row.location as string,
    price,
    beds: Number(row.beds),
    baths: Number(row.baths),
    area: Number(row.area),
    images: (row.images as string[]) || [],
    badge: row.badge as string | undefined,
    type,
    isFeatured: row.is_featured as boolean,
  };
}

export const PAGE_SIZE = 6;

export interface PaginatedProperties {
  properties: PropertyData[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
}

export async function getProperties(page: number = 1): Promise<PaginatedProperties> {
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const { data, error, count } = await supabase
    .from('properties')
    .select('*', { count: 'exact' })
    .eq('is_featured', false)
    .order('created_at', { ascending: true })
    .range(from, to);

  if (error) throw new Error(`Error fetching properties: ${error.message}`);

  const totalCount = count ?? 0;
  return {
    properties: (data ?? []).map(mapRow),
    totalCount,
    totalPages: Math.ceil(totalCount / PAGE_SIZE),
    currentPage: page,
  };
}

export async function getFeaturedProperties(): Promise<PropertyData[]> {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('is_featured', true)
    .order('created_at', { ascending: true });

  if (error) throw new Error(`Error fetching featured properties: ${error.message}`);
  return (data ?? []).map(mapRow);
}

export async function getPropertyBySlug(slug: string): Promise<PropertyData | null> {
  // Primero intentamos buscar exactamente por el slug
  let result = await supabase
    .from('properties')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  // Si no se encuentra y el slug introducido parece un ID de fallback, 
  // hacemos un segundo intento buscando por id
  if (!result.data) {
    result = await supabase
      .from('properties')
      .select('*')
      .eq('id', slug)
      .maybeSingle();
  }

  const { data, error } = result;

  if (error) {
    console.error(`Error fetching property by slug/id: ${error.message}`);
    return null;
  }
  return data ? mapRow(data) : null;
}

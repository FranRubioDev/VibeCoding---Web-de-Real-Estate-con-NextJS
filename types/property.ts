export interface PropertyData {
  id: string;
  slug: string;
  title: string;
  location: string;
  price: number;
  beds: number;
  baths: number;
  area: number;
  images: string[];
  badge?: string;
  type: 'sale' | 'rent';
  isFeatured?: boolean;
}

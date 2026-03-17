export interface PropertyData {
  id: string;
  title: string;
  location: string;
  price: number;
  priceFormatter?: (price: number) => string;
  beds: number;
  baths: number;
  area: number;
  imageUrl: string;
  imageAlt: string;
  badge?: string;
  type: 'sale' | 'rent';
  isFeatured?: boolean;
}

export type CategoryFilter =
  | 'all'
  | 'launch-harvest'
  | 'tees'
  | 'polos-hats'
  | 'fleece'
  | 'wildlife'
  | 'elephant-shop'
  | 'sets';

export type SeasonFilter = 'all' | 'spring-summer' | 'fall-winter';

export type ToneFamily = 'forest-sage' | 'sand-camel' | 'espresso-onyx';

export type SortOption = 'curated' | 'price-asc' | 'price-desc';

export interface ProductMedia {
  src: string;
  srcSm: string;
  alt: string;
  focalPosition?: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryFilter, 'all' | 'launch-harvest'>;
  categoryLabel: string;
  season: Exclude<SeasonFilter, 'all'> | 'year-round';
  seasonLabel: string;
  toneFamily: ToneFamily;
  price: number;
  tag?: string;
  isLaunchHarvest?: boolean;
  conservationNote?: string;
  description: string;
  fabricSpec: string;
  originNote: string;
  fitNote: string;
  sizes: string[];
  colors: ProductColor[];
  images: ProductMedia[];
  complementaryIds: string[];
  stylingNote: string;
  etsyUrl?: string;
}


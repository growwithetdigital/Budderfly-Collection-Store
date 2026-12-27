export type CategoryFilter =
  | 'all'
  | 'tees'
  | 'hoodies-fleece'
  | 'polo-staples'
  | 'jackets-layers'
  | 'headwear'
  | 'home'
  | 'accessories'
  | 'sanctuary'
  | 'elephant-shop';

export type ProductCategory = Exclude<CategoryFilter, 'all' | 'elephant-shop'>;

export type SeasonFilter = 'all' | 'spring-summer' | 'fall-winter';

export type ToneFamily = 'forest-sage' | 'sand-camel' | 'espresso-onyx';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export type GiftPersonGroup =
  | 'the-plant-manager'
  | 'the-host'
  | 'the-collector'
  | 'housewarming'
  | 'for-anybody';

export interface ProductMedia {
  src: string;
  srcSm: string;
  alt: string;
  focalPosition?: string;
}

export interface ProductColor {
  name: string;
  hex: string;
  secondaryHex?: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  categoryLabel: string;
  season: Exclude<SeasonFilter, 'all'> | 'year-round';
  seasonLabel: string;
  toneFamily: ToneFamily;
  price: number;
  priceMax?: number;
  tag?: string;
  isInauguralCore?: boolean;
  isOrganic?: boolean;
  comingSoon?: boolean;
  isElephantShop?: boolean;
  description: string;
  seoDescription: string;
  fabricSpec: string;
  materialNote: string;
  originNote: string;
  fitNote: string;
  fitLabel: string;
  sizes: string[];
  colors: ProductColor[];
  images: ProductMedia[];
  colorImages?: Record<string, ProductMedia>;
  complementaryIds: string[];
  stylingNote: string;
  giftGroups?: GiftPersonGroup[];
  etsyUrl: string;
  etsyShareSaveUrl: string;
}

export interface GiftGuideSet {
  id: string;
  name: string;
  priceLabel: string;
  description: string;
  items: {
    productId: string;
    label: string;
  }[];
  image: string;
  imageAlt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export function formatProductPrice(product: Pick<Product, 'price'>): string {
  return Number.isInteger(product.price) ? `$${product.price}` : `$${product.price.toFixed(2)}`;
}

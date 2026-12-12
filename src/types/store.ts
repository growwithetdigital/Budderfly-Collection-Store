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
}

export interface CartItem {
  key: string;
  productId: string;
  size: string;
  colorName: string;
  colorHex: string;
  quantity: number;
}

export type PaymentMethod = 'card' | 'express' | 'cod';

export type ShippingTier = 'standard' | 'express';

export interface CheckoutFormState {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  shippingTier: ShippingTier;
  paymentMethod: PaymentMethod;
  cardLast4: string;
  giftBag: boolean;
  giftNote: string;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  items: Array<{
    productId: string;
    name: string;
    sku: string;
    size: string;
    colorName: string;
    quantity: number;
    unitPrice: number;
    image: ProductMedia;
  }>;
  subtotal: number;
  discount: number;
  shippingCost: number;
  tax: number;
  total: number;
  shippingTier: ShippingTier;
  paymentMethod: PaymentMethod;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  giftBag: boolean;
  giftNote?: string;
}

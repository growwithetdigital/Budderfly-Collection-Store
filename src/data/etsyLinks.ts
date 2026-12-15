/**
 * Configurable Etsy Storefront & Per-Product Listing URLs
 * -------------------------------------------------------
 * Paste each live Etsy listing URL (e.g. 'https://www.etsy.com/listing/1234567890/...')
 * alongside its product ID below as you add your 30 listings.
 * Any empty entry automatically directs visitors to ETSY_SHOP_URL.
 */

export const ETSY_SHOP_URL = 'https://www.etsy.com/shop/BudderflyCollection';

export const ETSY_PRODUCT_URLS: Record<string, string> = {
  'plant-manager-tee': '',
  'budderfly-crest-polo': '',
  'botanical-dad-hat': '',
  'sanctuary-elephant-tee': '',
  'sanctuary-elephant-hoodie': '',
  'nocturne-panther-hoodie': '',
  'sanctuary-chimp-tee': '',
  'budderfly-cursive-hoodie': '',
  'organic-script-tee': '',
  'organic-mineral-hoodie': '',
  'couture-crest-tee': '',
  'plant-manager-beanie': '',
  'espresso-crest-hoodie': '',
  'elephant-chronicle-crew': '',
  'atelier-timepiece-set': '',
  'local-farmers-tee': '',
  'love-heritage-hoodie': '',
};

export function getProductEtsyUrl(product: { id: string; etsyUrl?: string }): string {
  const direct = product.etsyUrl?.trim();
  if (direct) return direct;

  const mapped = ETSY_PRODUCT_URLS[product.id]?.trim();
  if (mapped) return mapped;

  return ETSY_SHOP_URL;
}

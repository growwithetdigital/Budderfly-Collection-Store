import { SITE_CONFIG, buildEtsyUrl } from '../config/siteConfig';

/**
 * Configurable Per-Product Etsy Share & Save URLs
 * -----------------------------------------------
 * Leave entries empty ('') to link every "Buy on Etsy" button to
 * SITE_CONFIG.etsyStoreUrl ('REPLACE_ME_ETSY_STORE_URL').
 * When you're ready to link an individual listing, paste its Etsy
 * Share & Save URL next to its slug below.
 * UTM parameters are attached automatically by buildEtsyUrl().
 */

export const ETSY_SHOP_URL = SITE_CONFIG.etsyStoreUrl;

export const ETSY_SHARE_SAVE_URLS: Record<string, string> = {
  // Tees
  'plant-manager-tee': '',
  'support-your-local-farmers-tee': '',
  'plant-based-tee': '',
  'love-botanical-tee': '',
  'homegrown-couture-crest-tee': '',
  'morning-tee': '',
  'evening-tee': '',
  'elephant-ambassador-tee': '',
  'retro-wave-tee': '',
  'embroidered-leaf-tee': '',
  'organic-leaf-tee': '',
  'organic-cotton-mineral-dye-tee': '',
  'budderfly-graphic-tee': '',
  'leaf-script-tee': '',
  'classic-budderfly-tee': '',
  'botanical-crest-tee': '',

  // Hoodies & Fleece
  'elephant-sanctuary-hoodie': '',
  'love-botanical-hoodie': '',
  'lion-sanctuary-hoodie': '',
  'panther-sanctuary-hoodie': '',
  'rhino-sanctuary-hoodie': '',
  'chimp-sanctuary-hoodie': '',
  'organic-cotton-mineral-dye-hoodie': '',
  'organic-sweatshirt-leaf-cuff': '',
  'organic-hoodie-leaf-cuff': '',
  'organic-zip-thru-hoodie': '',
  'heavyweight-jogger-pants': '',
  'budderfly-cursive-hoodie': '',
  'leaf-monogram-crewneck': '',
  'botanical-dial-pullover': '',
  'espresso-crest-hoodie': '',
  'classic-budderfly-hoodie': '',

  // Polo & Knitwear
  'embroidered-leaf-polo': '',
  'embroidered-leaf-quarter-zip': '',
  'knitted-leaf-sweater': '',
  'knitted-leaf-cardigan': '',
  'knitted-leaf-sweater-vest': '',

  // Headwear
  'embroidered-leaf-dad-hat': '',
  'organic-leaf-dad-hat': '',
  'organic-leaf-beanie': '',
  'organic-bucket-hat': '',
  'plant-based-trucker-hat': '',
  'botanical-snapback-cap': '',
  'budderfly-knit-beanie': '',

  // Jackets
  'duck-cloth-work-jacket': '',
  'sherpa-jacket': '',
  'sherpa-vest': '',

  // Home ("Budderfly at Home")
  'lumbar-pillow-wheat': '',
  'square-pillow-sand': '',
  'sherpa-throw-blanket': '',
  'woven-leaf-tapestry': '',
  'framed-poster-12x16': '',
  'oakmoss-amber-candle': '',
  'botanical-soy-candle': '',
  'embroidered-apron': '',
  'organic-apron': '',
  'farmers-tea-towel': '',
  'ceramic-mug': '',
  'stoneware-coaster-set': '',

  // Accessories
  'estate-canvas-tote': '',
  'hardcover-journal': '',
  'leaf-logo-crew-socks-cream': '',
  'leaf-monogram-crew-socks-forest': '',
  'embroidered-leaf-socks': '',
  'leaf-monogram-scarf': '',
  'embroidered-leaf-scarf': '',
  'leaf-monogram-swim-trunks': '',
  'knitted-leaf-pet-sweater': '',
};

export function getProductEtsyUrl(product: {
  id: string;
  slug?: string;
  etsyShareSaveUrl?: string;
}): string {
  const key = product.slug || product.id;
  const direct = product.etsyShareSaveUrl?.trim();
  const mapped = ETSY_SHARE_SAVE_URLS[key]?.trim();
  return buildEtsyUrl(key, direct || mapped || undefined);
}

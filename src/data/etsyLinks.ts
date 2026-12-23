import { SITE_CONFIG, buildEtsyUrl } from '../config/siteConfig';

/**
 * Direct Etsy Listing URLs + Per-Product Share & Save Config
 * ----------------------------------------------------------
 * Every live product links straight to its exact Etsy listing URL (`ETSY_PRODUCT_URLS`).
 * When Eric pastes a Share & Save deep link from the Etsy dashboard into
 * `ETSY_SHARE_SAVE_URLS` (or onto `product.etsyShareSaveUrl`), that link is used
 * automatically instead of `etsyUrl`.
 * UTM parameters are attached cleanly by buildEtsyUrl().
 */

export const ETSY_SHOP_URL = SITE_CONFIG.etsyStoreUrl;

export const ETSY_PRODUCT_URLS: Record<string, string> = {
  // Tees (16)
  'botanical-evening-tee':
    'https://www.etsy.com/listing/4646158359/botanical-evening-tee-minimalist',
  'botanical-morning-tee':
    'https://www.etsy.com/listing/4646158281/botanical-morning-tee-minimalist',
  'cultivate-botanical-tee':
    'https://www.etsy.com/listing/4646158563/cultivate-botanical-tee-minimalist',
  'embroidered-leaf-tee':
    'https://www.etsy.com/listing/4646148504/embroidered-leaf-tee-minimalist',
  'enjoy-budderfly-script-tee':
    'https://www.etsy.com/listing/4646150444/enjoy-budderfly-script-tee-vintage',
  'golden-hour-botanical-tee':
    'https://www.etsy.com/listing/4646149952/golden-hour-botanical-tee-roman-numeral',
  'grow-botanical-tee':
    'https://www.etsy.com/listing/4646158491/grow-botanical-tee-minimalist-typography',
  'hi-botanical-tee':
    'https://www.etsy.com/listing/4646149728/hi-botanical-tee-minimalist-typography',
  'love-botanical-tee':
    'https://www.etsy.com/listing/4646149410/love-botanical-tee-leaf-letter-graphic',
  'organic-cotton-t-shirt':
    'https://www.etsy.com/listing/4646150766/organic-cotton-t-shirt-mineral-dye',
  'plant-based-tee':
    'https://www.etsy.com/listing/4646158111/plant-based-tee-botanical-leaf-graphic',
  'plant-manager-tee':
    'https://www.etsy.com/listing/4646157947/plant-manager-tee-botanical-typography',
  'plant-wellness-tee':
    'https://www.etsy.com/listing/4646158173/plant-wellness-tee-minimalist-botanical',
  'recycle-botanical-tee':
    'https://www.etsy.com/listing/4646149534/recycle-botanical-tee-eco-leaf-graphic',
  'retro-wave-botanical-tee':
    'https://www.etsy.com/listing/4646150400/retro-wave-botanical-tee-garment-dyed',
  'support-your-local-farmers-tee':
    'https://www.etsy.com/listing/4646159035/support-your-local-farmers-tee-botanical',

  // Hoodies & Fleece (6)
  'enjoy-budderfly-hoodie':
    'https://www.etsy.com/listing/4646158853/enjoy-budderfly-hoodie-vintage-script',
  'golden-hour-pullover':
    'https://www.etsy.com/listing/4646148678/golden-hour-pullover-heavyweight-fleece',
  'heavyweight-jogger-pants': 'https://www.etsy.com/listing/4646157439',
  'love-botanical-hoodie':
    'https://www.etsy.com/listing/4646149318/love-botanical-hoodie-leaf-letter',
  'organic-cotton-hoodie':
    'https://www.etsy.com/listing/4646159633/organic-cotton-cannabis-hoodie-mineral',
  'organic-zip-hoodie': 'https://www.etsy.com/listing/4646148024',

  // Polo & Staples (1)
  'embroidered-leaf-polo':
    'https://www.etsy.com/listing/4646151280/embroidered-leaf-polo-botanical-crest',
  'embroidered-leaf-button-down-shirt':
    'https://www.etsy.com/listing/4646588155/embroidered-leaf-button-down-shirt-mens',

  // Jackets & Layers (3)
  'embroidered-leaf-duck-cloth-work-jacket':
    'https://www.etsy.com/listing/4646156339/embroidered-leaf-duck-cloth-work-jacket',
  'embroidered-leaf-quarter-zip-pullover':
    'https://www.etsy.com/listing/4646157075/embroidered-leaf-quarter-zip-pullover',
  'embroidered-leaf-quilted-jacket':
    'https://www.etsy.com/listing/4646632999/embroidered-leaf-quilted-jacket-mens',

  // Headwear (7)
  'classic-cuffed-beanie':
    'https://www.etsy.com/listing/4646151364/classic-cuffed-beanie-embroidered',
  'embroidered-leaf-bucket-hat': 'https://www.etsy.com/listing/4646157925',
  'embroidered-leaf-classic-dad-hat':
    'https://www.etsy.com/listing/4646150838/embroidered-leaf-classic-dad-hat',
  'embroidered-leaf-corduroy-hat': 'https://www.etsy.com/listing/4646149172',
  'plant-based-trucker-cap':
    'https://www.etsy.com/listing/4646159489/plant-based-trucker-cap-organic-cannabis',
  'plant-manager-trucker-cap':
    'https://www.etsy.com/listing/4646150588/plant-manager-trucker-cap-organic',
  'two-tone-baseball-cap':
    'https://www.etsy.com/listing/4646159981/two-tone-baseball-cap-vintage-snapback',

  // Sanctuary / Elephant Shop (5)
  'surreal-smoke-chimp-hoodie':
    'https://www.etsy.com/listing/4646150176/surreal-smoke-chimp-hoodie-botanical-ape',
  'surreal-smoke-hoodie':
    'https://www.etsy.com/listing/4646157749/surreal-smoke-hoodie-botanical-elephant',
  'surreal-smoke-lion-hoodie':
    'https://www.etsy.com/listing/4646158795/surreal-smoke-lion-hoodie-botanical-lion',
  'surreal-smoke-panther-hoodie':
    'https://www.etsy.com/listing/4646150222/surreal-smoke-panther-hoodie-botanical',
  'surreal-smoke-rhino-hoodie':
    'https://www.etsy.com/listing/4646150258/surreal-smoke-rhino-hoodie-botanical',

  // Home (12)
  'canvas-wall-art-18x24':
    'https://www.etsy.com/listing/4646148128/canvas-wall-art-18x24-botanical-leaf',
  'the-painter-canvas-wall-art-24x24':
    'https://www.etsy.com/listing/4646510677/the-painter-canvas-wall-art-24x24-starry',
  'starry-night-canvas-wall-art-24x24':
    'https://www.etsy.com/listing/4646500288/starry-night-botanical-canvas-wall-art',
  'leaf-throw-pillow-wheat-sand': 'https://www.etsy.com/listing/4646147548',
  'lumbar-pillow':
    'https://www.etsy.com/listing/4646148408/lumbar-pillow-wheat-sand-single-leaf',
  'oakmoss-and-amber-candle':
    'https://www.etsy.com/listing/4646156447/oakmoss-and-amber-candle-frosted-glass',
  'sherpa-fleece-throw-blanket':
    'https://www.etsy.com/listing/4646156779/sherpa-fleece-throw-blanket-50x60-ivory',
  'tea-towel':
    'https://www.etsy.com/listing/4646148218/tea-towel-support-your-local-farmers',
  'organic-cotton-apron': 'https://www.etsy.com/listing/4646148876',
  'bath-sheet-towel':
    'https://www.etsy.com/listing/4646588443/bath-sheet-towel-oversized-cotton-terry',
  'hand-towel':
    'https://www.etsy.com/listing/4646588307/hand-towel-cotton-terry-fingertip-towel',
  'face-towel-washcloth':
    'https://www.etsy.com/listing/4646579602/face-towel-washcloth-13x13-single',
  'beach-towel':
    'https://www.etsy.com/listing/4646579760/beach-towel-single-botanical-leaf-corner',
  'embroidered-leaf-beach-throw':
    'https://www.etsy.com/listing/4646579900/embroidered-leaf-beach-throw-striped',

  // Accessories (16)
  'embroidered-leaf-scarf':
    'https://www.etsy.com/listing/4646148800/embroidered-leaf-scarf-heritage-prep',
  'embroidered-leaf-socks': 'https://www.etsy.com/listing/4646156599',
  'knitted-leaf-pet-sweater': 'https://www.etsy.com/listing/4646157169',
  'leaf-logo-crew-socks':
    'https://www.etsy.com/listing/4646148912/leaf-logo-crew-socks-cream-botanical',
  'leaf-monogram-crew-socks':
    'https://www.etsy.com/listing/4646157475/leaf-monogram-crew-socks-forest-all-over',
  'leaf-monogram-scarf':
    'https://www.etsy.com/listing/4646157557/leaf-monogram-scarf-mustard-gold',
  'leaf-monogram-scarf-forest-green':
    'https://www.etsy.com/listing/4646547128/leaf-monogram-scarf-forest-green',
  'estate-tote-bag':
    'https://www.etsy.com/listing/4646160492/estate-tote-bag-botanical-leaf-crest',
  'leaf-monogram-tie-cream':
    'https://www.etsy.com/listing/4646632837/leaf-monogram-tie-mens-necktie-green',
  'leaf-monogram-tie-gold-on-forest':
    'https://www.etsy.com/listing/4646632767/leaf-monogram-tie-mens-necktie-gold-leaf',
  'leaf-monogram-tie-khaki-tan':
    'https://www.etsy.com/listing/4646632695/leaf-monogram-tie-khaki-tan-mens-necktie',
  'leaf-monogram-tie-olive':
    'https://www.etsy.com/listing/4646631043/leaf-monogram-tie-olive-mens-necktie',
  'leaf-monogram-tie-espresso':
    'https://www.etsy.com/listing/4646621998/leaf-monogram-tie-espresso-brown-mens',
  'leaf-monogram-tie-navy':
    'https://www.etsy.com/listing/4646621930/leaf-monogram-tie-navy-mens-necktie',
  'leaf-monogram-tie-black':
    'https://www.etsy.com/listing/4646630807/leaf-monogram-tie-black-mens-necktie',
  'leaf-monogram-tie-antique-gold':
    'https://www.etsy.com/listing/4646630713/leaf-monogram-tie-antique-gold-mens',
  'leaf-monogram-tie-forest':
    'https://www.etsy.com/listing/4646621696/leaf-monogram-tie-forest-green-mens',
};

/**
 * Leave empty ('') until Eric pastes Share & Save links from the Etsy dashboard.
 */
export const ETSY_SHARE_SAVE_URLS: Record<string, string> = {
  'botanical-evening-tee': '',
  'botanical-morning-tee': '',
  'cultivate-botanical-tee': '',
  'embroidered-leaf-tee': '',
  'enjoy-budderfly-script-tee': '',
  'golden-hour-botanical-tee': '',
  'grow-botanical-tee': '',
  'hi-botanical-tee': '',
  'love-botanical-tee': '',
  'organic-cotton-t-shirt': '',
  'plant-based-tee': '',
  'plant-manager-tee': '',
  'plant-wellness-tee': '',
  'recycle-botanical-tee': '',
  'retro-wave-botanical-tee': '',
  'support-your-local-farmers-tee': '',
  'enjoy-budderfly-hoodie': '',
  'golden-hour-pullover': '',
  'heavyweight-jogger-pants': '',
  'love-botanical-hoodie': '',
  'organic-cotton-hoodie': '',
  'organic-zip-hoodie': '',
  'embroidered-leaf-polo': '',
  'embroidered-leaf-button-down-shirt': '',
  'embroidered-leaf-duck-cloth-work-jacket': '',
  'embroidered-leaf-quarter-zip-pullover': '',
  'embroidered-leaf-quilted-jacket': '',
  'classic-cuffed-beanie': '',
  'embroidered-leaf-bucket-hat': '',
  'embroidered-leaf-classic-dad-hat': '',
  'embroidered-leaf-corduroy-hat': '',
  'plant-based-trucker-cap': '',
  'plant-manager-trucker-cap': '',
  'two-tone-baseball-cap': '',
  'surreal-smoke-chimp-hoodie': '',
  'surreal-smoke-hoodie': '',
  'surreal-smoke-lion-hoodie': '',
  'surreal-smoke-panther-hoodie': '',
  'surreal-smoke-rhino-hoodie': '',
  'canvas-wall-art-18x24': '',
  'the-painter-canvas-wall-art-24x24': '',
  'starry-night-canvas-wall-art-24x24': '',
  'leaf-throw-pillow-wheat-sand': '',
  'lumbar-pillow': '',
  'oakmoss-and-amber-candle': '',
  'sherpa-fleece-throw-blanket': '',
  'tea-towel': '',
  'organic-cotton-apron': '',
  'bath-sheet-towel': '',
  'hand-towel': '',
  'face-towel-washcloth': '',
  'beach-towel': '',
  'embroidered-leaf-beach-throw': '',
  'embroidered-leaf-scarf': '',
  'embroidered-leaf-socks': '',
  'knitted-leaf-pet-sweater': '',
  'leaf-logo-crew-socks': '',
  'leaf-monogram-crew-socks': '',
  'leaf-monogram-scarf': '',
  'leaf-monogram-scarf-forest-green': '',
  'estate-tote-bag': '',
  'leaf-monogram-tie-cream': '',
  'leaf-monogram-tie-gold-on-forest': '',
  'leaf-monogram-tie-khaki-tan': '',
  'leaf-monogram-tie-olive': '',
  'leaf-monogram-tie-espresso': '',
  'leaf-monogram-tie-navy': '',
  'leaf-monogram-tie-black': '',
  'leaf-monogram-tie-antique-gold': '',
  'leaf-monogram-tie-forest': '',
};

export function getProductEtsyUrl(product: {
  id: string;
  slug?: string;
  etsyUrl?: string;
  etsyShareSaveUrl?: string;
}): string {
  const key = product.slug || product.id;
  const shareSave =
    product.etsyShareSaveUrl?.trim() || ETSY_SHARE_SAVE_URLS[key]?.trim();
  const directListing =
    product.etsyUrl?.trim() || ETSY_PRODUCT_URLS[key]?.trim();
  return buildEtsyUrl(key, shareSave || directListing || undefined);
}

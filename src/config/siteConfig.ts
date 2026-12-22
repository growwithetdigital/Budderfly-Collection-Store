/**
 * Single Source of Truth — Budderfly Collection Site Config
 * ---------------------------------------------------------
 * Per-product live Etsy listing URLs (`etsyUrl`) and empty
 * `etsyShareSaveUrl` fields live in `src/data/etsyLinks.ts` and
 * on each product in `src/data/catalog.ts`.
 *
 * Placeholders still needing live values:
 *   - etsyStoreUrl: fallback shop URL if a product has no direct URL
 *   - kitFormUrl:   Kit (ConvertKit) form POST URL for The Collector's Dispatch
 *   - ga4Id:        Google Analytics 4 Measurement ID (e.g. 'G-XXXXXXXXXX')
 */

export const SITE_CONFIG = {
  brandName: 'Budderfly Collection',
  tagline: 'Homegrown Couture',
  founderName: 'Eric Thomas',
  foundedYear: 2020,
  areaServed: 'Los Angeles, California',
  siteUrl: 'https://budderflycollection.com',
  supportEmail: 'concierge@budderflycollection.com',
  socialHandle: '@budderflycollection_',

  // Replace these placeholders with your live values
  etsyStoreUrl: 'REPLACE_ME_ETSY_STORE_URL',
  kitFormUrl: 'REPLACE_ME_KIT_FORM_URL',
  ga4Id: 'REPLACE_ME_GA4_ID',

  freeShippingThresholdUsd: 200,

  // Verbatim brand copy
  announcementText: 'Free U.S. shipping on orders $200+ · Checkout securely on Etsy',
  houseLine:
    'Rooted in nature. Inspired by sustainability. Committed to a better relationship with our planet.',
  trustBlock:
    'Checkout is secure on Etsy. Everything is made to order. We tell you exactly what each piece is made of.',
  betweenSizesNote: 'Between sizes? Size up for a relaxed fit.',
  shippingSummary:
    'Free U.S. shipping on orders $200+. Under $200, shipping is charged and calculated at checkout.',
  footerTagline: 'Los Angeles, California · Checkout securely on Etsy',
  giftGuideShippingLine: 'Orders $200 and up ship free in the U.S.',

  socialLinks: [
    { name: 'Instagram', url: 'https://www.instagram.com/budderflycollection_' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@budderflycollection_' },
    { name: 'YouTube', url: 'https://www.youtube.com/@budderflycollection_' },
    { name: 'X', url: 'https://x.com/budderflycollection_' },
    { name: 'Pinterest', url: 'https://www.pinterest.com/budderflycollection_/' },
    { name: 'Facebook', url: 'https://www.facebook.com/budderflycollection_' },
  ],
} as const;

export function isConfiguredValue(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length > 0 && !trimmed.startsWith('REPLACE_ME_');
}

/**
 * Builds an Etsy URL with campaign UTMs merged cleanly without altering
 * the listing ID or slug portion.
 */
export function buildEtsyUrl(productSlug: string, preferredUrl?: string): string {
  const base = (preferredUrl && preferredUrl.trim()) || SITE_CONFIG.etsyStoreUrl;
  const safeSlug = encodeURIComponent(productSlug || 'store');
  const utmQuery = `utm_source=budderfly-website&utm_medium=referral&utm_campaign=launch&utm_content=${safeSlug}`;

  if (base.startsWith('http://') || base.startsWith('https://')) {
    try {
      const url = new URL(base);
      url.searchParams.set('utm_source', 'budderfly-website');
      url.searchParams.set('utm_medium', 'referral');
      url.searchParams.set('utm_campaign', 'launch');
      url.searchParams.set('utm_content', productSlug || 'store');
      return url.toString();
    } catch {
      // Fallback below
    }
  }

  return base.includes('?') ? `${base}&${utmQuery}` : `${base}?${utmQuery}`;
}

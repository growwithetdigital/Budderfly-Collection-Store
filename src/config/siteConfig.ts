/**
 * Single Source of Truth — Budderfly Collection Site Config
 * ---------------------------------------------------------
 * Fill in the REPLACE_ME_* values below when ready:
 *   - etsyStoreUrl: your full Etsy shop URL (e.g. 'https://www.etsy.com/shop/BudderflyCollection')
 *   - kitFormUrl:   your Kit (ConvertKit) form POST URL for The Collector's Dispatch
 *   - ga4Id:        your Google Analytics 4 Measurement ID (e.g. 'G-XXXXXXXXXX')
 *
 * To link an individual product directly to its Etsy listing later,
 * paste its Share & Save URL inside `src/data/etsyLinks.ts`.
 */

export const SITE_CONFIG = {
  brandName: 'Budderfly Collection',
  tagline: 'Homegrown Couture',
  founderName: 'Eric Thomas',
  foundedYear: 2020,
  areaServed: 'Playa del Rey, California',
  siteUrl: 'https://budderfly-collection-store.vercel.app',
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
    'Free U.S. shipping on orders $200+. Under $200, shipping is calculated at checkout.',
  footerTagline: 'Black-owned · Playa del Rey, California · Checkout securely on Etsy',
  giftGuideShippingLine:
    'Orders $200 and up ship free in the U.S. Build a set, or don’t — either way, thank you.',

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
 * Builds an Etsy URL with campaign UTMs merged cleanly.
 * Uses the product's Share & Save URL when filled in; otherwise uses ETSY_STORE_URL.
 */
export function buildEtsyUrl(productSlug: string, shareSaveUrl?: string): string {
  const base = (shareSaveUrl && shareSaveUrl.trim()) || SITE_CONFIG.etsyStoreUrl;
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

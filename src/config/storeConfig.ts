import { SITE_CONFIG } from './siteConfig';

/**
 * Store Policy, Brand Copy & Concierge Settings
 * ---------------------------------------------
 * All plain-spoken copy synced with siteConfig.ts.
 */
export const STORE_CONFIG = {
  brand: {
    name: SITE_CONFIG.brandName,
    tagline: SITE_CONFIG.tagline,
    foundedYear: SITE_CONFIG.foundedYear,
    founder: SITE_CONFIG.founderName,
    areaServed: SITE_CONFIG.areaServed,
    siteUrl: SITE_CONFIG.siteUrl,
    socialHandle: SITE_CONFIG.socialHandle,
    supportEmail: SITE_CONFIG.supportEmail,
    newsletterEndpoint: SITE_CONFIG.kitFormUrl,
  },
  etsy: {
    shopUrl: SITE_CONFIG.etsyStoreUrl,
    freeShippingThresholdUsd: SITE_CONFIG.freeShippingThresholdUsd,
    freeShippingSummary: SITE_CONFIG.announcementText,
    checkoutFlow:
      'Look through sizes, colors, and fabric details right here. When you are ready, click Buy on Etsy on any piece to go straight to its Etsy listing and finish checkout safely in a new tab.',
    processingTime:
      'Everything is made to order. Each Etsy listing shows its own production and shipping window before you pay.',
    returnsPolicy:
      'Because items are made to order, returns and exchanges follow the shop policy shown on Etsy. Message us on Etsy or email concierge@budderflycollection.com if something arrives damaged or wrong.',
    internationalShipping:
      'Free U.S. shipping on all orders. For international orders, shipping is calculated at checkout on Etsy.',
  },
  philosophy: {
    core: 'Budderfly Collection — Homegrown Couture. A Black-owned fashion and home brand from Los Angeles, California. Cannabis culture deserves better representation. Changing perceptions without announcing that we are changing perceptions.',
    houseLine: SITE_CONFIG.houseLine,
    consciousLeaf:
      'One small green leaf on well-made clothes and home goods. Nothing loud. Made for people who take care of what they grow.',
    organicCotton: [
      'Breathable: natural cotton fibers let air move through cleanly all day.',
      'Comfortable: soft organic cotton feels good right out of the wash.',
      'Durable: well-knit cotton holds its collar and shape across years of wear.',
      'Lower-impact farming: grown without synthetic pesticides.',
    ],
  },
  concierge: {
    contactEmail: 'budderflywear@gmail.com',
    title: 'Budderfly Guide',
    subtitle: 'Instant Help · Style & Gift Quizzes',
    welcomeMessage:
      'Hey, welcome to Budderfly Collection. Pick a quick 2–3 question quiz or direct answer below — no waiting. Still have a question? You can message us straight at budderflywear@gmail.com.',
    starterChips: [
      'Find my piece (style, color, size)',
      'Gift ideas quiz',
      'Sizing & fit help',
      'Shipping, returns & exchanges',
    ],
  },
} as const;

import { ETSY_SHOP_URL } from '../data/etsyLinks';

/**
 * Central Storefront Policy, Brand Ethos & Concierge Configuration
 * ----------------------------------------------------------------
 * Update placeholder values marked with TODO below when your final
 * Etsy shop policies, support email, or newsletter backend are live.
 */
export const STORE_CONFIG = {
  brand: {
    name: 'Budderfly Collection',
    tagline: 'Homegrown Couture',
    foundedYear: 2020,
    founder: 'Eric Thomas',
    siteUrl: 'https://budderfly-collection-store.vercel.app',
    socialHandle: '@budderflycollection_',
    // Confirm/update support inbox if different from concierge@budderflycollection.com
    supportEmail: 'concierge@budderflycollection.com',
    // Optional: set a live POST endpoint (e.g., Mailchimp/Klaviyo/Formspree) to persist newsletter signups
    newsletterEndpoint: '' as string,
  },
  etsy: {
    shopUrl: ETSY_SHOP_URL,
    freeShippingThresholdUsd: 200,
    freeShippingSummary: 'Free Shipping on Orders Over $200',
    checkoutFlow:
      'Preview colorways, sizing, and fabric specs here, then click Buy on Etsy on any listing to complete payment safely on Etsy in a new tab. There is no on-site shopping cart or payment form.',
    // TODO: Confirm exact Etsy processing/transit times once all 30 listings are finalized
    processingTimePlaceholder:
      'Orders ship according to the processing window displayed on each individual Etsy listing (small-batch studio fulfillment; exact dispatch dates appear at Etsy checkout).',
    // TODO: Confirm exact Etsy return/exchange window once shop policies are finalized
    returnsPolicyPlaceholder:
      'Returns, exchanges, and cancellations are handled directly under the Budderfly Collection Etsy shop policy shown on each listing. Reach out via Etsy Messages or concierge@budderflycollection.com with order questions.',
    // TODO: Confirm exact international shipping regions offered on Etsy
    internationalShippingPlaceholder:
      'Domestic and international shipping options and rates are calculated directly inside Etsy checkout based on your delivery address.',
  },
  philosophy: {
    core: 'Homegrown Couture unites plant culture, refined tailoring, and restraint over loud logos—pieces meant to move smoothly from office hours and gallery visits to weekend leisure.',
    consciousLeaf:
      'Guided by The Conscious Leaf sensibility: calm confidence, respect for natural fibers, small-batch discipline, and thoughtful living without noise or excess.',
    everydayLuxury:
      'Quiet quality comes from substance—260–280gsm combed organic jersey, breathable cotton pique, 460–500gsm brushed fleece, clean shoulder seams, and balanced embroidery rather than oversized branding.',
    ecoFashion:
      'Actionable eco-fashion starts with buying fewer, longer-lasting silhouettes, washing cold inside-out, line drying to preserve fibers and embroidery, and choosing pesticide-free organic textiles and water-based inks.',
    organicCotton: [
      'Breathability: natural long-staple fibers circulate air cleanly for all-day comfort under blazers or worn solo.',
      'Comfort: ring-spun combed organic cotton feels smooth against the skin without harsh synthetic chemical residues.',
      'Durability: heavier 260–280gsm jerseys and 460–500gsm fleeces hold drape, collar structure, and stitch clarity across years of wear.',
      'Lower-impact farming: grown without synthetic pesticides, prioritizing healthier soil ecosystems and cleaner water stewardship.',
    ],
  },
  concierge: {
    endpoint: '/api/concierge',
    title: 'Atelier Concierge',
    subtitle: 'Styling, Organic Craft & Etsy Guide',
    welcomeMessage:
      'Welcome to Budderfly Collection. Ask about silhouettes, organic cotton care, sizing, gift ideas, or ordering via Etsy.',
    starterChips: [
      'Best polo or tee?',
      'Why organic cotton?',
      'Shipping & Etsy checkout',
      'Gift ideas under $75',
    ],
  },
} as const;

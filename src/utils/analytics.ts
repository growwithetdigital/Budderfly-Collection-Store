import { SITE_CONFIG, isConfiguredValue } from '../config/siteConfig';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __budderflyGaInitialized?: boolean;
  }
}

export function initAnalytics(): void {
  if (typeof window === 'undefined') return;
  if (window.__budderflyGaInitialized) return;
  if (!isConfiguredValue(SITE_CONFIG.ga4Id)) return;

  window.__budderflyGaInitialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', SITE_CONFIG.ga4Id, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(SITE_CONFIG.ga4Id)}`;
  document.head.appendChild(script);
}

export function trackEtsyClick(productSlug: string, price: number): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', 'etsy_click', {
    product_slug: productSlug,
    value: price,
    currency: 'USD',
  });
}

export function trackDispatchSignup(
  source: 'footer' | 'popup' | 'hero' | 'section_card' = 'footer'
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', 'dispatch_signup', {
    signup_source: source,
  });
}

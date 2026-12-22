import { SITE_CONFIG } from '../config/siteConfig';
import { getProductEtsyUrl } from '../data/etsyLinks';
import type { FaqItem, Product } from '../types/store';

interface MetaOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  ogType?: 'website' | 'product';
  jsonLd?: Record<string, unknown>[];
}

function setMetaTag(selector: string, attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applySeoMeta({
  title,
  description,
  path,
  image = '/assets/optimized/ralph-hero-lg.webp',
  ogType = 'website',
  jsonLd = [],
}: MetaOptions): void {
  if (typeof document === 'undefined') return;

  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const fullUrl = `${SITE_CONFIG.siteUrl}${cleanPath === '/' ? '/' : cleanPath}`;
  const absoluteImage = image.startsWith('http') ? image : `${SITE_CONFIG.siteUrl}${image}`;

  document.title = title;
  setMetaTag('meta[name="description"]', 'name', 'description', description);
  setCanonical(fullUrl);

  setMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', fullUrl);
  setMetaTag('meta[property="og:image"]', 'property', 'og:image', absoluteImage);

  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteImage);

  const scriptId = 'dynamic-json-ld';
  let scriptEl = document.head.querySelector<HTMLScriptElement>(`#${scriptId}`);
  if (jsonLd.length === 0) {
    scriptEl?.remove();
    return;
  }

  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = scriptId;
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }

  scriptEl.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': jsonLd,
  });
}

export function buildHomeJsonLd(): Record<string, unknown>[] {
  return [
    {
      '@type': 'Organization',
      '@id': `${SITE_CONFIG.siteUrl}/#organization`,
      name: SITE_CONFIG.brandName,
      alternateName: SITE_CONFIG.tagline,
      url: `${SITE_CONFIG.siteUrl}/`,
      logo: `${SITE_CONFIG.siteUrl}/assets/optimized/budderfly-logo.png`,
      description:
        'Budderfly Collection is a Black-owned fashion and home brand founded by Eric Thomas. Based in Los Angeles, California. Ships across the U.S.',
      foundingDate: String(SITE_CONFIG.foundedYear),
      founder: {
        '@type': 'Person',
        name: SITE_CONFIG.founderName,
      },
      areaServed: {
        '@type': 'City',
        name: SITE_CONFIG.areaServed,
      },
      sameAs: SITE_CONFIG.socialLinks.map((s) => s.url),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_CONFIG.siteUrl}/#website`,
      url: `${SITE_CONFIG.siteUrl}/`,
      name: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
      publisher: { '@id': `${SITE_CONFIG.siteUrl}/#organization` },
    },
  ];
}

export function buildCategoryJsonLd(categoryName: string, categoryPath: string): Record<string, unknown>[] {
  return [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_CONFIG.siteUrl}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: categoryName,
          item: `${SITE_CONFIG.siteUrl}${categoryPath}`,
        },
      ],
    },
  ];
}

export function buildProductJsonLd(product: Product): Record<string, unknown>[] {
  const etsyUrl = getProductEtsyUrl(product);
  const absoluteImage = product.images[0]?.src.startsWith('http')
    ? product.images[0].src
    : `${SITE_CONFIG.siteUrl}${product.images[0]?.src || '/assets/optimized/ralph-hero-lg.webp'}`;

  return [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_CONFIG.siteUrl}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: product.categoryLabel,
          item: `${SITE_CONFIG.siteUrl}/${product.category}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: product.name,
          item: `${SITE_CONFIG.siteUrl}/${product.category}/${product.slug}`,
        },
      ],
    },
    {
      '@type': 'Product',
      name: product.name,
      sku: product.sku,
      category: product.categoryLabel,
      brand: {
        '@type': 'Brand',
        name: SITE_CONFIG.brandName,
      },
      image: absoluteImage,
      description: product.seoDescription || product.description,
      offers: {
        '@type': 'Offer',
        priceCurrency: 'USD',
        price: Number.isInteger(product.price) ? String(product.price) : product.price.toFixed(2),
        availability: 'https://schema.org/InStock',
        url: etsyUrl,
      },
    },
  ];
}

export function buildFaqJsonLd(items: FaqItem[]): Record<string, unknown>[] {
  return [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_CONFIG.siteUrl}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'FAQ',
          item: `${SITE_CONFIG.siteUrl}/faq`,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ];
}

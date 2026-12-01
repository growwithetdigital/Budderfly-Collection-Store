import { Product } from '../types/store';

export const STORE_BANNER_MEDIA = {
  src: '/assets/optimized/banner-lg.webp',
  srcSm: '/assets/optimized/banner-sm.webp',
  alt: 'Budderfly Collection — Homegrown Couture, Sustainable Harvests, Organic Blends, Est. 2020',
};

export const BRAND_STORY = {
  headline: 'Budderfly Collection: Homegrown Couture for the Modern Cultivator & Connoisseur',
  eyebrow: 'Our Story · Est. 2020',
  paragraphs: [
    'Budderfly Collection was founded at the intersection of plant culture, modern design, and subtle craftsmanship. Born from homegrown cultivation roots, we create tailored apparel, everyday accessories, and studio art prints for people who appreciate art, culture, business casual style, and restraint over loud logos.',
    'We build pieces designed to move seamlessly through your day—from office hours and gallery visits to weekend leisure.',
  ],
};

export const CRAFT_PILLARS = [
  {
    index: '01',
    title: 'Made to Order',
    description:
      'Every garment and print is produced on demand to eliminate excess inventory and reduce manufacturing waste.',
  },
  {
    index: '02',
    title: 'Premium Construction',
    description:
      'We source structured heavyweight cottons, soft blends, and high-density embroidery threads built for daily wear.',
  },
  {
    index: '03',
    title: 'Original Design',
    description:
      'Every visual concept is created in-house, drawing inspiration from fine art, post-impressionist history, and plant heritage.',
  },
];

export const FOUNDER_PROFILE = {
  name: 'Eric Thomas',
  role: 'Owner',
  quote:
    'Clothes are functional, but true fashion makes a statement. I founded Budderfly Collection because a plant with this much utility deserves an elevated, sustainable voice.',
  image: {
    src: '/assets/optimized/founder-eric-lg.webp',
    srcSm: '/assets/optimized/founder-eric-sm.webp',
    alt: 'Eric Thomas, Owner of Budderfly Collection, in a tailored navy blazer and pocket square',
    focalPosition: 'center 14%',
  },
};

// Strictly unique model photography:
// Catalog (9 pieces) + Atelier Lookbook (4 chapters) = all 13 garment mockups used exactly once.
// Plant Manager in the blazer (16_681fca70) leads the catalog as the very first model seen.
export const PRODUCTS: Product[] = [
  {
    id: 'plant-manager-tee',
    sku: 'BC-TE-001',
    name: 'Plant Manager Tailored Tee',
    subtitle: '280gsm Combed Organic Cotton',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    price: 95,
    tag: 'Launch Feature',
    description:
      'Cut for structured layering beneath tailored houndstooth or wool outerwear. Features Budderfly Collection serif typography paired with our signature emerald botanical crest.',
    fabricSpec: '100% GOTS-Certified Organic Combed Cotton · 280 GSM Heavy Jersey',
    originNote: 'Small-batch harvest textile, enzyme-washed for a dry luxury drape.',
    fitNote: 'Tailored Atelier Fit — true to size with structured collar ribbing.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chalk Ivory', hex: '#F6F4EE' },
      { name: 'Espresso Ink', hex: '#1F1E1C' },
    ],
    images: [
      {
        src: '/assets/optimized/16_681fca70-lg.webp',
        srcSm: '/assets/optimized/16_681fca70-sm.webp',
        alt: 'Black model in tailored houndstooth blazer wearing Budderfly Collection Plant Manager Tailored Tee',
        focalPosition: 'center 16%',
      },
    ],
    complementaryIds: ['heritage-sanctuary-fleece', 'nocturne-panther-hoodie', 'atelier-timepiece-set'],
    stylingNote: 'Layer beneath structured tailoring or pair with our Launch Harvest heavyweight fleece.',
  },
  {
    id: 'heritage-sanctuary-fleece',
    sku: 'BC-FL-002',
    name: 'Sanctuary & Organic Fleece Capsule',
    subtitle: '480gsm Heavyweight Pullover',
    category: 'fleece',
    categoryLabel: 'Heavyweight Fleece',
    price: 195,
    tag: 'Signature Piece',
    description:
      'Equestrian-inspired restraint meets sustainable botanical culture. Available in Warm Sand Organic script or Onyx Black Savanna Elephant gallery print on heavyweight brushed fleece.',
    fabricSpec: '100% Organic Ring-Spun Cotton Fleece · 480 GSM',
    originNote: 'Botanical mineral dye process preserving natural cotton loft.',
    fitNote: 'Relaxed Estate Fit — clean structured drape.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Warm Sand (Organic)', hex: '#CBB89D' },
      { name: 'Onyx Black (Elephant)', hex: '#141414' },
    ],
    images: [
      {
        src: '/assets/optimized/20_75b4961f-lg.webp',
        srcSm: '/assets/optimized/20_75b4961f-sm.webp',
        alt: 'Two Black models wearing Budderfly Collection Warm Sand Organic Hoodie and Black Elephant Fleece',
        focalPosition: 'center 18%',
      },
    ],
    complementaryIds: ['plant-manager-tee', 'nocturne-panther-hoodie', 'atelier-timepiece-set'],
    stylingNote: 'Style with heavyweight fleece trousers or layer over the Plant Manager Tailored Tee.',
  },
  {
    id: 'nocturne-panther-hoodie',
    sku: 'BC-FL-003',
    name: 'Nocturne Panther Gallery Hoodie',
    subtitle: '500gsm Fine-Art Monochrome Capsule',
    category: 'fleece',
    categoryLabel: 'Heavyweight Fleece',
    price: 210,
    tag: 'Gallery Edition',
    description:
      'A collector-grade gallery plate screen-printed on jet-black brushed cotton. Features a nocturnal panther resting beneath moonlit branches illuminated by the emerald Budderfly Collection leaf.',
    fabricSpec: '100% Organic Ring-Spun Cotton · 500 GSM Heavyweight Fleece',
    originNote: 'High-density tonal ink print paired with crisp forest green accent.',
    fitNote: 'Oversized Gallery Drape — double-stitched seams for longevity.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [{ name: 'Onyx Black', hex: '#141414' }],
    images: [
      {
        src: '/assets/optimized/22_f3482366-lg.webp',
        srcSm: '/assets/optimized/22_f3482366-sm.webp',
        alt: 'Black female model wearing Budderfly Collection Nocturne Panther Gallery Hoodie in Onyx Black',
        focalPosition: 'center 16%',
      },
    ],
    complementaryIds: ['plant-manager-tee', 'heritage-sanctuary-fleece', 'atelier-timepiece-set'],
    stylingNote: 'Contrast against monochrome denim and layer over the Chalk Ivory Plant Manager Tee.',
  },
  {
    id: 'atelier-timepiece-set',
    sku: 'BC-ST-004',
    name: 'The 4:20 Atelier Timepiece Set',
    subtitle: 'Homegrown Couture Crewneck & Short',
    category: 'sets',
    categoryLabel: 'Atelier Sets',
    price: 240,
    tag: 'Launch Harvest',
    description:
      'Conceived inside the Budderfly Collection pattern room, this matching ivory fleece ensemble spotlights our signature horology dial with Indica and Sativa botanical markers.',
    fabricSpec: '100% Sustainable Organic Fleece · 440 GSM Raglan Crewneck & Lounge Short',
    originNote: 'Produced in numbered atelier runs with precision water-based ink.',
    fitNote: 'Archival Lounge Silhouette — slightly cropped hem and sculpted raglan sleeve.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Raw Ecru', hex: '#F2EFE6' },
      { name: 'Oatmeal Stone', hex: '#DDD6C7' },
    ],
    images: [
      {
        src: '/assets/optimized/24_1ef2b104-lg.webp',
        srcSm: '/assets/optimized/24_1ef2b104-sm.webp',
        alt: 'Black female model in pattern studio wearing Budderfly Collection 4:20 Timepiece crewneck and shorts',
        focalPosition: 'center 15%',
      },
    ],
    complementaryIds: ['heritage-sanctuary-fleece', 'plant-manager-tee', 'recycle-atelier-tee'],
    stylingNote: 'Wear as a cohesive two-piece studio ensemble or anchor the crewneck with tailored trousers.',
  },
  {
    id: 'recycle-atelier-tee',
    sku: 'BC-TE-005',
    name: 'Recycle Botanical Atelier Tee',
    subtitle: '255gsm Sustainable Ring-Spun Cotton',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    price: 88,
    description:
      'Crafted from circular blended organic cotton fibers. Clean horizontal wordmark punctuated by the ascending emerald leaf emblem.',
    fabricSpec: '70% Organic Cotton / 30% Recycled Textile Blend · 255 GSM',
    originNote: 'Closed-loop water conservation dyeing and compostable atelier packaging.',
    fitNote: 'Tailored Classic Fit — polished sleeve length ideal for tucking.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Optic White', hex: '#FFFFFF' },
      { name: 'Forest Green', hex: '#1B4332' },
    ],
    images: [
      {
        src: '/assets/optimized/18_8f891399-lg.webp',
        srcSm: '/assets/optimized/18_8f891399-sm.webp',
        alt: 'Outdoor editorial portrait wearing Budderfly Collection Recycle Botanical Atelier Tee',
        focalPosition: 'center 16%',
      },
    ],
    complementaryIds: ['plant-manager-tee', 'love-heritage-tee', 'atelier-timepiece-set'],
    stylingNote: 'Tuck cleanly into houndstooth trousers with an espresso leather belt.',
  },
  {
    id: 'love-heritage-hoodie',
    sku: 'BC-FL-006',
    name: 'The Love Botanical Hoodie',
    subtitle: '480gsm Brushed French Terry',
    category: 'fleece',
    categoryLabel: 'Heavyweight Fleece',
    price: 185,
    tag: 'Atelier Favorite',
    description:
      'Heavyweight brushed fleece finished with the Budderfly Collection architectural LOVE monogram, anchored by the emerald botanical crest at its center.',
    fabricSpec: '100% Organic Ring-Spun French Terry · 480 GSM Double-Lined Hood',
    originNote: 'Pre-shrunk, cross-grain side gussets, antique brass aglets.',
    fitNote: 'Relaxed Luxury Fit — dropped shoulder with structured ribbed cuffs.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Cloud White', hex: '#F8F9FA' },
      { name: 'Sage Meadow', hex: '#7A906E' },
    ],
    images: [
      {
        src: '/assets/optimized/17_c64bbd95-lg.webp',
        srcSm: '/assets/optimized/17_c64bbd95-sm.webp',
        alt: 'Model wearing Budderfly Collection The Love Botanical Hoodie in Cloud White fleece',
        focalPosition: 'center 22%',
      },
    ],
    complementaryIds: ['love-heritage-tee', 'plant-based-tee', 'local-farmers-tee'],
    stylingNote: 'Pair with crisp chalk denim or layer over the matching Love Botanical Layering Tee.',
  },
  {
    id: 'plant-based-tee',
    sku: 'BC-TE-007',
    name: 'Plant Based Studio Tee',
    subtitle: '260gsm Relaxed Botanical Jersey',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    price: 88,
    description:
      'Effortless studio jersey featuring refined serif typography anchored by the emerald leaf emblem. Spun from breathable long-staple organic yarns for year-round wear.',
    fabricSpec: '100% Long-Staple Organic Cotton · 260 GSM Garment-Washed Jersey',
    originNote: 'Breathable open-weave finish with soft hand-feel from first wear.',
    fitNote: 'Relaxed Studio Cut — gentle drop shoulder with clean crew neckline.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chalk White', hex: '#F7F7F5' },
      { name: 'Forest Green', hex: '#1B4332' },
    ],
    images: [
      {
        src: '/assets/optimized/21_ed053098-lg.webp',
        srcSm: '/assets/optimized/21_ed053098-sm.webp',
        alt: 'Botanical garden editorial portrait featuring Budderfly Collection Plant Based Studio Tee',
        focalPosition: 'center center',
      },
    ],
    complementaryIds: ['local-farmers-tee', 'love-heritage-hoodie', 'recycle-atelier-tee'],
    stylingNote: 'Pair with wide-leg vintage indigo or tuck into pleated wool trousers for editorial ease.',
  },
  {
    id: 'local-farmers-tee',
    sku: 'BC-TE-008',
    name: 'Support Your Local Farmers Tee',
    subtitle: '270gsm Archival Collegiate Print',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    price: 92,
    tag: 'Heritage Archive',
    description:
      'A Budderfly Collection tribute to small-batch artisanal cultivators. Set in sweeping heritage collegiate arch serif lettering cradling our emerald botanical emblem.',
    fabricSpec: '100% Organic Heritage Cotton · 270 GSM Heavy Jersey',
    originNote: 'Celebrating sustainable family farms and regenerative soil stewardship.',
    fitNote: 'Classic Straight Cut — clean vintage proportion through shoulder and hem.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Optic White', hex: '#FFFFFF' },
      { name: 'Heather Ash', hex: '#B4B6B9' },
    ],
    images: [
      {
        src: '/assets/optimized/27_a09eb454-lg.webp',
        srcSm: '/assets/optimized/27_a09eb454-sm.webp',
        alt: 'Studio portrait wearing Budderfly Collection Support Your Local Farmers Tee',
        focalPosition: 'center 20%',
      },
    ],
    complementaryIds: ['plant-based-tee', 'atelier-timepiece-set', 'love-heritage-hoodie'],
    stylingNote: 'Natural companion to raw selvedge denim and open sage overshirts.',
  },
  {
    id: 'love-heritage-tee',
    sku: 'BC-TE-009',
    name: 'The Love Botanical Layering Tee',
    subtitle: '245gsm Lightweight Organic Cotton',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    price: 85,
    description:
      'Breathable everyday layering essential featuring the Budderfly Collection vertical LOVE monogram and emerald leaf crest.',
    fabricSpec: '100% Organic Combed Cotton · 245 GSM',
    originNote: 'Soft-touch water-based screen finish designed for warm-weather travel.',
    fitNote: 'Effortless Classic Fit — designed for crisp layering under overshirts.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Optic White', hex: '#FFFFFF' },
      { name: 'Sage Leaf', hex: '#889C7C' },
    ],
    images: [
      {
        src: '/assets/optimized/23_9657ccdc-lg.webp',
        srcSm: '/assets/optimized/23_9657ccdc-sm.webp',
        alt: 'Outdoor lifestyle portrait wearing Budderfly Collection The Love Botanical Layering Tee',
        focalPosition: 'center 22%',
      },
    ],
    complementaryIds: ['love-heritage-hoodie', 'local-farmers-tee', 'plant-based-tee'],
    stylingNote: 'Layer beneath sage cotton overshirts or linen tailoring with court sneakers.',
  },
];

// Dedicated 4-column editorial lookbook imagery — never repeated in the product catalog
export const ATELIER_LOOKBOOK = [
  {
    id: 'look-duo',
    title: '01. Launch Harvest Duo',
    caption: 'Studio silhouettes pairing Local Farmers and Plant Based organic jersey.',
    productId: 'local-farmers-tee',
    image: {
      src: '/assets/optimized/19_1bca624b-lg.webp',
      srcSm: '/assets/optimized/19_1bca624b-sm.webp',
      alt: 'Black studio duo featuring Budderfly Collection Local Farmers and Plant Based tees',
      focalPosition: 'center 22%',
    },
  },
  {
    id: 'look-collective',
    title: '02. Organic Collective',
    caption: 'Long-staple combed organic cotton essentials cut for every wardrobe.',
    productId: 'heritage-sanctuary-fleece',
    image: {
      src: '/assets/optimized/28_3af88d31-lg.webp',
      srcSm: '/assets/optimized/28_3af88d31-sm.webp',
      alt: 'Budderfly Collection collective studio portrait in Organic Crest silhouettes',
      focalPosition: 'center 20%',
    },
  },
  {
    id: 'look-fulfillment',
    title: '03. Conscious Dispatch',
    caption: 'Hand-packed in plastic-free parcels directly from the Budderfly Collection studio.',
    productId: 'recycle-atelier-tee',
    image: {
      src: '/assets/optimized/26_713414b0-lg.webp',
      srcSm: '/assets/optimized/26_713414b0-sm.webp',
      alt: 'Budderfly Collection studio fulfillment packing sustainable orders',
      focalPosition: 'center 20%',
    },
  },
  {
    id: 'look-overcoat',
    title: '04. Atelier Layering',
    caption: 'Heavy organic cotton jersey tailored to anchor structured wool overcoats.',
    productId: 'plant-manager-tee',
    image: {
      src: '/assets/optimized/25_19faffe1-lg.webp',
      srcSm: '/assets/optimized/25_19faffe1-sm.webp',
      alt: 'Editorial portrait in tailored wool coat layered over Budderfly Collection jersey',
      focalPosition: 'center 20%',
    },
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getComplementaryProducts(
  productIds: string[],
  excludeIds: string[] = [],
  limit = 3
): Product[] {
  const excluded = new Set(excludeIds);
  const candidates: Product[] = [];

  for (const id of productIds) {
    const product = getProductById(id);
    if (product && !excluded.has(product.id) && !candidates.some((c) => c.id === product.id)) {
      candidates.push(product);
    }
  }

  for (const id of productIds) {
    const product = getProductById(id);
    if (!product) continue;
    for (const compId of product.complementaryIds) {
      const comp = getProductById(compId);
      if (comp && !excluded.has(comp.id) && !candidates.some((c) => c.id === comp.id)) {
        candidates.push(comp);
      }
      if (candidates.length >= limit) break;
    }
    if (candidates.length >= limit) break;
  }

  if (candidates.length < limit) {
    for (const product of PRODUCTS) {
      if (!excluded.has(product.id) && !candidates.some((c) => c.id === product.id)) {
        candidates.push(product);
      }
      if (candidates.length >= limit) break;
    }
  }

  return candidates.slice(0, limit);
}

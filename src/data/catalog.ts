import { Product } from '../types/store';

export const STORE_BANNER_IMAGE = '/assets/aistudio/Screenshot_2026-11-27_12.54.40_PM_3152b861.png';

export const PRODUCTS: Product[] = [
  {
    id: 'plant-manager-tee',
    sku: 'BC-TE-001',
    name: 'Plant Manager Tailored Tee',
    subtitle: '280gsm Combed Organic Cotton',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    price: 95,
    tag: 'House Signature',
    description:
      'Cut for structured layering beneath tailored houndstooth or wool outerwear. Features our house serif typography paired with the hand-illustrated emerald Budderfly botanical crest.',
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
        src: '/assets/aistudio/16_681fca70.png',
        alt: 'Model wearing Plant Manager Tailored Tee under a houndstooth blazer',
        cropMode: 'portrait-inset',
        focalPosition: 'center 18%',
      },
      {
        src: '/assets/aistudio/25_19faffe1.png',
        alt: 'Editorial portrait wearing Plant Manager Tee under a tailored grey wool coat',
        cropMode: 'portrait-inset',
        focalPosition: 'center 22%',
      },
    ],
    complementaryIds: ['atelier-timepiece-set', 'recycle-atelier-tee', 'organic-tracksuit-hoodie'],
    stylingNote: 'Layer beneath structured wool tailoring or pair with the Raw Ecru Timepiece Lounge Short.',
  },
  {
    id: 'love-heritage-hoodie',
    sku: 'BC-FL-002',
    name: 'The Love Botanical Hoodie',
    subtitle: '480gsm Brushed French Terry',
    category: 'fleece',
    categoryLabel: 'Heavyweight Fleece',
    price: 185,
    tag: 'Atelier Favorite',
    description:
      'Heavyweight winter-weight fleece finished with our iconic architectural LOVE monogram, substituting the house emerald leaf-butterfly emblem at its center.',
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
        src: '/assets/aistudio/17_c64bbd95.png',
        alt: 'Model wearing The Love Botanical Hoodie in Cloud White brushed fleece',
        cropMode: 'portrait-inset',
        focalPosition: 'center 25%',
      },
      {
        src: '/assets/aistudio/23_9657ccdc.png',
        alt: 'Outdoor lifestyle styling of The Love Botanical typography tee with sage overshirt',
        cropMode: 'portrait-inset',
        focalPosition: 'center 22%',
      },
    ],
    complementaryIds: ['love-heritage-tee', 'plant-based-tee', 'local-farmers-tee'],
    stylingNote: 'Pair with crisp chalk denim or layer over the matching Love Heritage Tee for transitional warmth.',
  },
  {
    id: 'atelier-timepiece-set',
    sku: 'BC-ST-003',
    name: 'The 4:20 Atelier Timepiece Set',
    subtitle: 'Homegrown Couture Crewneck & Short',
    category: 'sets',
    categoryLabel: 'Atelier Sets',
    price: 240,
    tag: 'Limited Harvest',
    description:
      'Conceived inside our pattern room, this matching ivory fleece ensemble spotlights the Budderfly Horology dial with Indica & Sativa botanical markers set perpetually at the afternoon hour.',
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
        src: '/assets/aistudio/24_1ef2b104.png',
        alt: 'Model inside pattern studio wearing Budderfly Homegrown Couture 4:20 Timepiece crewneck and matching shorts',
        cropMode: 'portrait-inset',
        focalPosition: 'center 15%',
      },
    ],
    complementaryIds: ['organic-tracksuit-hoodie', 'plant-manager-tee', 'recycle-atelier-tee'],
    stylingNote: 'Wear as a cohesive two-piece studio ensemble or anchor the crewneck with tailored pleated trousers.',
  },
  {
    id: 'organic-tracksuit-hoodie',
    sku: 'BC-FL-004',
    name: 'Organic Leaf Signature Hoodie',
    subtitle: 'Sandstone Heavyweight Fleece',
    category: 'fleece',
    categoryLabel: 'Heavyweight Fleece',
    price: 195,
    tag: 'Signature Piece',
    description:
      'Minimalist equestrian-inspired restraint meets sustainable botanical culture. Warm sandstone organic fleece finished with crisp chest typography and the emerald Budderfly emblem.',
    fabricSpec: '100% Unbleached Organic Cotton Fleece · 460 GSM',
    originNote: 'Botanical mineral dye process preserving natural cotton softness.',
    fitNote: 'Relaxed Estate Fit — clean boxy drape without drawcord clutter.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Warm Sand', hex: '#CBB89D' },
      { name: 'Chalk White', hex: '#F5F4F0' },
    ],
    images: [
      {
        src: '/assets/aistudio/20_75b4961f.png',
        alt: 'Editorial duo wearing Warm Sand Organic Leaf Signature Hoodie and Black Savanna Elephant fleece',
        cropMode: 'portrait-inset',
        focalPosition: 'right 20%',
      },
      {
        src: '/assets/aistudio/28_3af88d31.png',
        alt: 'Group editorial lookbook featuring the Organic Leaf crest across crisp white heavyweight cotton',
        cropMode: 'portrait-inset',
        focalPosition: 'center 25%',
      },
    ],
    complementaryIds: ['organic-crest-tee', 'atelier-timepiece-set', 'savanna-elephant-hoodie'],
    stylingNote: 'Designed to pair seamlessly with neutral sandstone fleece bottoms or crisp white Organic Crest tees.',
  },
  {
    id: 'nocturne-panther-hoodie',
    sku: 'BC-FL-005',
    name: 'Nocturne Panther Gallery Hoodie',
    subtitle: 'Fine-Art Monochrome Capsule',
    category: 'fleece',
    categoryLabel: 'Heavyweight Fleece',
    price: 210,
    tag: 'Gallery Edition',
    description:
      'A collector-grade gallery plate screen-printed on jet-black brushed cotton. Features a nocturnal panther resting beneath moonlit branches illuminated by a single emerald Budderfly leaf.',
    fabricSpec: '100% Organic Ring-Spun Cotton · 500 GSM Heavyweight Fleece',
    originNote: 'High-density tonal ink print paired with crisp forest green accent.',
    fitNote: 'Oversized Gallery Drape — double-stitched seams for longevity.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [{ name: 'Onyx Black', hex: '#141414' }],
    images: [
      {
        src: '/assets/aistudio/22_f3482366.png',
        alt: 'Model wearing Nocturne Panther Gallery Hoodie in Onyx Black with monochrome artwork',
        cropMode: 'portrait-inset',
        focalPosition: 'center 18%',
      },
    ],
    complementaryIds: ['plant-manager-tee', 'savanna-elephant-hoodie', 'plant-based-tee'],
    stylingNote: 'Contrast against monochrome black denim and layer over the Chalk Ivory Plant Manager Tee.',
  },
  {
    id: 'savanna-elephant-hoodie',
    sku: 'BC-FL-006',
    name: 'Savanna Elephant Gallery Hoodie',
    subtitle: 'Monochrome Wildlife Capsule',
    category: 'fleece',
    categoryLabel: 'Heavyweight Fleece',
    price: 210,
    tag: 'Gallery Edition',
    description:
      'Part of our monochrome wildlife sanctuary series. Rendered in dramatic charcoal engraving tones with an emerald botanical highlight resting at the tip of the trunk.',
    fabricSpec: '100% Organic Ring-Spun Cotton · 500 GSM Heavyweight Fleece',
    originNote: 'Paired in our lookbook with heavyweight cuffed atelier joggers.',
    fitNote: 'Oversized Gallery Drape — relaxed chest and structured waistband.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [{ name: 'Onyx Black', hex: '#141414' }],
    images: [
      {
        src: '/assets/aistudio/20_75b4961f.png',
        alt: 'Model leaning against architectural tile wall wearing Black Savanna Elephant Gallery Hoodie',
        cropMode: 'portrait-inset',
        focalPosition: 'left 20%',
      },
    ],
    complementaryIds: ['organic-tracksuit-hoodie', 'nocturne-panther-hoodie', 'local-farmers-tee'],
    stylingNote: 'Style alongside matching black fleece trousers and crisp white leather court sneakers.',
  },
  {
    id: 'plant-based-tee',
    sku: 'BC-TE-007',
    name: 'Plant Based Studio Tee',
    subtitle: 'Relaxed Botanical Jersey',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    price: 88,
    description:
      'Effortless studio jersey featuring refined serif typography anchored by the vibrant Budderfly leaf emblem. Spun from breathable long-staple organic yarns for year-round wear.',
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
        src: '/assets/aistudio/21_ed053098.png',
        alt: 'Moody ivy garden editorial portrait featuring Plant Based Studio Tee',
        cropMode: 'landscape-inset',
        focalPosition: 'center center',
      },
      {
        src: '/assets/aistudio/19_1bca624b.png',
        alt: 'Studio duo wearing Plant Based Tee and Support Your Local Farmers Tee',
        cropMode: 'portrait-inset',
        focalPosition: 'right 20%',
      },
    ],
    complementaryIds: ['local-farmers-tee', 'love-heritage-hoodie', 'recycle-atelier-tee'],
    stylingNote: 'Pair with wide-leg vintage indigo or tuck into pleated wool trousers for editorial ease.',
  },
  {
    id: 'local-farmers-tee',
    sku: 'BC-TE-008',
    name: 'Support Your Local Farmers Tee',
    subtitle: 'Archival Collegiate Arch Print',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    price: 92,
    tag: 'Heritage Archive',
    description:
      'A tribute to small-batch artisanal cultivators. Set in sweeping heritage collegiate arch serif lettering cradling our emerald botanical emblem.',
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
        src: '/assets/aistudio/27_a09eb454.png',
        alt: 'Studio portrait featuring Support Your Local Farmers Tee in Optic White',
        cropMode: 'portrait-inset',
        focalPosition: 'center 20%',
      },
      {
        src: '/assets/aistudio/19_1bca624b.png',
        alt: 'Model wearing Support Your Local Farmers Tee paired with vintage denim',
        cropMode: 'portrait-inset',
        focalPosition: 'left 25%',
      },
    ],
    complementaryIds: ['plant-based-tee', 'atelier-timepiece-set', 'love-heritage-hoodie'],
    stylingNote: 'Natural companion to raw selvedge denim and open sage overshirts.',
  },
  {
    id: 'recycle-atelier-tee',
    sku: 'BC-TE-009',
    name: 'Recycle Botanical Atelier Tee',
    subtitle: 'Sustainable Ring-Spun Cotton',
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
        src: '/assets/aistudio/18_8f891399.png',
        alt: 'Outdoor editorial shot of Recycle Botanical Atelier Tee paired with houndstooth trousers',
        cropMode: 'portrait-inset',
        focalPosition: 'center 18%',
      },
      {
        src: '/assets/aistudio/26_713414b0.png',
        alt: 'Atelier workshop candid packing custom shipment in Recycle Botanical Tee',
        cropMode: 'portrait-inset',
        focalPosition: 'center 25%',
      },
    ],
    complementaryIds: ['plant-manager-tee', 'organic-crest-tee', 'atelier-timepiece-set'],
    stylingNote: 'Tuck cleanly into houndstooth trousers with an espresso leather belt.',
  },
  {
    id: 'organic-crest-tee',
    sku: 'BC-TE-010',
    name: 'Organic Crest Ensemble Tee',
    subtitle: 'Signature Atelier Core',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    price: 90,
    description:
      'Our foundational core silhouette worn across the atelier lookbook. Clean serif proportion balanced by the signature leaf-butterfly crest.',
    fabricSpec: '100% Certified Organic Pima Blend · 275 GSM',
    originNote: 'Double-needle collar construction built for enduring seasonal wear.',
    fitNote: 'Modern Boxy Atelier Cut — crisp drape that holds structure.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Optic White', hex: '#FFFFFF' },
      { name: 'Heather Grey', hex: '#A5A8AA' },
    ],
    images: [
      {
        src: '/assets/aistudio/28_3af88d31.png',
        alt: 'Four models in editorial studio portrait wearing Organic Crest Ensemble Tees',
        cropMode: 'portrait-inset',
        focalPosition: 'center 22%',
      },
    ],
    complementaryIds: ['organic-tracksuit-hoodie', 'plant-manager-tee', 'nocturne-panther-hoodie'],
    stylingNote: 'Wear solo with vintage indigo or layer underneath the Sandstone Organic Leaf Hoodie.',
  },
  {
    id: 'love-heritage-tee',
    sku: 'BC-TE-011',
    name: 'The Love Botanical Tee',
    subtitle: 'Lightweight Organic Layering Tee',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    price: 85,
    description:
      'Breathable everyday layering essential sporting our vertical LOVE monogram with the emerald leaf crest.',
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
        src: '/assets/aistudio/23_9657ccdc.png',
        alt: 'Outdoor couple portrait wearing The Love Botanical Tee styled under a sage overshirt',
        cropMode: 'portrait-inset',
        focalPosition: 'center 25%',
      },
    ],
    complementaryIds: ['love-heritage-hoodie', 'local-farmers-tee', 'plant-based-tee'],
    stylingNote: 'Layer beneath linen or sage cotton overshirts with tailored linen shorts.',
  },
];

export const ATELIER_LOOKBOOK = [
  {
    id: 'look-tailored',
    title: '01. Harvest Tailoring',
    caption: 'Structured houndstooth outerwear softened by 280gsm organic jersey.',
    productId: 'plant-manager-tee',
    image: {
      src: '/assets/aistudio/25_19faffe1.png',
      alt: 'Chiaroscuro editorial portrait in grey coat over Plant Manager Tee',
      cropMode: 'portrait-inset' as const,
      focalPosition: 'center 20%',
    },
  },
  {
    id: 'look-pattern',
    title: '02. The Pattern Room',
    caption: 'From archival pattern blocks to numbered 440gsm fleece sets.',
    productId: 'atelier-timepiece-set',
    image: {
      src: '/assets/aistudio/24_1ef2b104.png',
      alt: 'Inside the Budderfly pattern studio wearing the 4:20 Timepiece Set',
      cropMode: 'portrait-inset' as const,
      focalPosition: 'center 15%',
    },
  },
  {
    id: 'look-fulfillment',
    title: '03. Conscious Dispatch',
    caption: 'Packed by hand in sustainable craft parcels from our studio.',
    productId: 'recycle-atelier-tee',
    image: {
      src: '/assets/aistudio/26_713414b0.png',
      alt: 'Budderfly studio team packing orders wearing the Recycle Botanical Tee',
      cropMode: 'portrait-inset' as const,
      focalPosition: 'center 22%',
    },
  },
  {
    id: 'look-collective',
    title: '04. Organic Collective',
    caption: 'Pure long-staple cotton silhouettes cut for every wardrobe.',
    productId: 'organic-crest-tee',
    image: {
      src: '/assets/aistudio/28_3af88d31.png',
      alt: 'Collective editorial portrait wearing Organic Crest Ensemble Tees',
      cropMode: 'portrait-inset' as const,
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

  // Fallback curated recommendations if cart only contains items referencing each other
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

import { Product } from '../types/store';

export const STORE_BANNER_MEDIA = {
  src: '/assets/optimized/hero-lg.webp',
  srcSm: '/assets/optimized/hero-sm.webp',
  alt: 'Budderfly Collection — Homegrown Couture showroom wall featuring framed tailored portraits, hanging ivy, and organic cotton garments on a brass rack, Est. 2020',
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

export const BUTTERFLY_SERIES = {
  eyebrow: 'The Butterfly Heritage Series',
  headline: 'A Signature Icon Tailored Across Every Season',
  intro:
    'Inspired by timeless country-club knitwear icons, our illustrated Budderfly botanical crest dresses the part—shifting gracefully between Spring / Summer linen verandas and Fall / Winter wool layering.',
  artwork: {
    src: '/assets/optimized/butterfly-crest-lg.webp',
    srcSm: '/assets/optimized/butterfly-crest-sm.webp',
    alt: 'Budderfly Collection Heritage Butterfly illustration dressed in a dark forest herringbone blazer, striped tie, and sand chinos',
    focalPosition: 'center 22%',
  },
  chapters: [
    {
      index: '01',
      season: 'Spring / Summer',
      title: 'The Veranda Cultivator',
      description:
        'Crisp combed cotton polos ($65), washed sage twill dad caps ($35), and lightweight 280gsm tees ($30) stitched in sunlit moss, sand, and chalk ivory.',
      productId: 'budderfly-crest-polo',
    },
    {
      index: '02',
      season: 'Fall / Winter',
      title: 'The Gallery Patron',
      description:
        'Structured 480–500gsm fleece hoodies ($75) in roasted espresso, warm sand, and deep onyx cut to sit effortlessly beneath tailored wool overcoats.',
      productId: 'espresso-crest-hoodie',
    },
    {
      index: '03',
      season: 'Year-Round Classic',
      title: 'The Blazer Underlay',
      description:
        'Tailored jersey tees ($30) engineered with ribbed necklines that hold their crisp frame inside boardrooms, showrooms, and art galleries.',
      productId: 'plant-manager-tee',
    },
  ],
};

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

export const TRADE_FAQS = [
  {
    question: 'What pricing tiers does Budderfly Collection offer?',
    answer:
      'Signature tailored tees are $30, embroidered botanical dad hats are $35, embroidered pique polo shirts are $65, and heavyweight organic fleece hoodies are $75.',
  },
  {
    question: 'How does your Printify and Printful made-to-order model work?',
    answer:
      'Each piece is printed or embroidered on demand through verified Printify and Printful production partners when an order is placed—eliminating deadstock warehouse waste while maintaining tight embroidery and color consistency.',
  },
  {
    question: 'Do you carry both Spring / Summer and Fall / Winter pieces?',
    answer:
      'Yes. Warm-weather releases center on breathable organic pique polos, tailored 280gsm tees, and washed twill caps, while Fall / Winter spotlights 480–500gsm brushed fleece hoodies and layered lounge sets.',
  },
  {
    question: 'Do you partner with corporate gifting teams and independent shops?',
    answer:
      'Yes. We serve both Fortune 500 executive gifting programs and local independent boutiques with flexible on-demand allocations, custom gift bags, and dedicated studio support.',
  },
  {
    question: 'How do I claim Launch Harvest savings and Free Shipping?',
    answer:
      'Enter code Harvest20 at checkout for 20% off Launch Harvest orders. Standard orders over $200 automatically qualify for Free Shipping.',
  },
];

// Strictly unique model photography across every item and editorial chapter.
// Plant Manager in the blazer (16_681fca70) leads the catalog as the very first model seen,
// followed by a predominantly African American editorial cast in upscale earth tones.
export const PRODUCTS: Product[] = [
  {
    id: 'plant-manager-tee',
    sku: 'BC-TE-001',
    name: 'Plant Manager Tailored Tee',
    subtitle: '280gsm Combed Cotton · Spring / Summer & Year-Round',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    season: 'spring-summer',
    seasonLabel: 'Spring / Summer',
    toneFamily: 'sand-camel',
    price: 30,
    tag: 'Launch Feature',
    description:
      'Tailored to sit cleanly beneath houndstooth, wool, or linen jackets. Pairs understated serif lettering with our emerald botanical emblem on substantial combed jersey.',
    fabricSpec: '100% Combed Ring-Spun Cotton · Structured Rib Collar',
    originNote: 'Produced on demand via verified fulfillment partners to eliminate overstock.',
    fitNote: 'Tailored Fit — clean shoulder seam that stays flat under suiting.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chalk Ivory', hex: '#F6F4EE' },
      { name: 'Warm Sand', hex: '#CBB89D' },
      { name: 'Espresso Bark', hex: '#3B2B22' },
    ],
    images: [
      {
        src: '/assets/optimized/16_681fca70-lg.webp',
        srcSm: '/assets/optimized/16_681fca70-sm.webp',
        alt: 'Black male model in tailored houndstooth blazer wearing Budderfly Collection Plant Manager Tailored Tee',
        focalPosition: 'center 16%',
      },
    ],
    complementaryIds: ['budderfly-crest-polo', 'botanical-dad-hat', 'espresso-crest-hoodie'],
    stylingNote: 'Wear beneath an unstructured earth-tone blazer or pair with the Botanical Dad Hat.',
  },
  {
    id: 'budderfly-crest-polo',
    sku: 'BC-PL-002',
    name: 'Budderfly Crest Embroidered Polo',
    subtitle: 'Fine-Knit Pique · Spring / Summer Flagship',
    category: 'polos-hats',
    categoryLabel: 'Embroidered Polos',
    season: 'spring-summer',
    seasonLabel: 'Spring / Summer',
    toneFamily: 'forest-sage',
    price: 65,
    tag: 'Butterfly Series',
    description:
      'Where private-club tailoring meets homegrown plant heritage. Features a high-density gold and emerald embroidered Budderfly crest over breathable organic pique cotton.',
    fabricSpec: '100% Organic Cotton Pique · High-Density Chest Embroidery',
    originNote: 'Embroidered to order with archival multi-stitch thread clarity.',
    fitNote: 'Classic Polo Cut — structured three-button placket and clean ribbed sleeve.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Forest Pine', hex: '#183626' },
      { name: 'Warm Sand', hex: '#CBB89D' },
      { name: 'Chalk Ivory', hex: '#F6F4EE' },
    ],
    images: [
      {
        src: '/assets/optimized/polo-forest-lg.webp',
        srcSm: '/assets/optimized/polo-forest-sm.webp',
        alt: 'Black male model on a sunlit stone terrace wearing Forest Pine Budderfly Crest Embroidered Polo and pleated sand trousers',
        focalPosition: 'center 14%',
      },
    ],
    complementaryIds: ['botanical-dad-hat', 'plant-manager-tee', 'espresso-crest-hoodie'],
    stylingNote: 'Tuck into pleated sand linen trousers for outdoor receptions or pair with raw denim.',
  },
  {
    id: 'botanical-dad-hat',
    sku: 'BC-HT-003',
    name: 'Botanical Crest Embroidered Dad Hat',
    subtitle: 'Washed Twill · Year-Round Essential',
    category: 'polos-hats',
    categoryLabel: 'Headwear',
    season: 'year-round',
    seasonLabel: 'All-Season Essential',
    toneFamily: 'forest-sage',
    price: 35,
    tag: 'Most Gifted',
    description:
      'Low-profile six-panel dad cap crafted in garment-washed brushed cotton twill. Finished at center crown with crisp emerald botanical threadwork and an antique brass buckle.',
    fabricSpec: '100% Brushed Chino Cotton Twill · Unstructured Low Profile',
    originNote: 'Embroidered individually on demand; adjustable antique brass strap.',
    fitNote: 'One Size Fits Most — relaxed curved brim shaped for daily wear.',
    sizes: ['OS'],
    colors: [
      { name: 'Washed Sage', hex: '#7A8670' },
      { name: 'Warm Sand', hex: '#CBB89D' },
      { name: 'Espresso Bark', hex: '#3B2B22' },
    ],
    images: [
      {
        src: '/assets/optimized/dad-hat-lg.webp',
        srcSm: '/assets/optimized/dad-hat-sm.webp',
        alt: 'Black female model wearing Washed Sage Botanical Crest Embroidered Dad Hat with camel coat',
        focalPosition: 'center 16%',
      },
    ],
    complementaryIds: ['budderfly-crest-polo', 'plant-manager-tee', 'espresso-crest-hoodie'],
    stylingNote: 'Tops off linen polos in warm weather or layered wool coats through Fall and Winter.',
  },
  {
    id: 'espresso-crest-hoodie',
    sku: 'BC-FL-004',
    name: 'Espresso Crest Heavyweight Hoodie',
    subtitle: '480gsm Brushed Fleece · Fall / Winter',
    category: 'fleece',
    categoryLabel: 'Heavyweight Fleece',
    season: 'fall-winter',
    seasonLabel: 'Fall / Winter',
    toneFamily: 'espresso-onyx',
    price: 75,
    tag: 'Fall / Winter',
    description:
      'Cold-weather earth-tone fleece engineered to layer neatly under wool overcoats. Cut in rich roasted espresso cotton with an ivory and gold crest embroidered at the chest.',
    fabricSpec: '85% Organic Combed Cotton / 15% Recycled Poly · 480 GSM Fleece',
    originNote: 'Finished on demand with dense double-lined hood and reinforced cuffs.',
    fitNote: 'Tailored Heavyweight Fit — warm without bulky sleeve bunching under coats.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Espresso Bark', hex: '#3B2B22' },
      { name: 'Olive Moss', hex: '#4B563C' },
      { name: 'Onyx Charcoal', hex: '#1B1B1B' },
    ],
    images: [
      {
        src: '/assets/optimized/autumn-hoodie-lg.webp',
        srcSm: '/assets/optimized/autumn-hoodie-sm.webp',
        alt: 'Black male model wearing Espresso Crest Heavyweight Hoodie under a charcoal wool overcoat',
        focalPosition: 'center 14%',
      },
    ],
    complementaryIds: ['botanical-dad-hat', 'budderfly-crest-polo', 'plant-manager-tee'],
    stylingNote: 'Layer under heather charcoal wool tailoring with dark olive trousers.',
  },
  {
    id: 'heritage-sanctuary-fleece',
    sku: 'BC-FL-005',
    name: 'Sanctuary & Organic Fleece Hoodie',
    subtitle: '480gsm Heavyweight Pullover · Fall / Winter',
    category: 'fleece',
    categoryLabel: 'Heavyweight Fleece',
    season: 'fall-winter',
    seasonLabel: 'Fall / Winter',
    toneFamily: 'sand-camel',
    price: 75,
    tag: 'Signature Capsule',
    description:
      'Quiet estate minimalism meets rich botanical culture. Offered in Warm Sand with our signature Organic script or Onyx Black with the Savanna Elephant fine-art plate.',
    fabricSpec: 'Organic Ring-Spun Cotton Blend · 480 GSM Brushed Interior',
    originNote: 'Made to order with mineral-inspired earth pigments for lasting richness.',
    fitNote: 'Relaxed Fit — roomy chest and crisp ribbed cuffs built for cool days.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Warm Sand', hex: '#CBB89D' },
      { name: 'Onyx Charcoal', hex: '#141414' },
    ],
    images: [
      {
        src: '/assets/optimized/20_75b4961f-lg.webp',
        srcSm: '/assets/optimized/20_75b4961f-sm.webp',
        alt: 'Two Black male models wearing Warm Sand Organic Hoodie and Onyx Elephant Fleece Hoodie',
        focalPosition: 'center 18%',
      },
    ],
    complementaryIds: ['botanical-dad-hat', 'plant-manager-tee', 'nocturne-panther-hoodie'],
    stylingNote: 'Pair Warm Sand fleece with tonal knit trousers or olive utility chinos.',
  },
  {
    id: 'nocturne-panther-hoodie',
    sku: 'BC-FL-006',
    name: 'Nocturne Panther Gallery Hoodie',
    subtitle: '500gsm Fine-Art Monochrome · Fall / Winter',
    category: 'fleece',
    categoryLabel: 'Heavyweight Fleece',
    season: 'fall-winter',
    seasonLabel: 'Fall / Winter',
    toneFamily: 'espresso-onyx',
    price: 75,
    tag: 'Gallery Edition',
    description:
      'Original fine-art monochrome illustration printed on deep onyx brushed cotton. Depicts a panther resting beneath moonlit branches and a luminous emerald leaf.',
    fabricSpec: 'Organic Cotton Heavyweight Fleece · High-Definition Water-Based Print',
    originNote: 'Printed to order with durable soft-hand inks that keep fine tonal shading.',
    fitNote: 'Oversized Drape — reinforced seams built for crisp silhouette retention.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Onyx Charcoal', hex: '#141414' },
      { name: 'Forest Pine', hex: '#183626' },
    ],
    images: [
      {
        src: '/assets/optimized/22_f3482366-lg.webp',
        srcSm: '/assets/optimized/22_f3482366-sm.webp',
        alt: 'Black female model wearing Budderfly Collection Nocturne Panther Gallery Hoodie',
        focalPosition: 'center 16%',
      },
    ],
    complementaryIds: ['plant-manager-tee', 'botanical-dad-hat', 'espresso-crest-hoodie'],
    stylingNote: 'Anchor with indigo denim and let a Chalk Ivory tee collar show cleanly underneath.',
  },
  {
    id: 'atelier-timepiece-set',
    sku: 'BC-ST-007',
    name: 'The 4:20 Atelier Timepiece Set',
    subtitle: '440gsm Fleece Crewneck & Short · Lounge Set',
    category: 'sets',
    categoryLabel: 'Atelier Sets',
    season: 'year-round',
    seasonLabel: 'All-Season Essential',
    toneFamily: 'sand-camel',
    price: 85,
    tag: 'Studio Edition',
    description:
      'Conceived in our pattern room as a matched raw-ecru crewneck and lounge short set centered around our original horology dial with botanical hour markers.',
    fabricSpec: 'Organic Fleece Blend · 440 GSM Raglan Crewneck & Lounge Short',
    originNote: 'Produced on demand with breathable inks and soft brushed backing.',
    fitNote: 'Sculpted Lounge Fit — relaxed shoulder with clean mid-thigh short.',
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
    complementaryIds: ['botanical-dad-hat', 'budderfly-crest-polo', 'plant-manager-tee'],
    stylingNote: 'Wear together for weekend leisure or style the crewneck solo with tailored trousers.',
  },
  {
    id: 'love-heritage-hoodie',
    sku: 'BC-FL-008',
    name: 'The Love Botanical Hoodie',
    subtitle: '480gsm Brushed French Terry · Fall / Winter',
    category: 'fleece',
    categoryLabel: 'Heavyweight Fleece',
    season: 'fall-winter',
    seasonLabel: 'Fall / Winter',
    toneFamily: 'sand-camel',
    price: 75,
    tag: 'House Favorite',
    description:
      'Heavy brushed French terry finished with our balanced LOVE botanical lockup. Substantial hood structure finished with crisp, zero-bulk seams.',
    fabricSpec: '100% Ring-Spun Organic French Terry · Double-Lined Hood',
    originNote: 'Printed on demand and inspected for clean ink saturation.',
    fitNote: 'Relaxed Fit — dropped shoulder with structured ribbed cuffs.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Cloud Ivory', hex: '#F8F9FA' },
      { name: 'Sage Leaf', hex: '#7A906E' },
    ],
    images: [
      {
        src: '/assets/optimized/17_c64bbd95-lg.webp',
        srcSm: '/assets/optimized/17_c64bbd95-sm.webp',
        alt: 'Model wearing Budderfly Collection The Love Botanical Hoodie in Cloud Ivory fleece',
        focalPosition: 'center 22%',
      },
    ],
    complementaryIds: ['love-heritage-tee', 'botanical-dad-hat', 'plant-based-tee'],
    stylingNote: 'Contrast with chalk white denim or warm earth-tone corduroys.',
  },
  {
    id: 'recycle-atelier-tee',
    sku: 'BC-TE-009',
    name: 'Recycle Botanical Atelier Tee',
    subtitle: '255gsm Sustainable Jersey · Spring / Summer',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    season: 'spring-summer',
    seasonLabel: 'Spring / Summer',
    toneFamily: 'forest-sage',
    price: 30,
    description:
      'Crafted from recycled and organic cotton fibers for an airy, structured everyday tee. Clean horizontal typography punctuated by our emerald leaf crest.',
    fabricSpec: '70% Organic Cotton / 30% Recycled Cotton · 255 GSM Jersey',
    originNote: 'Zero-excess print-on-demand production shipped plastic-free.',
    fitNote: 'Classic Fit — balanced sleeve proportion that tucks cleanly.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Optic White', hex: '#FFFFFF' },
      { name: 'Forest Pine', hex: '#1B4332' },
    ],
    images: [
      {
        src: '/assets/optimized/18_8f891399-lg.webp',
        srcSm: '/assets/optimized/18_8f891399-sm.webp',
        alt: 'Outdoor editorial portrait wearing Budderfly Collection Recycle Botanical Atelier Tee',
        focalPosition: 'center 16%',
      },
    ],
    complementaryIds: ['budderfly-crest-polo', 'botanical-dad-hat', 'plant-manager-tee'],
    stylingNote: 'Tuck into pleated trousers with a brown leather belt for gallery hours.',
  },
  {
    id: 'local-farmers-tee',
    sku: 'BC-TE-010',
    name: 'Support Your Local Farmers Tee',
    subtitle: '270gsm Collegiate Print · Spring / Summer',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    season: 'spring-summer',
    seasonLabel: 'Spring / Summer',
    toneFamily: 'forest-sage',
    price: 30,
    tag: 'Heritage Archive',
    description:
      'A tribute to independent cultivators and family-owned farms. Sweeping collegiate serif typography arcs neatly above our signature green leaf emblem.',
    fabricSpec: '100% Organic Cotton · 270 GSM Heavy Jersey',
    originNote: 'Celebrating local growers and regenerative soil stewardship.',
    fitNote: 'Classic Straight Cut — clean vintage tee silhouette.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Optic White', hex: '#FFFFFF' },
      { name: 'Olive Moss', hex: '#556246' },
    ],
    images: [
      {
        src: '/assets/optimized/27_a09eb454-lg.webp',
        srcSm: '/assets/optimized/27_a09eb454-sm.webp',
        alt: 'Studio portrait wearing Budderfly Collection Support Your Local Farmers Tee',
        focalPosition: 'center 20%',
      },
    ],
    complementaryIds: ['botanical-dad-hat', 'plant-based-tee', 'espresso-crest-hoodie'],
    stylingNote: 'Wear beneath an open sage overshirt with relaxed selvedge denim.',
  },
  {
    id: 'plant-based-tee',
    sku: 'BC-TE-011',
    name: 'Plant Based Studio Tee',
    subtitle: '260gsm Relaxed Jersey · Spring / Summer',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    season: 'spring-summer',
    seasonLabel: 'Spring / Summer',
    toneFamily: 'forest-sage',
    price: 30,
    description:
      'Long-staple cotton jersey printed with crisp serif typography and our signature emerald leaf. Soft hand-feel while holding a sharp crew neckline.',
    fabricSpec: '100% Organic Cotton · 260 GSM Garment-Washed Jersey',
    originNote: 'Printed on demand for clean everyday wear across warmer seasons.',
    fitNote: 'Relaxed Studio Cut — comfortable drape through chest and hem.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chalk White', hex: '#F7F7F5' },
      { name: 'Forest Pine', hex: '#1B4332' },
    ],
    images: [
      {
        src: '/assets/optimized/21_ed053098-lg.webp',
        srcSm: '/assets/optimized/21_ed053098-sm.webp',
        alt: 'Botanical garden editorial portrait featuring Budderfly Collection Plant Based Studio Tee',
        focalPosition: 'center center',
      },
    ],
    complementaryIds: ['budderfly-crest-polo', 'local-farmers-tee', 'botanical-dad-hat'],
    stylingNote: 'Works naturally with relaxed linen trousers or tailored summer suiting.',
  },
  {
    id: 'love-heritage-tee',
    sku: 'BC-TE-012',
    name: 'The Love Botanical Layering Tee',
    subtitle: '245gsm Lightweight Cotton · Spring / Summer',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    season: 'spring-summer',
    seasonLabel: 'Spring / Summer',
    toneFamily: 'sand-camel',
    price: 30,
    description:
      'Our lightest combed cotton tee, tailored for warm-weather travel and smooth layering beneath linen blazers, polos, or knitwear.',
    fabricSpec: '100% Combed Organic Cotton · 245 GSM',
    originNote: 'Breathable soft-touch ink flexes naturally with the fabric.',
    fitNote: 'Classic Layering Fit — crisp hem made for tucked or untucked wear.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Optic White', hex: '#FFFFFF' },
      { name: 'Warm Sand', hex: '#CBB89D' },
    ],
    images: [
      {
        src: '/assets/optimized/23_9657ccdc-lg.webp',
        srcSm: '/assets/optimized/23_9657ccdc-sm.webp',
        alt: 'Outdoor lifestyle portrait wearing Budderfly Collection The Love Botanical Layering Tee',
        focalPosition: 'center 22%',
      },
    ],
    complementaryIds: ['love-heritage-hoodie', 'botanical-dad-hat', 'budderfly-crest-polo'],
    stylingNote: 'Ideal base layer beneath open olive overshirts or weekend chore coats.',
  },
];

// Dedicated 4-column editorial lookbook imagery — never repeated in the product catalog
export const ATELIER_LOOKBOOK = [
  {
    id: 'look-veranda',
    title: '01. Spring / Summer Veranda',
    caption: 'Warm sand polos, chalk knitwear, and olive linen suiting built for outdoor gatherings.',
    productId: 'budderfly-crest-polo',
    image: {
      src: '/assets/optimized/summer-polo-lg.webp',
      srcSm: '/assets/optimized/summer-polo-sm.webp',
      alt: 'Black couple on a sunlit stone veranda wearing Budderfly Collection sand polo, ivory knitwear, and olive blazer',
      focalPosition: 'center 16%',
    },
  },
  {
    id: 'look-duo',
    title: '02. Launch Harvest Duo',
    caption: 'Studio silhouettes pairing Local Farmers and Plant Based organic jersey tees ($30).',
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
    title: '03. Fall / Winter Collective',
    caption: 'Heavyweight 480gsm organic cotton fleece capsules made for crisp afternoons ($75).',
    productId: 'heritage-sanctuary-fleece',
    image: {
      src: '/assets/optimized/28_3af88d31-lg.webp',
      srcSm: '/assets/optimized/28_3af88d31-sm.webp',
      alt: 'Budderfly Collection collective studio portrait in Organic Crest silhouettes',
      focalPosition: 'center 20%',
    },
  },
  {
    id: 'look-overcoat',
    title: '04. Tailored Layering',
    caption: 'Structured collar tees cut cleanly beneath charcoal and wool overcoats ($30).',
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

import { Product } from '../types/store';

export const HERO_CAMPAIGN_MEDIA = {
  src: '/assets/optimized/ralph-hero-lg.webp',
  srcSm: '/assets/optimized/ralph-hero-sm.webp',
  alt: 'Budderfly Collection Launch Harvest campaign featuring African American models in tailored houndstooth blazers, camel coats, and organic knits on a sunlit stone veranda',
};

export const STORE_BANNER_MEDIA = {
  src: '/assets/optimized/hero-lg.webp',
  srcSm: '/assets/optimized/hero-sm.webp',
  alt: 'Budderfly Collection showroom wall featuring framed tailored portraits, hanging ivy, and organic cotton garments on a brass rack, Est. 2020',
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

export const ELEPHANT_MASCOT_WORLD = {
  shopPanel: {
    eyebrow: 'Budderfly Collection',
    title: 'The Elephant Shop',
    subtitle: 'Tailored organic pieces featuring our signature house style icon',
    image: {
      src: '/assets/optimized/elephant-shop-lg.webp',
      srcSm: '/assets/optimized/elephant-shop-sm.webp',
      alt: '3D animated Budderfly Elephant mascot in tortoiseshell glasses, white Oxford shirt, blazer with white pocket handkerchief, khaki chinos, and emerald Budderfly botanical silk scarf',
      focalPosition: 'center 25%',
    },
  },
  chroniclesPanel: {
    eyebrow: 'Chapter I · Short Film & Studio Journal',
    title: 'The Budderfly Elephant Chronicles',
    subtitle: 'Our icon takes the scenic route from conservatory to sanctuary',
    image: {
      src: '/assets/optimized/elephant-chronicles-lg.webp',
      srcSm: '/assets/optimized/elephant-chronicles-sm.webp',
      alt: '3D animated Budderfly Elephant mascot standing on a misty estate pier in a forest tweed blazer, khakis, white shirt, pocket handkerchief, and Budderfly scarf',
      focalPosition: 'center 22%',
    },
  },
  filmScenes: [
    {
      id: 'scene-library',
      act: 'Scene I · The Morning Chronicle',
      title: 'Tailored Restraint at Dawn',
      narration:
        'Seated in the mahogany study in crisp khakis, white Oxford shirting, a blackwatch blazer with folded pocket handkerchief, and his emerald Budderfly silk scarf, our mascot reviews the harvest dispatch before setting out.',
      image: '/assets/optimized/elephant-shop-lg.webp',
      imageSm: '/assets/optimized/elephant-shop-sm.webp',
      productId: 'plant-manager-tee',
    },
    {
      id: 'scene-pier',
      act: 'Scene II · Along the Misty Waters',
      title: 'The Long Way Home',
      narration:
        'Strolling past cedar pines at daybreak, structured tweed and breathable organic cotton move cleanly between quiet reflection and city hours.',
      image: '/assets/optimized/elephant-chronicles-lg.webp',
      imageSm: '/assets/optimized/elephant-chronicles-sm.webp',
      productId: 'budderfly-crest-polo',
    },
    {
      id: 'scene-sanctuary',
      act: 'Scene III · Keepers of the Canopy',
      title: 'Botanical Flight & Preservation',
      narration:
        'Following the luminous cannabis-leaf butterfly across ancient savanna and forest reserves, reminding every wearer that organic garments can help safeguard wild habitats.',
      image: '/assets/optimized/wildlife-elephant-lg.webp',
      imageSm: '/assets/optimized/wildlife-elephant-sm.webp',
      productId: 'sanctuary-elephant-tee',
    },
    {
      id: 'scene-showroom',
      act: 'Scene IV · Homegrown Showroom',
      title: 'Zero Deadstock, Built to Last',
      narration:
        'Returning to the gallery showroom where framed heritage portraits meet made-to-order tees, embroidered polos, caps, and heavyweight fleece crafted without surplus waste.',
      image: '/assets/optimized/hero-lg.webp',
      imageSm: '/assets/optimized/hero-sm.webp',
      productId: 'botanical-dad-hat',
    },
  ],
  journalPosts: [
    {
      id: 'blog-our-story',
      category: '01 · Our Story',
      title: 'Homegrown Couture for the Modern Cultivator & Connoisseur',
      readTime: 'House Origin',
      body: [
        'Budderfly Collection was founded at the intersection of plant culture, modern design, and subtle craftsmanship. Born from homegrown cultivation roots, we create tailored apparel, everyday accessories, and studio art prints for people who appreciate art, culture, business casual style, and restraint over loud logos.',
        'We build pieces designed to move seamlessly through your day—from office hours and gallery visits to weekend leisure.',
      ],
    },
    {
      id: 'blog-wildlife-pledge',
      category: '02 · Preservation Dispatch',
      title: 'Organic Cotton With Direct Wildlife Conservation Proceeds',
      readTime: 'Conservation Mission',
      body: [
        'Our Wildlife Conservation series brings three original charcoal and ink studio sketches—the African Elephant, the Black Panther, and the Chimpanzee—to life alongside our botanical butterfly emblem.',
        'Every garment in this collection is crafted strictly from certified organic cotton on demand, with proceeds from every piece supporting wildlife preservation and habitat stewardship.',
      ],
    },
    {
      id: 'blog-craft',
      category: '03 · Craft & Production',
      title: 'Made-to-Order Discipline via Printify & Printful',
      readTime: 'Atelier Standards',
      body: [
        'Made to Order: Every garment and print is produced on demand to eliminate excess inventory and reduce manufacturing waste.',
        'Premium Construction: We source structured heavyweight cottons, soft blends, and high-density embroidery threads built for daily wear. Original Design: Every visual concept is created in-house, drawing inspiration from fine art, post-impressionist history, and plant heritage.',
      ],
    },
  ],
};

export const WILDLIFE_COLLECTION = {
  eyebrow: 'Organic Cotton · Wildlife Preservation',
  headline: 'The Wildlife Sanctuary Series',
  subtitle:
    'Every wildlife piece is sewn in organic cotton, with proceeds from every garment supporting wildlife preservation.',
  bannerImage: {
    src: '/assets/optimized/wildlife-elephant-lg.webp',
    srcSm: '/assets/optimized/wildlife-elephant-sm.webp',
    alt: '3D animated African elephant lifting its trunk toward the glowing emerald cannabis-leaf butterfly in golden morning mist',
  },
  guardians: [
    {
      id: 'panther',
      title: 'The Black Panther',
      subtitle: 'Organic Cotton · Proceeds Support Wildlife Preservation',
      productId: 'nocturne-panther-hoodie',
      cinemaImage: {
        src: '/assets/optimized/wildlife-panther-lg.webp',
        srcSm: '/assets/optimized/wildlife-panther-sm.webp',
        alt: '3D movie-quality animated black panther resting on mossy tree limb gazing at the glowing green Budderfly butterfly',
      },
      sketchImage: {
        src: '/assets/optimized/sketch-panther-lg.webp',
        srcSm: '/assets/optimized/sketch-panther-sm.webp',
        alt: 'Original Budderfly Collection ink sketch of the Black Panther and green botanical butterfly',
      },
    },
    {
      id: 'chimp',
      title: 'The Chimpanzee',
      subtitle: 'Organic Cotton · Proceeds Support Wildlife Preservation',
      productId: 'sanctuary-chimp-tee',
      cinemaImage: {
        src: '/assets/optimized/wildlife-chimp-lg.webp',
        srcSm: '/assets/optimized/wildlife-chimp-sm.webp',
        alt: '3D movie-quality animated chimpanzee seated in meadow grass looking thoughtfully at a glowing green Budderfly butterfly',
      },
      sketchImage: {
        src: '/assets/optimized/sketch-chimp-lg.webp',
        srcSm: '/assets/optimized/sketch-chimp-sm.webp',
        alt: 'Original Budderfly Collection charcoal studio sketch of the Chimpanzee and green botanical butterfly',
      },
    },
    {
      id: 'elephant',
      title: 'The African Elephant',
      subtitle: 'Organic Cotton · Proceeds Support Wildlife Preservation',
      productId: 'sanctuary-elephant-tee',
      cinemaImage: {
        src: '/assets/optimized/wildlife-elephant-lg.webp',
        srcSm: '/assets/optimized/wildlife-elephant-sm.webp',
        alt: '3D movie-quality animated African elephant reaching its trunk toward a glowing green Budderfly butterfly',
      },
      sketchImage: {
        src: '/assets/optimized/sketch-elephant-lg.webp',
        srcSm: '/assets/optimized/sketch-elephant-sm.webp',
        alt: 'Original Budderfly Collection crosshatched sketch of the African Elephant and green botanical butterfly',
      },
    },
  ],
};

export const SEASONAL_CAROUSEL = [
  {
    id: 'car-veranda',
    kicker: 'Spring / Summer',
    title: 'Veranda Polos & Linen Tailoring',
    cta: 'Shop Spring / Summer',
    category: 'polos-hats' as const,
    season: 'spring-summer' as const,
    image: {
      src: '/assets/optimized/summer-polo-lg.webp',
      srcSm: '/assets/optimized/summer-polo-sm.webp',
      alt: 'Black couple on a sunlit stone veranda wearing warm sand polo knitwear and olive linen suiting',
      focalPosition: 'center 16%',
    },
  },
  {
    id: 'car-suiting',
    kicker: 'House Icon',
    title: 'Tailored Blazer Underlays',
    cta: 'Shop Signature Tees',
    category: 'tees' as const,
    season: 'all' as const,
    image: {
      src: '/assets/optimized/16_681fca70-lg.webp',
      srcSm: '/assets/optimized/16_681fca70-sm.webp',
      alt: 'Black male model wearing tailored houndstooth blazer layered over Plant Manager tee',
      focalPosition: 'center 15%',
    },
  },
  {
    id: 'car-autumn',
    kicker: 'Fall / Winter',
    title: 'Heavyweight Fleece & Overcoats',
    cta: 'Shop Fall / Winter',
    category: 'fleece' as const,
    season: 'fall-winter' as const,
    image: {
      src: '/assets/optimized/autumn-hoodie-lg.webp',
      srcSm: '/assets/optimized/autumn-hoodie-sm.webp',
      alt: 'Black male model wearing Espresso Crest Heavyweight Hoodie beneath a wool overcoat',
      focalPosition: 'center 14%',
    },
  },
  {
    id: 'car-headwear',
    kicker: 'Iconic Accessories',
    title: 'Botanical Twill Headwear',
    cta: 'Shop Polos & Hats',
    category: 'polos-hats' as const,
    season: 'all' as const,
    image: {
      src: '/assets/optimized/dad-hat-lg.webp',
      srcSm: '/assets/optimized/dad-hat-sm.webp',
      alt: 'Black female model wearing Washed Sage Botanical Crest Embroidered Dad Hat',
      focalPosition: 'center 16%',
    },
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

export const TRADE_FAQS = [
  {
    question: 'What pricing tiers does Budderfly Collection offer?',
    answer:
      'Signature tailored tees and wildlife preservation organic tees are $30, embroidered botanical dad hats are $35, embroidered pique polo shirts are $65, and heavyweight organic fleece hoodies are $75.',
  },
  {
    question: 'How does the Wildlife Preservation organic cotton collection give back?',
    answer:
      'Every Black Panther, Chimpanzee, and African Elephant garment is crafted strictly from organic cotton, with proceeds from every piece supporting wildlife preservation and habitat protection.',
  },
  {
    question: 'How does your Printify and Printful made-to-order model work?',
    answer:
      'Each piece is printed or embroidered on demand through verified Printify and Printful production partners when an order is placed—eliminating deadstock warehouse waste while maintaining tight embroidery and color consistency.',
  },
  {
    question: 'Do you partner with corporate gifting teams and independent shops?',
    answer:
      'Yes. We serve both Fortune 500 executive gifting programs and local independent boutiques with flexible on-demand allocations, organic dust bags, and dedicated studio support.',
  },
  {
    question: 'How do I claim Launch Harvest savings and Free Shipping?',
    answer:
      'Enter code Harvest20 at checkout for 20% off Launch Harvest orders. Standard orders over $200 automatically qualify for Free Shipping.',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'plant-manager-tee',
    sku: 'BC-TE-001',
    name: 'Plant Manager Tailored Tee',
    subtitle: '280gsm Combed Organic Cotton · Blazer Layering Cut',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    season: 'spring-summer',
    seasonLabel: 'Spring / Summer',
    toneFamily: 'sand-camel',
    price: 30,
    tag: 'Elephant Chronicles Pick',
    description:
      'Tailored to sit cleanly beneath houndstooth, wool, or linen blazers. Pairs understated serif lettering with our emerald Budderfly emblem on substantial combed jersey.',
    fabricSpec: '100% Combed Ring-Spun Organic Cotton · Structured Rib Collar',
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
    complementaryIds: ['budderfly-crest-polo', 'botanical-dad-hat', 'sanctuary-elephant-tee'],
    stylingNote: 'Wear beneath an unstructured earth-tone blazer with khakis or linen trousers.',
  },
  {
    id: 'budderfly-crest-polo',
    sku: 'BC-PL-002',
    name: 'Budderfly Crest Embroidered Polo',
    subtitle: 'Fine-Knit Organic Pique · Spring / Summer Flagship',
    category: 'polos-hats',
    categoryLabel: 'Embroidered Polos',
    season: 'spring-summer',
    seasonLabel: 'Spring / Summer',
    toneFamily: 'forest-sage',
    price: 65,
    tag: 'The Elephant Shop',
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
    stylingNote: 'Tuck into pleated sand khakis or linen trousers for veranda receptions.',
  },
  {
    id: 'botanical-dad-hat',
    sku: 'BC-HT-003',
    name: 'Botanical Crest Embroidered Dad Hat',
    subtitle: 'Washed Brushed Twill · Year-Round Essential',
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
    stylingNote: 'Tops off linen polos in warm weather or wool coats through Fall and Winter.',
  },
  {
    id: 'sanctuary-elephant-tee',
    sku: 'BC-WL-004',
    name: 'Sanctuary Elephant Preservation Tee',
    subtitle: '100% Organic Cotton · Wildlife Preservation Series',
    category: 'wildlife',
    categoryLabel: 'Wildlife Preservation',
    season: 'year-round',
    seasonLabel: 'Organic Conservation',
    toneFamily: 'sand-camel',
    price: 30,
    tag: 'Proceeds Protect Wildlife',
    conservationNote: '100% Organic Cotton · Proceeds Support Wildlife Preservation',
    description:
      'Brings our hand-drawn African Elephant and emerald Budderfly studio illustration to ultra-soft certified organic cotton. Proceeds from every garment support wildlife habitat preservation.',
    fabricSpec: '100% GOTS-Certified Organic Cotton · 260 GSM Soft Jersey',
    originNote: 'Water-based archival inks printed on demand with conservation proceeds.',
    fitNote: 'Classic Studio Cut — structured ribbed neckline and balanced drape.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chalk Ivory', hex: '#F6F4EE' },
      { name: 'Warm Sand', hex: '#CBB89D' },
      { name: 'Sage Mist', hex: '#7A8670' },
    ],
    images: [
      {
        src: '/assets/optimized/wildlife-elephant-lg.webp',
        srcSm: '/assets/optimized/wildlife-elephant-sm.webp',
        alt: '3D animated African elephant reaching toward the green Budderfly butterfly — Sanctuary Elephant Preservation organic tee',
        focalPosition: 'center center',
      },
      {
        src: '/assets/optimized/sketch-elephant-lg.webp',
        srcSm: '/assets/optimized/sketch-elephant-sm.webp',
        alt: 'Original Budderfly Collection crosshatch studio sketch of the African Elephant and green butterfly',
        focalPosition: 'center center',
      },
    ],
    complementaryIds: ['sanctuary-chimp-tee', 'nocturne-panther-hoodie', 'botanical-dad-hat'],
    stylingNote: 'Layer beneath khaki chore jackets or wear solo with selvedge denim.',
  },
  {
    id: 'nocturne-panther-hoodie',
    sku: 'BC-WL-005',
    name: 'Nocturne Panther Preservation Hoodie',
    subtitle: '500gsm Organic Fleece · Wildlife Preservation Series',
    category: 'wildlife',
    categoryLabel: 'Wildlife Preservation',
    season: 'fall-winter',
    seasonLabel: 'Fall / Winter',
    toneFamily: 'espresso-onyx',
    price: 75,
    tag: 'Proceeds Protect Wildlife',
    conservationNote: '100% Organic Cotton · Proceeds Support Wildlife Preservation',
    description:
      'Our nocturnal Black Panther and glowing emerald butterfly artwork rendered on heavyweight 500gsm brushed organic cotton fleece. Proceeds from every piece directly benefit wildlife conservation.',
    fabricSpec: '100% Organic Brushed Cotton Fleece · 500 GSM · Double-Lined Hood',
    originNote: 'Printed on demand with breathable inks; direct wildlife preservation contribution.',
    fitNote: 'Structured Oversized Drape — clean shoulder and reinforced rib trim.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Onyx Charcoal', hex: '#141414' },
      { name: 'Forest Pine', hex: '#183626' },
    ],
    images: [
      {
        src: '/assets/optimized/wildlife-panther-lg.webp',
        srcSm: '/assets/optimized/wildlife-panther-sm.webp',
        alt: '3D animated Black Panther resting on a mossy branch beneath the glowing green Budderfly butterfly',
        focalPosition: 'center 35%',
      },
      {
        src: '/assets/optimized/22_f3482366-lg.webp',
        srcSm: '/assets/optimized/22_f3482366-sm.webp',
        alt: 'Black female model wearing Nocturne Panther Gallery Hoodie',
        focalPosition: 'center 16%',
      },
      {
        src: '/assets/optimized/sketch-panther-lg.webp',
        srcSm: '/assets/optimized/sketch-panther-sm.webp',
        alt: 'Original Budderfly Collection Black Panther ink study',
        focalPosition: 'center center',
      },
    ],
    complementaryIds: ['sanctuary-elephant-tee', 'sanctuary-chimp-tee', 'botanical-dad-hat'],
    stylingNote: 'Layer over a Chalk Ivory tee with charcoal trousers or dark olive denim.',
  },
  {
    id: 'sanctuary-chimp-tee',
    sku: 'BC-WL-006',
    name: 'Chimpanzee Sanctuary Organic Tee',
    subtitle: '100% Organic Cotton · Wildlife Preservation Series',
    category: 'wildlife',
    categoryLabel: 'Wildlife Preservation',
    season: 'spring-summer',
    seasonLabel: 'Spring / Summer',
    toneFamily: 'espresso-onyx',
    price: 30,
    tag: 'Proceeds Protect Wildlife',
    conservationNote: '100% Organic Cotton · Proceeds Support Wildlife Preservation',
    description:
      'Adapted from our original charcoal wildlife portrait of a contemplative chimpanzee admiring the botanical Budderfly emblem. Produced strictly on organic cotton with preservation proceeds.',
    fabricSpec: '100% GOTS-Certified Organic Cotton · 260 GSM Soft Jersey',
    originNote: 'On-demand printing preserves zero waste and funds wildlife sanctuaries.',
    fitNote: 'Classic Studio Fit — smooth jersey hand that wears effortlessly all year.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chalk Ivory', hex: '#F6F4EE' },
      { name: 'Onyx Charcoal', hex: '#1B1B1B' },
    ],
    images: [
      {
        src: '/assets/optimized/wildlife-chimp-lg.webp',
        srcSm: '/assets/optimized/wildlife-chimp-sm.webp',
        alt: '3D animated Chimpanzee resting in meadow mist gazing at the glowing green Budderfly butterfly',
        focalPosition: 'center 30%',
      },
      {
        src: '/assets/optimized/sketch-chimp-lg.webp',
        srcSm: '/assets/optimized/sketch-chimp-sm.webp',
        alt: 'Original Budderfly Collection charcoal studio sketch of the Chimpanzee and green butterfly',
        focalPosition: 'center center',
      },
    ],
    complementaryIds: ['sanctuary-elephant-tee', 'nocturne-panther-hoodie', 'botanical-dad-hat'],
    stylingNote: 'Wear beneath an open olive overshirt with relaxed khaki chinos.',
  },
  {
    id: 'espresso-crest-hoodie',
    sku: 'BC-FL-007',
    name: 'Espresso Crest Heavyweight Hoodie',
    subtitle: '480gsm Brushed Organic Fleece · Fall / Winter',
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
    id: 'elephant-chronicle-crew',
    sku: 'BC-ES-008',
    name: 'Elephant Ambassador Blazer Tee',
    subtitle: '280gsm Organic Jersey · The Elephant Shop',
    category: 'elephant-shop',
    categoryLabel: 'The Elephant Shop',
    season: 'year-round',
    seasonLabel: 'Mascot Signature',
    toneFamily: 'forest-sage',
    price: 30,
    tag: 'The Elephant Shop',
    conservationNote: 'Includes Organic Dust Bag · Mascot Signature Edition',
    description:
      'Celebrates our distinguished elephant icon in tortoiseshell glasses, white Oxford shirting, blackwatch blazer, pocket square, and emerald Budderfly scarf.',
    fabricSpec: '100% Organic Ring-Spun Combed Cotton · 280 GSM',
    originNote: 'Produced to order with high-definition fine-art print fidelity.',
    fitNote: 'Tailored Fit — pairs seamlessly under sport coats or solo with khakis.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chalk Ivory', hex: '#F6F4EE' },
      { name: 'Forest Pine', hex: '#183626' },
      { name: 'Warm Sand', hex: '#CBB89D' },
    ],
    images: [
      {
        src: '/assets/optimized/elephant-shop-lg.webp',
        srcSm: '/assets/optimized/elephant-shop-sm.webp',
        alt: '3D animated Budderfly Elephant mascot in glasses, blazer, pocket square, khakis, and botanical silk scarf',
        focalPosition: 'center 25%',
      },
    ],
    complementaryIds: ['budderfly-crest-polo', 'botanical-dad-hat', 'espresso-crest-hoodie'],
    stylingNote: 'Pair with pleated khakis and a navy or olive houndstooth sport coat.',
  },
  {
    id: 'heritage-sanctuary-fleece',
    sku: 'BC-FL-009',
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
    id: 'atelier-timepiece-set',
    sku: 'BC-ST-010',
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
    id: 'local-farmers-tee',
    sku: 'BC-TE-011',
    name: 'Support Your Local Farmers Tee',
    subtitle: '270gsm Collegiate Organic Print · Spring / Summer',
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
    id: 'love-heritage-hoodie',
    sku: 'BC-FL-012',
    name: 'The Love Botanical Hoodie',
    subtitle: '480gsm Brushed Organic French Terry · Fall / Winter',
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
    complementaryIds: ['plant-manager-tee', 'botanical-dad-hat', 'budderfly-crest-polo'],
    stylingNote: 'Contrast with chalk white denim or warm earth-tone corduroys.',
  },
];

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
    caption: 'Studio silhouettes pairing Local Farmers and Plant Based organic jersey tees.',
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
    caption: 'Heavyweight brushed organic fleece capsules crafted for crisp weather.',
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
    caption: 'Structured collar tees cut cleanly beneath charcoal and wool overcoats.',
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

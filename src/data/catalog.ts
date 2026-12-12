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
    subtitle: 'Tailored organic pieces accompanied by our emerald botanical crest',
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
    subtitle: 'Our house mascot journeys from mahogany conservatory to sanctuary veranda',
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
        'Seated in the mahogany study in crisp khakis, white Oxford shirting, a blackwatch blazer with folded pocket handkerchief, and his emerald Budderfly silk scarf, our mascot reviews the harvest dispatch beside our signature house crest.',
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
      act: 'Scene III · Sanctuary & Organic Craft',
      title: 'Worn for Habitat Stewardship',
      narration:
        'Stepping onto the stone veranda where collectors wear Black and Chalk White Sanctuary tees and hoodies paired with our green botanical butterfly emblem—uniting habitat preservation with chemical-free organic textiles.',
      image: '/assets/optimized/wildlife-sanctuary-banner-lg.webp',
      imageSm: '/assets/optimized/wildlife-sanctuary-banner-sm.webp',
      productId: 'sanctuary-elephant-tee',
    },
    {
      id: 'scene-showroom',
      act: 'Scene IV · Homegrown Showroom',
      title: 'Zero Deadstock, Built to Last',
      narration:
        'Returning to the gallery showroom where framed heritage portraits meet made-to-order tees, embroidered polos, beanies, caps, and heavyweight fleece crafted without surplus waste.',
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
      category: '02 · Sanctuaries & Sustainability',
      title: 'Organic Cotton & Wildlife Sanctuary Stewardship',
      readTime: 'Conservation Mission',
      body: [
        'Our Wildlife Sanctuary garments feature original charcoal and ink studies of the African Elephant, Black Panther, and Chimpanzee printed cleanly on Black and White organic cotton tees and heavyweight hoodies alongside the emerald Budderfly crest.',
        'Wildlife sanctuaries rescue endangered animals and safeguard wild habitats—mirroring our eco-friendly production discipline using certified pesticide-free organic cotton, water-based inks, and waste-free made-to-order fulfillment.',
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
  eyebrow: '100% Organic Cotton · Wildlife Sanctuary Apparel',
  headline: 'The Wildlife Sanctuary Series',
  subtitle:
    'Tailored Black and Chalk White tees and heavyweight hoodies adorned with our emerald Budderfly emblem—never mass-produced, crafted exclusively in organic fibers.',
  sanctuaryEcoNote:
    'Accredited wildlife sanctuaries rescue displaced wildlife and protect threatened ecosystems. Our Sanctuary Series pairs direct conservation proceeds with eco-friendly best practices: pesticide-free GOTS organic cotton, water-based inks, and zero-deadstock made-to-order production.',
  bannerImage: {
    src: '/assets/optimized/wildlife-sanctuary-banner-lg.webp',
    srcSm: '/assets/optimized/wildlife-sanctuary-banner-sm.webp',
    alt: 'Budderfly Collection models on a sunlit stone veranda wearing Black and Chalk White Wildlife Sanctuary organic cotton hoodies and tees',
  },
  guardians: [
    {
      id: 'panther',
      title: 'Black Panther Sanctuary Hoodie',
      fabricLabel: 'Black & White 500gsm Organic Fleece',
      subtitle: 'Sanctuary support paired with pesticide-free cotton and water-based inks.',
      productId: 'nocturne-panther-hoodie',
      alternateProductId: 'nocturne-panther-hoodie',
      primaryToggleLabel: 'Show White Hoodie',
      alternateToggleLabel: 'Show Black Hoodie',
      primaryImage: {
        src: '/assets/optimized/panther-cream-model-lg.webp',
        srcSm: '/assets/optimized/panther-cream-model-sm.webp',
        alt: 'Black female model wearing Chalk White Budderfly Collection Black Panther organic cotton hoodie',
        focalPosition: 'center 16%',
      },
      alternateImage: {
        src: '/assets/optimized/22_f3482366-lg.webp',
        srcSm: '/assets/optimized/22_f3482366-sm.webp',
        alt: 'Black female model wearing Onyx Black Budderfly Collection Black Panther organic cotton hoodie',
        focalPosition: 'center 16%',
      },
    },
    {
      id: 'chimp',
      title: 'Chimpanzee Sanctuary Tee',
      fabricLabel: 'Black & White 260gsm Organic Cotton',
      subtitle: 'Zero-waste made-to-order jersey supporting wildlife sanctuary care.',
      productId: 'sanctuary-chimp-tee',
      alternateProductId: undefined,
      primaryToggleLabel: '',
      alternateToggleLabel: '',
      primaryImage: {
        src: '/assets/optimized/sanctuary-chimp-black-tee-lg.webp',
        srcSm: '/assets/optimized/sanctuary-chimp-black-tee-sm.webp',
        alt: 'Black male model in charcoal trousers wearing Onyx Black Budderfly Collection Chimpanzee organic t-shirt',
        focalPosition: 'center 14%',
      },
      alternateImage: undefined,
    },
    {
      id: 'elephant',
      title: 'African Elephant Tee & Hoodie',
      fabricLabel: 'White Tee ($30) · Black Hoodie ($75)',
      subtitle: 'Organic ink prints uniting sanctuary protection with eco-conscious textiles.',
      productId: 'sanctuary-elephant-tee',
      alternateProductId: 'sanctuary-elephant-hoodie',
      primaryToggleLabel: 'Show White Tee',
      alternateToggleLabel: 'Show Black Hoodie',
      primaryImage: {
        src: '/assets/optimized/sanctuary-elephant-white-tee-lg.webp',
        srcSm: '/assets/optimized/sanctuary-elephant-white-tee-sm.webp',
        alt: 'Black male model wearing Chalk White Budderfly Collection African Elephant and emerald butterfly organic t-shirt with khaki trousers',
        focalPosition: 'center 14%',
      },
      alternateImage: {
        src: '/assets/optimized/sanctuary-elephant-black-hoodie-lg.webp',
        srcSm: '/assets/optimized/sanctuary-elephant-black-hoodie-sm.webp',
        alt: 'Black female model wearing Onyx Black Budderfly Collection African Elephant and emerald butterfly organic hoodie',
        focalPosition: 'center 14%',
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
    id: 'car-organic',
    kicker: 'Homegrown Jersey',
    title: 'Organic & Plant Manager Tees',
    cta: 'Shop Signature Tees',
    category: 'tees' as const,
    season: 'spring-summer' as const,
    image: {
      src: '/assets/optimized/organic-script-tee-lg.webp',
      srcSm: '/assets/optimized/organic-script-tee-sm.webp',
      alt: 'Black female model wearing Warm Cream Budderfly Collection Organic Botanical Script Tee with tailored olive trousers',
      focalPosition: 'center 14%',
    },
  },
  {
    id: 'car-autumn',
    kicker: 'Fall / Winter',
    title: 'Heritage Cursive & Espresso Fleece',
    cta: 'Shop Fall / Winter',
    category: 'fleece' as const,
    season: 'fall-winter' as const,
    image: {
      src: '/assets/optimized/budderfly-cursive-hoodie-lg.webp',
      srcSm: '/assets/optimized/budderfly-cursive-hoodie-sm.webp',
      alt: 'Black male model leaning by brass railing wearing Charcoal Budderfly Cursive Heritage Hoodie',
      focalPosition: 'center 14%',
    },
  },
  {
    id: 'car-headwear',
    kicker: 'Iconic Accessories',
    title: 'Botanical Caps & Cuffed Beanies',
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
      'Signature tailored tees and wildlife preservation organic tees are $30, embroidered caps and cuffed beanies are $35, embroidered pique polo shirts are $65, heavyweight organic fleece hoodies are $75, and matched lounge sets are $85.',
  },
  {
    question: 'How does the Wildlife Sanctuary Series connect to eco-friendly practices?',
    answer:
      'Wildlife sanctuaries protect endangered animals and living habitats. Every Sanctuary Black & White garment mirrors that mission using 100% organic cotton free of synthetic pesticides, water-based inks, and waste-free made-to-order manufacturing with proceeds supporting preservation.',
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
      'Tailored to sit cleanly beneath houndstooth, wool, or linen blazers. Pairs understated serif lettering with our official five-leaf emerald Budderfly emblem on substantial combed jersey.',
    fabricSpec: '100% Combed Ring-Spun Organic Cotton · Structured Rib Collar',
    originNote: 'Produced on demand via Printify & Printful partners to eliminate overstock.',
    fitNote: 'Tailored Fit — clean shoulder seam that stays flat under suiting.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chalk Ivory', hex: '#F6F4EE' },
      { name: 'Warm Cream', hex: '#ECE5D5' },
      { name: 'Natural Sand', hex: '#D8CEBA' },
    ],
    images: [
      {
        src: '/assets/optimized/16_681fca70-lg.webp',
        srcSm: '/assets/optimized/16_681fca70-sm.webp',
        alt: 'Black male model in tailored houndstooth blazer wearing Budderfly Collection Plant Manager Tailored Tee',
        focalPosition: 'center 16%',
      },
      {
        src: '/assets/optimized/plant-manager-duo-lg.webp',
        srcSm: '/assets/optimized/plant-manager-duo-sm.webp',
        alt: 'Black and studio male models wearing Warm Cream Plant Manager tee with official emerald Budderfly emblem',
        focalPosition: 'center 15%',
      },
      {
        src: '/assets/optimized/plant-manager-duo-women-lg.webp',
        srcSm: '/assets/optimized/plant-manager-duo-women-sm.webp',
        alt: 'Two women wearing Natural Sand Plant Manager organic cotton tees',
        focalPosition: 'center 15%',
      },
    ],
    complementaryIds: ['budderfly-crest-polo', 'botanical-dad-hat', 'organic-script-tee'],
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
      'Where private-club tailoring meets homegrown plant heritage. Features our high-density embroidered green Budderfly emblem over breathable organic pique cotton in estate colorways.',
    fabricSpec: '100% Organic Cotton Pique · High-Density Chest Embroidery',
    originNote: 'Embroidered to order with archival multi-stitch thread clarity.',
    fitNote: 'Classic Polo Cut — structured three-button placket and clean ribbed sleeve.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Forest Pine', hex: '#183626' },
      { name: 'Estate Navy', hex: '#1D2B44' },
      { name: 'Warm Sand Khaki', hex: '#CBB89D' },
    ],
    images: [
      {
        src: '/assets/optimized/polo-forest-lg.webp',
        srcSm: '/assets/optimized/polo-forest-sm.webp',
        alt: 'Black male model on a sunlit stone terrace wearing Forest Pine Budderfly Crest Embroidered Polo and pleated sand trousers',
        focalPosition: 'center 14%',
      },
      {
        src: '/assets/optimized/polo-navy-model-lg.webp',
        srcSm: '/assets/optimized/polo-navy-model-sm.webp',
        alt: 'Smiling Black male model wearing Estate Navy polo embroidered with green Budderfly Collection logo',
        focalPosition: 'center 12%',
      },
      {
        src: '/assets/optimized/polo-khaki-model-lg.webp',
        srcSm: '/assets/optimized/polo-khaki-model-sm.webp',
        alt: 'Smiling Black male model wearing Warm Sand Khaki polo embroidered with green Budderfly Collection logo',
        focalPosition: 'center 12%',
      },
    ],
    complementaryIds: ['botanical-dad-hat', 'plant-manager-tee', 'budderfly-cursive-hoodie'],
    stylingNote: 'Tuck into pleated sand khakis or linen trousers for veranda receptions.',
  },
  {
    id: 'botanical-dad-hat',
    sku: 'BC-HT-003',
    name: 'Botanical Crest Cap & Snapback',
    subtitle: 'Brushed Twill & Two-Tone Heritage Crowns · All-Season',
    category: 'polos-hats',
    categoryLabel: 'Headwear',
    season: 'year-round',
    seasonLabel: 'All-Season Essential',
    toneFamily: 'forest-sage',
    price: 35,
    tag: 'Most Gifted',
    description:
      'Offered in garment-washed brushed twill dad cap silhouettes and two-tone cream & olive structured snapbacks—each finished with our high-density emerald Budderfly stitchwork.',
    fabricSpec: '100% Brushed Chino Cotton Twill · Embroidered Emblem',
    originNote: 'Embroidered individually on demand; adjustable brass or snap closure.',
    fitNote: 'One Size Fits Most — balanced curved visor built for year-round wear.',
    sizes: ['OS'],
    colors: [
      { name: 'Washed Sage', hex: '#7A8670' },
      { name: 'Ivory & Olive Brim', hex: '#EAE5D9' },
      { name: 'Forest Mesh White', hex: '#233D2C' },
    ],
    images: [
      {
        src: '/assets/optimized/dad-hat-lg.webp',
        srcSm: '/assets/optimized/dad-hat-sm.webp',
        alt: 'Black female model wearing Washed Sage Botanical Crest Embroidered Dad Hat with camel coat',
        focalPosition: 'center 16%',
      },
      {
        src: '/assets/optimized/snapback-olive-lg.webp',
        srcSm: '/assets/optimized/snapback-olive-sm.webp',
        alt: 'Ivory cream structured crown cap with olive visor embroidered with green Budderfly crest',
        focalPosition: 'center center',
      },
      {
        src: '/assets/optimized/trucker-plant-based-lg.webp',
        srcSm: '/assets/optimized/trucker-plant-based-sm.webp',
        alt: 'Black male model wearing Forest & White Plant Based Budderfly emblem cap',
        focalPosition: 'center 16%',
      },
    ],
    complementaryIds: ['budderfly-crest-polo', 'plant-manager-tee', 'plant-manager-beanie'],
    stylingNote: 'Pairs with embroidered polos in warm months or wool overcoats through winter.',
  },
  {
    id: 'sanctuary-elephant-tee',
    sku: 'BC-WL-004',
    name: 'Sanctuary Elephant Organic Tee',
    subtitle: 'Black or Chalk White · 100% Organic Cotton',
    category: 'wildlife',
    categoryLabel: 'Wildlife Sanctuary Series',
    season: 'year-round',
    seasonLabel: 'Organic Sanctuary',
    toneFamily: 'sand-camel',
    price: 30,
    tag: 'Proceeds Protect Wildlife',
    conservationNote:
      '100% GOTS Organic Cotton & Water-Based Inks · Supports Accredited Wildlife Sanctuaries',
    description:
      'Pairs our crosshatched studio African Elephant reaching toward the emerald Budderfly crest on crisp Chalk White or Onyx Black pesticide-free organic jersey.',
    fabricSpec: '100% GOTS-Certified Organic Cotton · 260 GSM Soft Jersey',
    originNote: 'Eco-friendly water-based inks printed on demand with zero surplus waste.',
    fitNote: 'Classic Studio Cut — structured ribbed neckline and clean waist drape.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chalk White', hex: '#F6F4EE' },
      { name: 'Onyx Black', hex: '#141414' },
    ],
    images: [
      {
        src: '/assets/optimized/sanctuary-elephant-white-tee-lg.webp',
        srcSm: '/assets/optimized/sanctuary-elephant-white-tee-sm.webp',
        alt: 'Black male model wearing Chalk White Sanctuary African Elephant organic cotton t-shirt with khaki trousers',
        focalPosition: 'center 14%',
      },
      {
        src: '/assets/optimized/sketch-elephant-lg.webp',
        srcSm: '/assets/optimized/sketch-elephant-sm.webp',
        alt: 'Original Budderfly Collection crosshatch ink study for Sanctuary Elephant Tee',
        focalPosition: 'center center',
      },
    ],
    complementaryIds: ['sanctuary-elephant-hoodie', 'sanctuary-chimp-tee', 'nocturne-panther-hoodie'],
    stylingNote: 'Tuck cleanly into pleated khakis or wear solo with selvedge denim.',
  },
  {
    id: 'sanctuary-elephant-hoodie',
    sku: 'BC-WL-005',
    name: 'Sanctuary Elephant Organic Hoodie',
    subtitle: 'Onyx Black or Chalk White · 500gsm Organic Fleece',
    category: 'wildlife',
    categoryLabel: 'Wildlife Sanctuary Series',
    season: 'fall-winter',
    seasonLabel: 'Fall / Winter',
    toneFamily: 'espresso-onyx',
    price: 75,
    tag: 'Proceeds Protect Wildlife',
    conservationNote:
      '100% Organic Cotton Fleece · Eco-Friendly Inks · Supports Wildlife Sanctuaries',
    description:
      'Heavyweight 500gsm organic brushed fleece framing the African Elephant and vibrant green Budderfly emblem across crisp Onyx Black or Chalk White silhouettes.',
    fabricSpec: '100% GOTS-Certified Organic Brushed Fleece · 500 GSM',
    originNote: 'Made to order with non-toxic water-based inks and conservation proceeds.',
    fitNote: 'Structured Relaxed Cut — double-lined hood and reinforced rib trim.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Onyx Black', hex: '#141414' },
      { name: 'Chalk White', hex: '#F6F4EE' },
    ],
    images: [
      {
        src: '/assets/optimized/sanctuary-elephant-black-hoodie-lg.webp',
        srcSm: '/assets/optimized/sanctuary-elephant-black-hoodie-sm.webp',
        alt: 'Black female model wearing Onyx Black Sanctuary African Elephant organic cotton hoodie',
        focalPosition: 'center 14%',
      },
      {
        src: '/assets/optimized/wildlife-sanctuary-banner-lg.webp',
        srcSm: '/assets/optimized/wildlife-sanctuary-banner-sm.webp',
        alt: 'Budderfly Collection models wearing Black and White Wildlife Sanctuary hoodies and tees',
        focalPosition: 'center 18%',
      },
    ],
    complementaryIds: ['sanctuary-elephant-tee', 'nocturne-panther-hoodie', 'plant-manager-beanie'],
    stylingNote: 'Wear with tailored wool trousers or black utility denim.',
  },
  {
    id: 'nocturne-panther-hoodie',
    sku: 'BC-WL-006',
    name: 'Nocturne Panther Sanctuary Hoodie',
    subtitle: 'Chalk White or Onyx Black · 500gsm Organic Fleece',
    category: 'wildlife',
    categoryLabel: 'Wildlife Sanctuary Series',
    season: 'fall-winter',
    seasonLabel: 'Fall / Winter',
    toneFamily: 'espresso-onyx',
    price: 75,
    tag: 'Proceeds Protect Wildlife',
    conservationNote:
      '100% Organic Cotton Fleece · Water-Based Inks · Supports Wildlife Sanctuaries',
    description:
      'Our nocturnal Black Panther and emerald Budderfly emblem printed on heavyweight Chalk White or Onyx Black organic fleece—engineered cleanly for cool weather with wildlife sanctuary proceeds.',
    fabricSpec: '100% Organic Brushed Cotton Fleece · 500 GSM · Double-Lined Hood',
    originNote: 'Printed on demand with breathable eco inks and sanctuary proceeds.',
    fitNote: 'Structured Drape — tailored shoulder seam and soft brushed interior.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chalk White', hex: '#F3EEE4' },
      { name: 'Onyx Black', hex: '#141414' },
    ],
    images: [
      {
        src: '/assets/optimized/panther-cream-model-lg.webp',
        srcSm: '/assets/optimized/panther-cream-model-sm.webp',
        alt: 'Black female model wearing Chalk White Budderfly Collection Black Panther organic hoodie',
        focalPosition: 'center 16%',
      },
      {
        src: '/assets/optimized/22_f3482366-lg.webp',
        srcSm: '/assets/optimized/22_f3482366-sm.webp',
        alt: 'Black female model wearing Onyx Black Budderfly Collection Black Panther hoodie',
        focalPosition: 'center 16%',
      },
      {
        src: '/assets/optimized/panther-black-model-lg.webp',
        srcSm: '/assets/optimized/panther-black-model-sm.webp',
        alt: 'Bearded model raising hood on Onyx Black Nocturne Panther hoodie',
        focalPosition: 'center 14%',
      },
    ],
    complementaryIds: ['sanctuary-elephant-tee', 'sanctuary-chimp-tee', 'botanical-dad-hat'],
    stylingNote: 'Style Chalk White with raw denim or Onyx Black under charcoal outerwear.',
  },
  {
    id: 'sanctuary-chimp-tee',
    sku: 'BC-WL-007',
    name: 'Chimpanzee Sanctuary Organic Tee',
    subtitle: 'Onyx Black or Chalk White · 100% Organic Cotton',
    category: 'wildlife',
    categoryLabel: 'Wildlife Sanctuary Series',
    season: 'spring-summer',
    seasonLabel: 'Spring / Summer',
    toneFamily: 'espresso-onyx',
    price: 30,
    tag: 'Proceeds Protect Wildlife',
    conservationNote:
      '100% GOTS Organic Cotton & Water-Based Inks · Supports Wildlife Sanctuaries',
    description:
      'Adapted from our original charcoal wildlife study of a contemplative chimpanzee admiring the emerald Budderfly emblem. Produced on demand in Black or White pesticide-free organic jersey.',
    fabricSpec: '100% GOTS-Certified Organic Cotton · 260 GSM Soft Jersey',
    originNote: 'Zero-waste made-to-order printing supporting primate sanctuaries.',
    fitNote: 'Classic Studio Fit — smooth breathable jersey built for year-round rotation.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Onyx Black', hex: '#141414' },
      { name: 'Chalk White', hex: '#F6F4EE' },
    ],
    images: [
      {
        src: '/assets/optimized/sanctuary-chimp-black-tee-lg.webp',
        srcSm: '/assets/optimized/sanctuary-chimp-black-tee-sm.webp',
        alt: 'Black male model wearing Onyx Black Budderfly Collection Chimpanzee organic t-shirt with wool trousers',
        focalPosition: 'center 14%',
      },
      {
        src: '/assets/optimized/sketch-chimp-lg.webp',
        srcSm: '/assets/optimized/sketch-chimp-sm.webp',
        alt: 'Original Budderfly Collection charcoal studio study of the Chimpanzee',
        focalPosition: 'center center',
      },
    ],
    complementaryIds: ['sanctuary-elephant-tee', 'nocturne-panther-hoodie', 'botanical-dad-hat'],
    stylingNote: 'Pair Onyx Black with charcoal trousers or wear under an olive overshirt.',
  },
  {
    id: 'budderfly-cursive-hoodie',
    sku: 'BC-FL-008',
    name: 'Budderfly Cursive Heritage Hoodie',
    subtitle: '480gsm Brushed Organic Fleece · Fall / Winter Flagship',
    category: 'fleece',
    categoryLabel: 'Heavyweight Fleece',
    season: 'fall-winter',
    seasonLabel: 'Fall / Winter',
    toneFamily: 'espresso-onyx',
    price: 75,
    tag: 'New Release',
    description:
      'A classic estate sweatshirt silhouette uniting vintage cream cursive lettering, an ivory swoosh, and our circular emerald five-leaf Budderfly crest over deep charcoal organic fleece.',
    fabricSpec: '85% Organic Combed Cotton / 15% Recycled Poly · 480 GSM Fleece',
    originNote: 'Produced on demand via Printify & Printful with high-opacity archival ink.',
    fitNote: 'Tailored Heavyweight Fit — layers cleanly beneath wool topcoats.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Charcoal Onyx', hex: '#2B2B2A' },
      { name: 'Espresso Bark', hex: '#3B2B22' },
    ],
    images: [
      {
        src: '/assets/optimized/budderfly-cursive-hoodie-lg.webp',
        srcSm: '/assets/optimized/budderfly-cursive-hoodie-sm.webp',
        alt: 'Black male model leaning by brass veranda railing wearing Charcoal Budderfly Cursive Heritage Hoodie',
        focalPosition: 'center 14%',
      },
    ],
    complementaryIds: ['plant-manager-beanie', 'budderfly-crest-polo', 'organic-script-tee'],
    stylingNote: 'Drape a dark grey wool coat over the shoulder for crisp gallery evenings.',
  },
  {
    id: 'organic-script-tee',
    sku: 'BC-TE-009',
    name: 'Organic Botanical Script Tee',
    subtitle: '280gsm Certified Organic Jersey · Spring / Summer',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    season: 'spring-summer',
    seasonLabel: 'Spring / Summer',
    toneFamily: 'sand-camel',
    price: 30,
    tag: 'Organic Lineup',
    description:
      'Pure typographic restraint: clean serif lettering spells ORGANIC with our emerald five-leaf Budderfly emblem centered directly in the typographic mark over warm mineral tones.',
    fabricSpec: '100% Certified Organic Combed Cotton · 280 GSM',
    originNote: 'Sustainably grown cotton printed on demand with eco-friendly water-based inks.',
    fitNote: 'Tailored Fit — flat neckline designed for clean tucking or blazer layering.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Warm Cream', hex: '#EFE7D4' },
      { name: 'Mustard Ochre', hex: '#A5822D' },
      { name: 'Olive Moss', hex: '#555A38' },
    ],
    images: [
      {
        src: '/assets/optimized/organic-script-tee-lg.webp',
        srcSm: '/assets/optimized/organic-script-tee-sm.webp',
        alt: 'Black female model on stone terrace wearing Warm Cream Organic Botanical Script Tee with olive trousers',
        focalPosition: 'center 14%',
      },
    ],
    complementaryIds: ['botanical-dad-hat', 'budderfly-crest-polo', 'espresso-crest-hoodie'],
    stylingNote: 'Pair with high-waisted olive twill trousers and gold hoops.',
  },
  {
    id: 'couture-crest-tee',
    sku: 'BC-TE-010',
    name: 'Homegrown Couture Crest Tee',
    subtitle: '280gsm Combed Organic Cotton · House Flagship',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    season: 'year-round',
    seasonLabel: 'All-Season Essential',
    toneFamily: 'forest-sage',
    price: 30,
    tag: 'House Crest',
    description:
      'Features the full-size vibrant green Budderfly crest set cleanly above our wide-tracked BUDDERFLY serif mark and subtle homegrown couture signature.',
    fabricSpec: '100% Combed Ring-Spun Organic Cotton · Smooth Preshrunk Jersey',
    originNote: 'Printed on demand via Printify & Printful with vibrant emerald saturation.',
    fitNote: 'Relaxed Everyday Fit — drapes easily tucked or loose.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Optic White', hex: '#FFFFFF' },
      { name: 'Slate Pewter', hex: '#7A7E82' },
    ],
    images: [
      {
        src: '/assets/optimized/couture-crest-white-tee-lg.webp',
        srcSm: '/assets/optimized/couture-crest-white-tee-sm.webp',
        alt: 'Studio portrait wearing Optic White Budderfly Homegrown Couture Crest Tee',
        focalPosition: 'center 22%',
      },
      {
        src: '/assets/optimized/couture-crest-slate-tee-lg.webp',
        srcSm: '/assets/optimized/couture-crest-slate-tee-sm.webp',
        alt: 'Smiling studio model wearing Slate Pewter Budderfly Homegrown Couture Crest Tee',
        focalPosition: 'center 12%',
      },
    ],
    complementaryIds: ['botanical-dad-hat', 'plant-manager-beanie', 'budderfly-cursive-hoodie'],
    stylingNote: 'Clean studio uniform paired with vintage denim or olive utility chinos.',
  },
  {
    id: 'plant-manager-beanie',
    sku: 'BC-HT-011',
    name: 'Plant Manager Embroidered Knit Beanie',
    subtitle: 'Ribbed Acrylic-Cotton Knit · Fall / Winter Essential',
    category: 'polos-hats',
    categoryLabel: 'Headwear',
    season: 'fall-winter',
    seasonLabel: 'Fall / Winter',
    toneFamily: 'espresso-onyx',
    price: 35,
    tag: 'Cold Weather Pick',
    description:
      'Double-cuffed ribbed winter beanie finished at front cuff with crisp high-density embroidery of the official green Budderfly emblem—minimal warmth for crisp mornings.',
    fabricSpec: 'Soft Ribbed Knit · Structured Folded Cuff · Multi-Stitch Crest',
    originNote: 'Embroidered to order for sharp leaf-vein detail across textured ribbing.',
    fitNote: 'One Size Fits Most — snug ribbed cuff maintains shape season after season.',
    sizes: ['OS'],
    colors: [
      { name: 'Optic White', hex: '#F7F7F7' },
      { name: 'Heather Charcoal', hex: '#2F2D2C' },
    ],
    images: [
      {
        src: '/assets/optimized/beanie-white-model-lg.webp',
        srcSm: '/assets/optimized/beanie-white-model-sm.webp',
        alt: 'Smiling Black woman wearing Optic White Plant Manager cuffed knit beanie embroidered with green Budderfly crest',
        focalPosition: 'center 15%',
      },
      {
        src: '/assets/optimized/beanie-charcoal-lg.webp',
        srcSm: '/assets/optimized/beanie-charcoal-sm.webp',
        alt: 'Heather Charcoal cuffed knit beanie embroidered with bright green five-leaf Budderfly crest',
        focalPosition: 'center center',
      },
    ],
    complementaryIds: ['budderfly-cursive-hoodie', 'espresso-crest-hoodie', 'nocturne-panther-hoodie'],
    stylingNote: 'Pair Optic White with camel wool knits or Heather Charcoal with heavyweight fleece.',
  },
  {
    id: 'espresso-crest-hoodie',
    sku: 'BC-FL-012',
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
    complementaryIds: ['plant-manager-beanie', 'budderfly-crest-polo', 'plant-manager-tee'],
    stylingNote: 'Layer under heather charcoal wool tailoring with dark olive trousers.',
  },
  {
    id: 'elephant-chronicle-crew',
    sku: 'BC-ES-013',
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
    complementaryIds: ['budderfly-crest-polo', 'botanical-dad-hat', 'budderfly-cursive-hoodie'],
    stylingNote: 'Pair with pleated khakis and a navy or olive houndstooth sport coat.',
  },
  {
    id: 'atelier-timepiece-set',
    sku: 'BC-ST-014',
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
    sku: 'BC-TE-015',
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
    complementaryIds: ['botanical-dad-hat', 'organic-script-tee', 'espresso-crest-hoodie'],
    stylingNote: 'Wear beneath an open sage overshirt with relaxed selvedge denim.',
  },
  {
    id: 'love-heritage-hoodie',
    sku: 'BC-FL-016',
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
      'Heavy brushed French terry finished with our balanced LOVE botanical lockup incorporating our emerald Budderfly mark. Substantial hood structure finished with zero-bulk seams.',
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
    id: 'look-sanctuary',
    title: '02. Wildlife Sanctuary Editions',
    caption: 'Black and Chalk White organic tees & fleece supporting sanctuary habitats.',
    productId: 'sanctuary-elephant-tee',
    image: {
      src: '/assets/optimized/sanctuary-elephant-white-tee-lg.webp',
      srcSm: '/assets/optimized/sanctuary-elephant-white-tee-sm.webp',
      alt: 'Black male model wearing Chalk White Sanctuary African Elephant organic cotton tee',
      focalPosition: 'center 14%',
    },
  },
  {
    id: 'look-heritage',
    title: '03. Fall / Winter Heritage Fleece',
    caption: 'Heavyweight brushed organic fleece anchored by our vintage script & emerald crest.',
    productId: 'budderfly-cursive-hoodie',
    image: {
      src: '/assets/optimized/budderfly-cursive-hoodie-lg.webp',
      srcSm: '/assets/optimized/budderfly-cursive-hoodie-sm.webp',
      alt: 'Black male model wearing Charcoal Budderfly Cursive Heritage Hoodie',
      focalPosition: 'center 14%',
    },
  },
  {
    id: 'look-overcoat',
    title: '04. Organic Studio Tailoring',
    caption: 'Structured organic jersey silhouettes styled smoothly beneath studio blazers.',
    productId: 'organic-script-tee',
    image: {
      src: '/assets/optimized/organic-script-tee-lg.webp',
      srcSm: '/assets/optimized/organic-script-tee-sm.webp',
      alt: 'Black female model wearing Warm Cream Organic Botanical Script Tee with olive trousers',
      focalPosition: 'center 14%',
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

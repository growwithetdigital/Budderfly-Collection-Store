import { Product } from '../types/store';

export const HERO_CAMPAIGN_MEDIA = {
  src: '/assets/optimized/ralph-hero-lg.webp',
  srcSm: '/assets/optimized/ralph-hero-sm.webp',
  alt: 'Budderfly Collection Malibu Point Dume overlook campaign featuring an African American man in an olive blazer over the Plant Manager tee, a braided African American woman in the crisp white Budderfly Love hoodie and dark trousers, and an African American woman in a tailored navy embroidered polo and cream trousers',
};

export const STORE_BANNER_MEDIA = {
  src: '/assets/optimized/hero-lg.webp',
  srcSm: '/assets/optimized/hero-sm.webp',
  alt: 'Budderfly Collection showroom wall featuring framed tailored portraits, hanging ivy, and organic cotton garments on a brass rack',
};

export const BRAND_STORY = {
  headline: 'Budderfly Collection: Homegrown Couture for the Modern Cultivator & Connoisseur',
  eyebrow: 'Our Story',
  paragraphs: [
    'Budderfly Collection was founded at the intersection of plant culture, modern design, and subtle craftsmanship. Born from homegrown cultivation roots, we create tailored apparel, everyday accessories, and studio art prints for people who appreciate art, culture, business casual style, and restraint over loud logos.',
    'We build pieces designed to move seamlessly through your day—from office hours and gallery visits to weekend leisure.',
  ],
};

export const CRAFT_PILLARS = [
  {
    index: '01',
    title: 'Small-Batch Discipline',
    description:
      'Every garment and print is finished in measured studio batches to uphold archival tailoring and textile longevity.',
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
      alt: '3D animated collectible plush Budderfly Elephant mascot in tortoiseshell glasses, white Oxford shirt, blackwatch blazer with white pocket handkerchief, khaki chinos, and emerald Budderfly botanical silk scarf',
      focalPosition: 'center 25%',
    },
  },
  chroniclesPanel: {
    eyebrow: 'Mascot Origin & Lore',
    title: 'Budderfly Elephant Chronicles',
    subtitle: 'He travels without an itinerary, speaks without raising his voice, and has never once needed a name',
    image: {
      src: '/assets/optimized/elephant-chronicles-lg.webp',
      srcSm: '/assets/optimized/elephant-chronicles-sm.webp',
      alt: '3D animated collectible plush Budderfly Elephant mascot standing on a misty estate pier in aviator glasses, forest tweed blazer, khakis, white shirt, pocket handkerchief, and Budderfly silk scarf',
      focalPosition: 'center 22%',
    },
  },
  originLegend: {
    eyebrow: 'Origin & Lore · An Unnamed House Icon',
    title: 'The Quietest Legend in the Room',
    epitaph:
      'He carries no calling card and answers to no given name—yet every tailored salon keeps his armchair unreserved.',
    aphorisms: [
      'Botanists still ask how the rarest coastal ferns flourish faster simply from standing near his lapel.',
      'Even in Milanese fabric mills, master weavers fall silent when he brushes a sleeve between thumb and trunk.',
      'Monarch butterflies routinely forsake an entire greenhouse of blooms just to rest along his emerald silk scarf.',
      'Chess grandmasters consult him on patience—though he has never agreed to finish a match.',
    ],
  },
  filmScenes: [
    {
      id: 'scene-library',
      act: 'Chapter I · The Unmarked Leather Chair',
      title: 'Origin Without a Name',
      narration:
        'Legend holds that he arrived at the conservatory one misty autumn morning in tortoiseshell eyewear, pleated khakis, a pressed white Oxford, blackwatch blazer, and an emerald Budderfly silk scarf. Nobody ever caught his name—and no one has dared assign him one since.',
      image: '/assets/optimized/elephant-shop-lg.webp',
      imageSm: '/assets/optimized/elephant-shop-sm.webp',
      productId: 'plant-manager-tee',
    },
    {
      id: 'scene-pier',
      act: 'Chapter II · The Long Way Home',
      title: 'Poise Along the Misty Coast',
      narration:
        'Even seagulls pause mid-tide when his forest tweed jacket passes the jetty. Whether boarding a cedar launch at dawn or strolling past gallery openings by dusk, his quiet discipline sets the standard for every garment bearing the Budderfly crest.',
      image: '/assets/optimized/elephant-chronicles-lg.webp',
      imageSm: '/assets/optimized/elephant-chronicles-sm.webp',
      productId: 'budderfly-crest-polo',
    },
    {
      id: 'scene-sanctuary',
      act: 'Chapter III · Sanctuary & Organic Craft',
      title: 'Stewardship of Living Habitats',
      narration:
        'Before dawn breaks over untouched acacia meadows and clear rivers, he surveys the wild habitats that inspired our organic Sanctuary Series—ensuring pesticide-free cotton and conservation stewardship travel together.',
      image: '/assets/optimized/sanctuary-habitat-lg.webp',
      imageSm: '/assets/optimized/sanctuary-habitat-sm.webp',
      productId: 'sanctuary-elephant-tee',
    },
    {
      id: 'scene-showroom',
      act: 'Chapter IV · Homegrown Showroom',
      title: 'Refined Tailoring, Built to Last',
      narration:
        'Back inside the gallery showroom, framed portraits hang beside crisp organic tees, embroidered polos, cuffed beanies, caps, and brushed fleece—each finished with the understated confidence he prefers.',
      image: '/assets/optimized/hero-lg.webp',
      imageSm: '/assets/optimized/hero-sm.webp',
      productId: 'botanical-dad-hat',
    },
  ],
  journalPosts: [
    {
      id: 'blog-our-story',
      category: '01 · Mascot Mystique',
      title: 'Why Our House Icon Remained Unnamed',
      readTime: 'Elephant Lore',
      body: [
        'Every great house eventually produces a figure too self-possessed for ordinary introductions. Appearing first in our pattern room sketched beside a folded silk square, our plush gentleman in velvet charcoal-wool needed neither biography nor title.',
        'His rule is simple: let impeccable tailoring, tranquil patience, and organic fabric speak while loud logos stay home. Stay composed, friends.',
      ],
    },
    {
      id: 'blog-wildlife-pledge',
      category: '02 · Sanctuaries & Sustainability',
      title: 'Organic Cotton & Wildlife Sanctuary Stewardship',
      readTime: 'Conservation Mission',
      body: [
        'Our Wildlife Sanctuary garments feature original charcoal and ink studies of the African Elephant, Black Panther, and Chimpanzee printed cleanly on Black and White organic cotton tees and heavyweight hoodies alongside the emerald Budderfly crest.',
        'Wildlife sanctuaries rescue endangered animals and safeguard wild habitats—mirroring our eco-friendly production discipline using certified pesticide-free organic cotton and water-based inks.',
      ],
    },
    {
      id: 'blog-craft',
      category: '03 · Craft & Construction',
      title: 'Heavyweight Textiles & Botanical Embroidery',
      readTime: 'Atelier Standards',
      body: [
        'Small-Batch Craftsmanship: Every garment and studio print is finished with measured attention to drape, stitch density, and timeless restraint.',
        'Premium Construction: We source structured heavyweight cottons, soft organic blends, and high-density embroidery threads built for daily wear. Original Design: Every visual concept is created in-house, drawing inspiration from fine art, post-impressionist history, and plant heritage.',
      ],
    },
  ],
};

export const WILDLIFE_COLLECTION = {
  eyebrow: '100% Organic Cotton · Wildlife Sanctuary Apparel',
  headline: 'The Wildlife Sanctuary Series',
  subtitle:
    'Tailored Black and Chalk White tees and heavyweight hoodies adorned with our emerald Budderfly emblem—crafted exclusively in organic fibers.',
  sanctuaryEcoNote:
    'Accredited wildlife sanctuaries rescue displaced wildlife and protect threatened ecosystems. Our Sanctuary Series pairs direct conservation proceeds with eco-friendly best practices: pesticide-free GOTS organic cotton and non-toxic water-based inks.',
  bannerImage: {
    src: '/assets/optimized/sanctuary-habitat-lg.webp',
    srcSm: '/assets/optimized/sanctuary-habitat-sm.webp',
    alt: 'Untouched protected wildlife sanctuary reserve at golden hour with acacia trees, lush woodland canopy, and a tranquil meandering river',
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
      subtitle: '100% organic cotton jersey supporting accredited wildlife sanctuaries.',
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
      fabricLabel: 'White Tee · Black Hoodie · 100% Organic Cotton',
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
    kicker: 'Estate Tailoring',
    title: 'Veranda Polos & Linen Tailoring',
    cta: 'Shop Polos & Hats',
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
    title: 'Plant Based & Plant Manager Tees',
    cta: 'Shop Signature Tees',
    category: 'tees' as const,
    season: 'spring-summer' as const,
    image: {
      src: '/assets/optimized/plant-based-tee-lg.webp',
      srcSm: '/assets/optimized/plant-based-tee-sm.webp',
      alt: 'Model seated before emerald ivy wearing crisp chalk-white Budderfly Collection Plant Based t-shirt',
      focalPosition: 'center 24%',
    },
  },
  {
    id: 'car-autumn',
    kicker: 'Heavyweight Fleece',
    title: 'Heritage Cursive & Espresso Fleece',
    cta: 'Shop Heavyweight Fleece',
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
    title: 'Embroidered Caps & Cuffed Beanies',
    cta: 'Shop Headwear',
    category: 'polos-hats' as const,
    season: 'all' as const,
    image: {
      src: '/assets/optimized/beanie-charcoal-model-lg.webp',
      srcSm: '/assets/optimized/beanie-charcoal-model-sm.webp',
      alt: 'African American male model on a twilight coastal teak rooftop terrace wearing the Heather Charcoal cuffed knit beanie embroidered with the green Budderfly crest, paired with a neutral stone-oatmeal embroidered crewneck sweatshirt and matching sweatpants',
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
    question: 'What foundational silhouettes define the Budderfly Collection?',
    answer:
      'Our Signature Collection centers on four foundational icons: the Botanical Crest Embroidered Dad Hat, Budderfly Crest Embroidered Polo, Organic Botanical Script Tee, and Organic Botanical Script Hoodie—alongside our expanded tees, fleece, Wildlife Sanctuary series, and Elephant Shop garments.',
  },
  {
    question: 'How does the Wildlife Sanctuary Series connect to eco-friendly practices?',
    answer:
      'Wildlife sanctuaries protect endangered animals and living habitats. Every Sanctuary Black & White garment mirrors that mission using 100% organic cotton free of synthetic pesticides and non-toxic water-based inks with proceeds supporting preservation.',
  },
  {
    question: 'How are Budderfly Collection garments constructed and sourced?',
    answer:
      'We weave structured 260–280gsm organic cotton jerseys, breathable cotton pique, 480–500gsm brushed fleece, and high-density multi-stitch embroidery designed to move effortlessly from office hours to weekend leisure.',
  },
  {
    question: 'Do you partner with corporate gifting teams and independent shops?',
    answer:
      'Yes. We serve both Fortune 500 executive gifting programs and local independent boutiques with curated allocations, custom presentation options, and dedicated studio support.',
  },
  {
    question: 'Where do I complete my purchase and qualify for free shipping?',
    answer:
      'Preview colorways, sizing, and textile specs directly on this site, then select Buy on Etsy on any piece to complete your order safely through our official Etsy store—with Free Shipping on Orders Over $200.',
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
    seasonLabel: 'Combed Organic Jersey',
    toneFamily: 'sand-camel',
    price: 30,
    tag: 'Elephant Chronicles Pick',
    description:
      'Tailored to sit cleanly beneath houndstooth, wool, or linen blazers. Pairs understated serif lettering with our official five-leaf emerald Budderfly emblem on substantial combed jersey.',
    fabricSpec: '100% Combed Ring-Spun Organic Cotton · Structured Rib Collar',
    originNote: 'Finished in small studio batches for clean drape under suiting.',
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
    subtitle: 'Fine-Knit Organic Pique · House Flagship',
    category: 'polos-hats',
    categoryLabel: 'Embroidered Polos',
    season: 'spring-summer',
    seasonLabel: 'Organic Pique',
    toneFamily: 'forest-sage',
    price: 65,
    tag: 'Signature Edition',
    isLaunchHarvest: true,
    description:
      'Where private-club tailoring meets homegrown plant heritage. Features our high-density embroidered green Budderfly emblem over breathable organic pique cotton in estate colorways.',
    fabricSpec: '100% Organic Cotton Pique · High-Density Chest Embroidery',
    originNote: 'Crafted with high-density archival embroidery stitch clarity.',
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
        alt: 'Black male model on a sunlit stone terrace wearing Forest Pine Budderfly Crest Embroidered Polo, pleated sand trousers, and tailored espresso-brown suede penny loafers',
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
    subtitle: 'Two-Tone Cream & Olive Twill · Satin-Stitch Embroidery',
    category: 'polos-hats',
    categoryLabel: 'Headwear',
    season: 'year-round',
    seasonLabel: 'House Essential',
    toneFamily: 'forest-sage',
    price: 35,
    tag: 'Signature Crest',
    isLaunchHarvest: true,
    description:
      'Finished with delicate, high-density satin-stitch emerald Budderfly embroidery centered cleanly over our two-tone off-white cream crown and dark olive visor, alongside brushed twill and structured mesh silhouettes.',
    fabricSpec: '100% Brushed Chino Cotton Twill · Fine Satin-Stitch Embroidery',
    originNote: 'Finished individually with an adjustable antique brass or snap closure.',
    fitNote: 'One Size Fits Most — balanced curved visor built for year-round wear.',
    sizes: ['OS'],
    colors: [
      { name: 'Ivory & Olive Brim', hex: '#EAE5D9' },
      { name: 'Washed Sage', hex: '#7A8670' },
      { name: 'Forest Mesh White', hex: '#233D2C' },
    ],
    images: [
      {
        src: '/assets/optimized/dad-hat-lg.webp',
        srcSm: '/assets/optimized/dad-hat-sm.webp',
        alt: 'Young male model wearing the Ivory and Olive Brim Budderfly Collection cap with delicate embroidered green crest and olive herringbone overshirt',
        focalPosition: 'center 16%',
      },
      {
        src: '/assets/optimized/snapback-olive-lg.webp',
        srcSm: '/assets/optimized/snapback-olive-sm.webp',
        alt: 'Off-white cream structured cap with dark olive brim and finely proportioned emerald Budderfly embroidered crest',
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
    stylingNote: 'Pairs cleanly with camel knitwear, organic tees, and tailored olive suiting.',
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
    originNote: 'Printed with eco-friendly water-based inks supporting wildlife habitats.',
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
    seasonLabel: 'Organic Sanctuary',
    toneFamily: 'espresso-onyx',
    price: 75,
    tag: 'Proceeds Protect Wildlife',
    conservationNote:
      '100% Organic Cotton Fleece · Eco-Friendly Inks · Supports Wildlife Sanctuaries',
    description:
      'Heavyweight 500gsm organic brushed fleece framing the African Elephant and vibrant green Budderfly emblem across crisp Onyx Black or Chalk White silhouettes.',
    fabricSpec: '100% GOTS-Certified Organic Brushed Fleece · 500 GSM',
    originNote: 'Finished with non-toxic water-based inks and direct conservation proceeds.',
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
        src: '/assets/optimized/sketch-elephant-lg.webp',
        srcSm: '/assets/optimized/sketch-elephant-sm.webp',
        alt: 'Original Budderfly Collection crosshatch ink study for Sanctuary Elephant Hoodie',
        focalPosition: 'center center',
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
    seasonLabel: 'Organic Sanctuary',
    toneFamily: 'espresso-onyx',
    price: 75,
    tag: 'Proceeds Protect Wildlife',
    conservationNote:
      '100% Organic Cotton Fleece · Water-Based Inks · Supports Wildlife Sanctuaries',
    description:
      'Our nocturnal Black Panther and emerald Budderfly emblem printed on heavyweight Chalk White or Onyx Black organic fleece—engineered cleanly for cool weather with wildlife sanctuary proceeds.',
    fabricSpec: '100% Organic Brushed Cotton Fleece · 500 GSM · Double-Lined Hood',
    originNote: 'Finished in small batches with breathable eco inks and sanctuary proceeds.',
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
    seasonLabel: 'Organic Sanctuary',
    toneFamily: 'espresso-onyx',
    price: 30,
    tag: 'Proceeds Protect Wildlife',
    conservationNote:
      '100% GOTS Organic Cotton & Water-Based Inks · Supports Wildlife Sanctuaries',
    description:
      'Adapted from our original charcoal wildlife study of a contemplative chimpanzee admiring the emerald Budderfly emblem in Black or White pesticide-free organic jersey.',
    fabricSpec: '100% GOTS-Certified Organic Cotton · 260 GSM Soft Jersey',
    originNote: 'Chemical-free organic cotton finished in support of primate sanctuaries.',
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
    subtitle: '480gsm Brushed Organic Fleece · House Flagship',
    category: 'fleece',
    categoryLabel: 'Heavyweight Fleece',
    season: 'fall-winter',
    seasonLabel: '480gsm Heavyweight Fleece',
    toneFamily: 'espresso-onyx',
    price: 75,
    tag: 'New Release',
    description:
      'A classic estate sweatshirt silhouette uniting vintage cream cursive lettering, an ivory swoosh, and our circular emerald five-leaf Budderfly crest over deep charcoal organic fleece.',
    fabricSpec: '85% Organic Combed Cotton / 15% Recycled Poly · 480 GSM Fleece',
    originNote: 'Finished in measured batches with high-opacity archival ink.',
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
        alt: 'Black male model leaning by brass veranda railing wearing Charcoal Budderfly Cursive Heritage Hoodie with a camel-tan wool coat draped along the rail',
        focalPosition: 'center 14%',
      },
    ],
    complementaryIds: ['plant-manager-beanie', 'budderfly-crest-polo', 'organic-script-tee'],
    stylingNote: 'Drape a camel-tan wool overcoat over your forearm or shoulder for crisp gallery evenings.',
  },
  {
    id: 'organic-script-tee',
    sku: 'BC-TE-009',
    name: 'Plant Based Organic Tee',
    subtitle: '280gsm Certified Organic Jersey · House Flagship',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    season: 'spring-summer',
    seasonLabel: 'House Essential',
    toneFamily: 'sand-camel',
    price: 30,
    tag: 'Signature Tee',
    isLaunchHarvest: true,
    description:
      'Pure typographic restraint: crisp serif lettering marks PLANT BASED with our emerald five-leaf Budderfly emblem centered cleanly over combed certified organic cotton jersey.',
    fabricSpec: '100% Certified Organic Combed Cotton · 280 GSM',
    originNote: 'Sustainably grown organic cotton finished with water-based botanical inks.',
    fitNote: 'Relaxed Studio Cut — smooth neckline and breathable drape for everyday wear.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chalk White', hex: '#F6F4EE' },
      { name: 'Warm Cream', hex: '#EFE7D4' },
      { name: 'Olive Moss', hex: '#555A38' },
    ],
    images: [
      {
        src: '/assets/optimized/plant-based-tee-lg.webp',
        srcSm: '/assets/optimized/plant-based-tee-sm.webp',
        alt: 'Model seated before emerald ivy wearing Chalk White Budderfly Collection Plant Based organic t-shirt',
        focalPosition: 'center 24%',
      },
    ],
    complementaryIds: ['organic-mineral-hoodie', 'botanical-dad-hat', 'budderfly-crest-polo'],
    stylingNote: 'Wear relaxed with vintage denim or layer beneath an unstructured earth-tone overshirt.',
  },
  {
    id: 'organic-mineral-hoodie',
    sku: 'BC-FL-017',
    name: 'Organic Botanical Script Hoodie',
    subtitle: 'Mineral-Dyed Organic Cotton · House Flagship',
    category: 'fleece',
    categoryLabel: 'Heavyweight Fleece',
    season: 'fall-winter',
    seasonLabel: 'House Essential',
    toneFamily: 'sand-camel',
    price: 75,
    tag: 'Signature Fleece',
    isLaunchHarvest: true,
    description:
      'Garment-dyed in sunlit earth minerals with crisp centered ORGANIC serif typography and our five-leaf emerald Budderfly emblem—the cool-weather counterpart to our Organic Script Tee.',
    fabricSpec: '100% Mineral-Dyed Organic Cotton French Terry · 460 GSM',
    originNote: 'Pigment mineral wash paired with eco-friendly emerald leaf screen printing.',
    fitNote: 'Relaxed Coastal Cut — soft double-lined hood and structured rib cuffs.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Golden Ochre', hex: '#D8B168' },
      { name: 'Sage Mist', hex: '#94A18B' },
      { name: 'Charcoal Ash', hex: '#595957' },
    ],
    images: [
      {
        src: '/assets/optimized/organic-mineral-hoodie-lg.webp',
        srcSm: '/assets/optimized/organic-mineral-hoodie-sm.webp',
        alt: 'African American male model on coastal cliff wearing Golden Ochre Organic Botanical Script Hoodie',
        focalPosition: 'center 16%',
      },
    ],
    complementaryIds: ['organic-script-tee', 'botanical-dad-hat', 'budderfly-crest-polo'],
    stylingNote: 'Wear solo with cream chinos along coastal overlooks or layer under a camel coat.',
  },
  {
    id: 'couture-crest-tee',
    sku: 'BC-TE-010',
    name: 'Homegrown Couture Crest Tee',
    subtitle: '280gsm Combed Organic Cotton · House Flagship',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    season: 'year-round',
    seasonLabel: 'Atelier Essential',
    toneFamily: 'forest-sage',
    price: 30,
    tag: 'House Crest',
    description:
      'Features the full-size vibrant green Budderfly crest set cleanly above our wide-tracked BUDDERFLY serif mark and subtle homegrown couture signature.',
    fabricSpec: '100% Combed Ring-Spun Organic Cotton · Smooth Preshrunk Jersey',
    originNote: 'Archival botanical print crafted for rich emerald tone retention.',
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
    subtitle: 'Ribbed Acrylic-Cotton Knit · Signature Essential',
    category: 'polos-hats',
    categoryLabel: 'Headwear',
    season: 'fall-winter',
    seasonLabel: 'Ribbed Knit Essential',
    toneFamily: 'espresso-onyx',
    price: 35,
    tag: 'Signature Knit',
    description:
      'Double-cuffed ribbed knit beanie finished at front cuff with crisp high-density embroidery of the official green Budderfly emblem.',
    fabricSpec: 'Soft Ribbed Knit · Structured Folded Cuff · Multi-Stitch Crest',
    originNote: 'Embroidered with fine multi-stitch clarity across textured ribbing.',
    fitNote: 'One Size Fits Most — snug ribbed cuff maintains shape season after season.',
    sizes: ['OS'],
    colors: [
      { name: 'Heather Charcoal', hex: '#2F2D2C' },
      { name: 'Optic White', hex: '#F7F7F7' },
    ],
    images: [
      {
        src: '/assets/optimized/beanie-charcoal-model-lg.webp',
        srcSm: '/assets/optimized/beanie-charcoal-model-sm.webp',
        alt: 'African American male model on a twilight coastal rooftop terrace wearing the Heather Charcoal cuffed knit beanie embroidered with the green Budderfly crest, neutral stone-oatmeal embroidered crewneck sweatshirt, and matching sweatpants',
        focalPosition: 'center 16%',
      },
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
    complementaryIds: ['budderfly-cursive-hoodie', 'atelier-timepiece-set', 'espresso-crest-hoodie'],
    stylingNote: 'Style Heather Charcoal with a neutral stone-oatmeal embroidered sweatshirt, matching sweatpants, and cream suede sneakers.',
  },
  {
    id: 'espresso-crest-hoodie',
    sku: 'BC-FL-012',
    name: 'Espresso Crest Heavyweight Hoodie',
    subtitle: '480gsm Brushed Organic Fleece · Heritage Roast',
    category: 'fleece',
    categoryLabel: 'Heavyweight Fleece',
    season: 'fall-winter',
    seasonLabel: 'Heavyweight Fleece',
    toneFamily: 'espresso-onyx',
    price: 75,
    tag: 'Heavyweight Fleece',
    description:
      'Heavyweight earth-tone fleece engineered to layer neatly under wool overcoats. Cut in rich roasted espresso cotton with an ivory and gold crest embroidered at the chest.',
    fabricSpec: '85% Organic Combed Cotton / 15% Recycled Poly · 480 GSM Fleece',
    originNote: 'Constructed with a dense double-lined hood and reinforced cuffs.',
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
    conservationNote: 'Mascot Signature Edition · 100% Combed Organic Cotton',
    description:
      'Celebrates our distinguished plush elephant icon in tortoiseshell glasses, white Oxford shirting, blackwatch blazer, pocket square, and emerald Budderfly scarf.',
    fabricSpec: '100% Organic Ring-Spun Combed Cotton · 280 GSM',
    originNote: 'Finished with fine-art archival print detail on combed jersey.',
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
        alt: '3D animated collectible plush Budderfly Elephant mascot in glasses, blazer, pocket square, khakis, and botanical silk scarf',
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
    seasonLabel: 'Studio Lounge Set',
    toneFamily: 'sand-camel',
    price: 85,
    tag: 'Studio Edition',
    description:
      'Conceived in our pattern room as a matched raw-ecru crewneck and lounge short set centered around our original horology dial with botanical hour markers.',
    fabricSpec: 'Organic Fleece Blend · 440 GSM Raglan Crewneck & Lounge Short',
    originNote: 'Finished with breathable archival inks and soft brushed backing.',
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
    subtitle: '270gsm Collegiate Organic Print · 100% Organic Cotton',
    category: 'tees',
    categoryLabel: 'Signature Tees',
    season: 'spring-summer',
    seasonLabel: '270gsm Organic Jersey',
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
    subtitle: '480gsm Brushed Organic French Terry · Signature Fleece',
    category: 'fleece',
    categoryLabel: 'Heavyweight Fleece',
    season: 'fall-winter',
    seasonLabel: 'Heavyweight French Terry',
    toneFamily: 'sand-camel',
    price: 75,
    tag: 'House Favorite',
    description:
      'Heavy brushed French terry finished with our balanced LOVE botanical lockup incorporating our emerald Budderfly mark. Substantial hood structure finished with zero-bulk seams.',
    fabricSpec: '100% Ring-Spun Organic French Terry · Double-Lined Hood',
    originNote: 'Finished in brushed organic French terry for clean ink saturation.',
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
    title: '01. Estate Veranda Tailoring',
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
    title: '03. Heavyweight Heritage Fleece',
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
    title: '04. Plant Based Atelier Jersey',
    caption: 'Structured 280gsm combed organic jersey anchored by our emerald five-leaf crest.',
    productId: 'organic-script-tee',
    image: {
      src: '/assets/optimized/plant-based-tee-lg.webp',
      srcSm: '/assets/optimized/plant-based-tee-sm.webp',
      alt: 'Model seated before emerald ivy wearing Chalk White Budderfly Collection Plant Based organic cotton tee',
      focalPosition: 'center 24%',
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

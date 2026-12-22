import { SITE_CONFIG } from '../config/siteConfig';
import type { CategoryFilter, FaqItem, GiftGuideSet } from '../types/store';

export const CATEGORY_DEFINITIONS: {
  id: CategoryFilter;
  label: string;
  shortLabel: string;
  path: string;
  headline: string;
  description: string;
}[] = [
  {
    id: 'all',
    label: 'All Pieces',
    shortLabel: 'All',
    path: '/',
    headline: 'Budderfly Collection',
    description:
      'Browse tees, hoodies, polos, knitwear, headwear, home goods, and everyday accessories from Budderfly Collection. Checkout safely on Etsy. Take a look.',
  },
  {
    id: 'tees',
    label: 'Tees',
    shortLabel: 'Tees',
    path: '/tees',
    headline: 'Tees',
    description:
      'Soft everyday cotton tees with small green five-leaf details and clean prints. Made to order and shipped from the U.S. Take a look.',
  },
  {
    id: 'hoodies-fleece',
    label: 'Hoodies & Fleece',
    shortLabel: 'Hoodies & Fleece',
    path: '/hoodies-fleece',
    headline: 'Hoodies & Fleece',
    description:
      'Warm hoodies, crewnecks, zip-ups, and organic joggers built for cooler days. Honest fabrics and plain sizing. Take a look.',
  },
  {
    id: 'polo-knitwear',
    label: 'Polo & Knitwear',
    shortLabel: 'Polo & Knitwear',
    path: '/polo-knitwear',
    headline: 'Polo & Knitwear',
    description:
      'Classic cotton pique polos, quarter-zips, knitted sweaters, cardigans, and sweater vests with a small embroidered leaf. Take a look.',
  },
  {
    id: 'headwear',
    label: 'Headwear',
    shortLabel: 'Headwear',
    path: '/headwear',
    headline: 'Headwear',
    description:
      'Dad hats, organic caps, beanies, bucket hats, snapbacks, and truckers with clean embroidered five-leaf stitching. Take a look.',
  },
  {
    id: 'home',
    label: 'Budderfly at Home',
    shortLabel: 'Home',
    path: '/home',
    headline: 'Budderfly at Home',
    description:
      'Pillows, throws, tapestries, soy candles, framed prints, aprons, mugs, and coasters for calm, welcoming living spaces. Take a look.',
  },
  {
    id: 'accessories',
    label: 'Accessories',
    shortLabel: 'Accessories',
    path: '/accessories',
    headline: 'Accessories',
    description:
      'Canvas totes, journals, socks, scarves, quick-dry swim trunks, and a knitted pet sweater for small-to-medium dogs. Take a look.',
  },
  {
    id: 'sanctuary',
    label: 'Sanctuary',
    shortLabel: 'Sanctuary',
    path: '/sanctuary',
    headline: 'The Sanctuary Series',
    description:
      'Wildlife designs only — Elephant, Lion, Panther, Rhino, and Chimp hoodies paired with our small green five-leaf mark. Take a look.',
  },
  {
    id: 'elephant-shop',
    label: 'Elephant Shop',
    shortLabel: 'Elephant',
    path: '/elephant-shop',
    headline: 'The Elephant Shop',
    description:
      'Pieces featuring our gray-wash elephant icon — the Elephant Ambassador Tee and Elephant Sanctuary Hoodie. Take a look.',
  },
];

export const HERO_CAMPAIGN_MEDIA = {
  src: '/assets/optimized/ralph-hero-lg.webp',
  srcSm: '/assets/optimized/ralph-hero-sm.webp',
  alt: 'Budderfly Collection coastal campaign with three Black models in an olive blazer over the Plant Manager Tee, a white hoodie with dark trousers, and a navy embroidered polo with cream trousers',
};

export const STORE_BANNER_MEDIA = {
  src: '/assets/optimized/hero-lg.webp',
  srcSm: '/assets/optimized/hero-sm.webp',
  alt: 'Budderfly Collection showroom wall with framed portraits, trailing green ivy, and cotton garments hanging on a brass rack',
};

export const BRAND_STORY = {
  headline: 'Budderfly Collection — Homegrown Couture',
  eyebrow: 'About the Brand',
  paragraphs: [
    'Budderfly Collection is a Black-owned fashion and home brand based in Playa del Rey, California. Founded by Eric Thomas, we make clothes and home goods with one small green leaf on them. Nothing loud. Just good pieces you actually want to wear and keep around the house.',
    'Cannabis culture deserves better representation. We are about changing perceptions without announcing that we are changing perceptions. We are not promoting consumption. We are celebrating a lifestyle, a mindset, and a connection to the natural world.',
    'We are starting small and building this the right way. If you are one of our first ten genuine customers, thank you for riding with us from the start. We tell you plainly what every piece is made of, and every order goes through Etsy for safe checkout.',
    SITE_CONFIG.houseLine,
  ],
};

export const CRAFT_PILLARS = [
  {
    index: '01',
    title: 'Made to Order',
    description:
      'Every piece is made when you order it. That cuts down on wasted stock and keeps our footprint honest.',
  },
  {
    index: '02',
    title: 'Honest Materials',
    description:
      'If a piece is organic cotton, we say so. If it is cotton-poly or recycled polyester sherpa, we tell you plainly.',
  },
  {
    index: '03',
    title: 'Built for Real Life',
    description:
      'Clothes and home goods with one small green leaf that work at the office, on the porch, or hosting friends.',
  },
];

export const ELEPHANT_MASCOT_WORLD = {
  shopPanel: {
    eyebrow: 'Budderfly Collection',
    title: 'The Elephant Shop',
    subtitle: 'Easy cotton tees and hoodies alongside our gray-wash elephant icon',
    image: {
      src: '/assets/optimized/elephant-shop-lg.webp',
      srcSm: '/assets/optimized/elephant-shop-sm.webp',
      alt: 'Gray-wash plush Budderfly elephant mascot wearing tortoiseshell glasses, white shirt, plaid blazer, khaki chinos, and a green leaf scarf',
      focalPosition: 'center 25%',
    },
  },
  chroniclesPanel: {
    eyebrow: 'Story & Lore',
    title: 'Elephant Chronicles',
    subtitle: 'He travels light, keeps quiet, and never has needed a name',
    image: {
      src: '/assets/optimized/elephant-chronicles-lg.webp',
      srcSm: '/assets/optimized/elephant-chronicles-sm.webp',
      alt: 'Gray-wash plush Budderfly elephant mascot standing on a misty wooden pier in aviator glasses, tweed blazer, khaki trousers, and green leaf scarf',
      focalPosition: 'center 22%',
    },
  },
  originLegend: {
    eyebrow: 'Story & Lore · No Name Needed',
    title: 'The Quietest Character in the Room',
    epitaph:
      'No business card, no big introduction—just a steady presence who prefers good clothes over loud talk.',
    aphorisms: [
      'People keep asking how the patio ferns stay so green whenever he stops by.',
      'He takes his time picking fabrics and always checks the collar stitching twice.',
      'Even on breezy mornings by the coast, he keeps the green leaf scarf neatly folded.',
      'He never rushes a good conversation—or a game of chess.',
    ],
  },
  filmScenes: [
    {
      id: 'scene-library',
      act: 'Chapter I · The Quiet Chair',
      title: 'Origin Without a Name',
      narration:
        'He showed up one cool autumn morning in tortoiseshell glasses, khakis, a pressed white shirt, a plaid jacket, and a green Budderfly scarf. Nobody caught his name, and nobody has asked for one since.',
      image: '/assets/optimized/elephant-shop-lg.webp',
      imageSm: '/assets/optimized/elephant-shop-sm.webp',
      productId: 'plant-manager-tee',
    },
    {
      id: 'scene-pier',
      act: 'Chapter II · The Long Way Home',
      title: 'Calm Along the Coast',
      narration:
        'Whether walking past the wooden pier at sunrise or dropping by a friend’s backyard dinner, he wears clothes that feel easy and last a long time.',
      image: '/assets/optimized/elephant-chronicles-lg.webp',
      imageSm: '/assets/optimized/elephant-chronicles-sm.webp',
      productId: 'embroidered-leaf-polo',
    },
    {
      id: 'scene-sanctuary',
      act: 'Chapter III · Out in the Open',
      title: 'Inspired by Nature',
      narration:
        'Our Sanctuary hoodies feature clean animal drawings alongside the small green leaf—inspired by real wildlife and made to wear year after year.',
      image: '/assets/optimized/sanctuary-habitat-lg.webp',
      imageSm: '/assets/optimized/sanctuary-habitat-sm.webp',
      productId: 'elephant-sanctuary-hoodie',
    },
    {
      id: 'scene-showroom',
      act: 'Chapter IV · Everyday Favorites',
      title: 'Simple Things Done Well',
      narration:
        'Tees, hoodies, polos, knitwear, hats, and home goods—every piece carries the same plain idea: keep it clean and make it last.',
      image: '/assets/optimized/hero-lg.webp',
      imageSm: '/assets/optimized/hero-sm.webp',
      productId: 'embroidered-leaf-dad-hat',
    },
  ],
  journalPosts: [
    {
      id: 'blog-our-story',
      category: '01 · Elephant Chronicles',
      title: 'Why Our Elephant Doesn’t Have a Name',
      readTime: 'Brand Story',
      body: [
        'Some characters do not need a long backstory. Our gray-wash elephant first showed up in our sketches wearing a good blazer and a green leaf scarf, keeping things relaxed.',
        'That is the whole vibe of Budderfly Collection: good fabrics, calm confidence, and zero need to shout.',
      ],
    },
    {
      id: 'blog-nature-inspired',
      category: '02 · House Philosophy',
      title: 'Rooted in Nature, Plain and Simple',
      readTime: 'Our Approach',
      body: [
        'Cannabis culture deserves better representation. Changing perceptions without announcing that we are changing perceptions starts with clothes you feel proud to wear anywhere—around family, at work, or out on the weekend.',
        SITE_CONFIG.houseLine,
      ],
    },
    {
      id: 'blog-materials',
      category: '03 · Fabric Notes',
      title: 'How We Label What You Are Buying',
      readTime: 'Materials Guide',
      body: [
        'When a tee, hoodie, hat, or apron is organic cotton, we mark it clearly. When knitwear is a 55% cotton / 45% polyester blend or sherpa is 100% recycled polyester, we tell you right up front.',
        'No gimmicks, no hidden fine print—just clear labels so you know what arrives at your door.',
      ],
    },
  ],
};

export const WILDLIFE_COLLECTION = {
  eyebrow: 'Original Artwork · Sanctuary Hoodies',
  headline: 'The Sanctuary Hoodie Series',
  subtitle:
    'Elephant, Lion, Panther, Rhino, and Chimp hoodies featuring clean artwork paired with our small green five-leaf logo.',
  sanctuaryEcoNote:
    'Inspired by wildlife and the places worth protecting. Every hoodie is made to order so nothing sits unsold in a warehouse.',
  bannerImage: {
    src: '/assets/optimized/sanctuary-habitat-lg.webp',
    srcSm: '/assets/optimized/sanctuary-habitat-sm.webp',
    alt: 'Open savanna landscape at golden hour with acacia trees, green canopy, and a quiet river',
  },
  guardians: [
    {
      id: 'elephant',
      title: 'Elephant Sanctuary Hoodie',
      fabricLabel: 'Made to order · Classic fit',
      subtitle: 'Our gray-wash elephant artwork paired with a small green leaf.',
      productId: 'elephant-sanctuary-hoodie',
      alternateProductId: 'elephant-ambassador-tee',
      primaryToggleLabel: 'Show Hoodie',
      alternateToggleLabel: 'Show Tee',
      primaryImage: {
        src: '/assets/optimized/sanctuary-elephant-black-hoodie-lg.webp',
        srcSm: '/assets/optimized/sanctuary-elephant-black-hoodie-sm.webp',
        alt: 'Black female model wearing black Elephant Sanctuary Hoodie with gray elephant artwork',
        focalPosition: 'center 14%',
      },
      alternateImage: {
        src: '/assets/optimized/sanctuary-elephant-white-tee-lg.webp',
        srcSm: '/assets/optimized/sanctuary-elephant-white-tee-sm.webp',
        alt: 'Black male model wearing white Elephant Ambassador Tee with khaki trousers',
        focalPosition: 'center 14%',
      },
    },
    {
      id: 'panther',
      title: 'Panther Sanctuary Hoodie',
      fabricLabel: 'Made to order · Classic fit',
      subtitle: 'Clean black panther artwork in chalk white or black.',
      productId: 'panther-sanctuary-hoodie',
      alternateProductId: 'panther-sanctuary-hoodie',
      primaryToggleLabel: 'White Hoodie',
      alternateToggleLabel: 'Black Hoodie',
      primaryImage: {
        src: '/assets/optimized/panther-cream-model-lg.webp',
        srcSm: '/assets/optimized/panther-cream-model-sm.webp',
        alt: 'Black female model wearing chalk white Panther Sanctuary Hoodie',
        focalPosition: 'center 16%',
      },
      alternateImage: {
        src: '/assets/optimized/22_f3482366-lg.webp',
        srcSm: '/assets/optimized/22_f3482366-sm.webp',
        alt: 'Black female model wearing black Panther Sanctuary Hoodie',
        focalPosition: 'center 16%',
      },
    },
    {
      id: 'chimp',
      title: 'Chimp Sanctuary Hoodie',
      fabricLabel: 'Made to order · Classic fit',
      subtitle: 'Original charcoal chimpanzee drawing paired with our five-leaf mark.',
      productId: 'chimp-sanctuary-hoodie',
      alternateProductId: undefined,
      primaryToggleLabel: '',
      alternateToggleLabel: '',
      primaryImage: {
        src: '/assets/optimized/sanctuary-chimp-black-tee-lg.webp',
        srcSm: '/assets/optimized/sanctuary-chimp-black-tee-sm.webp',
        alt: 'Black male model wearing black Chimp Sanctuary graphic top with charcoal trousers',
        focalPosition: 'center 14%',
      },
      alternateImage: undefined,
    },
  ],
};

export const SEASONAL_CAROUSEL = [
  {
    id: 'car-tees',
    kicker: 'Plant Manager',
    title: 'Tees',
    cta: 'Shop Tees',
    category: 'tees' as const,
    season: 'spring-summer' as const,
    image: {
      src: '/assets/optimized/16_681fca70-lg.webp',
      srcSm: '/assets/optimized/16_681fca70-sm.webp',
      alt: 'Black male model wearing olive houndstooth blazer over cream Plant Manager Tee',
      focalPosition: 'center 16%',
    },
  },
  {
    id: 'car-plant-based',
    kicker: 'Signature Tee',
    title: 'Plant Based',
    cta: 'Shop Tees',
    category: 'tees' as const,
    season: 'spring-summer' as const,
    image: {
      src: '/assets/optimized/plant-based-tee-lg.webp',
      srcSm: '/assets/optimized/plant-based-tee-sm.webp',
      alt: 'Model seated in front of green ivy wearing white Plant Based Tee with small green leaf emblem',
      focalPosition: 'center 22%',
    },
  },
  {
    id: 'car-hoodies',
    kicker: 'Warm Layers',
    title: 'Hoodies & Fleece',
    cta: 'Shop Hoodies & Fleece',
    category: 'hoodies-fleece' as const,
    season: 'fall-winter' as const,
    image: {
      src: '/assets/optimized/budderfly-cursive-hoodie-lg.webp',
      srcSm: '/assets/optimized/budderfly-cursive-hoodie-sm.webp',
      alt: 'Black male model leaning on a balcony railing wearing the charcoal Budderfly script hoodie',
      focalPosition: 'center 16%',
    },
  },
  {
    id: 'car-knitwear',
    kicker: 'Classic Fit',
    title: 'Polo & Knitwear',
    cta: 'Shop Polo & Knitwear',
    category: 'polo-knitwear' as const,
    season: 'spring-summer' as const,
    image: {
      src: '/assets/optimized/polo-forest-lg.webp',
      srcSm: '/assets/optimized/polo-forest-sm.webp',
      alt: 'Black male model on a sunlit terrace wearing forest green Embroidered Leaf Polo and sand trousers',
      focalPosition: 'center 14%',
    },
  },
  {
    id: 'car-headwear',
    kicker: 'Beanie & Fleece',
    title: 'Headwear',
    cta: 'Shop Headwear',
    category: 'headwear' as const,
    season: 'all' as const,
    image: {
      src: '/assets/optimized/beanie-charcoal-model-lg.webp',
      srcSm: '/assets/optimized/beanie-charcoal-model-sm.webp',
      alt: 'Black male model wearing charcoal Organic Leaf Beanie with cream crewneck and sweatpants',
      focalPosition: 'center 16%',
    },
  },
];

export const FOUNDER_PROFILE = {
  name: 'Eric Thomas',
  role: 'Founder',
  quote:
    'I started Budderfly Collection because cannabis culture deserves better representation—clothes you feel good wearing around anybody, with one small leaf and nothing extra.',
  noteParagraphs: [
    'Budderfly Collection comes first, and my name comes second. I am Eric Thomas, based in Playa del Rey, California. I wanted a brand that looked grown up and felt natural—something rooted in real life instead of loud jokes or clichés.',
    'Every tee, hoodie, polo, hat, and home item here is made to order and checked out safely on Etsy. We are still growing, so if you are one of our first ten genuine customers, thank you for showing up early and sharing it with a friend.',
  ],
  image: {
    src: '/assets/optimized/founder-eric-lg.webp',
    srcSm: '/assets/optimized/founder-eric-sm.webp',
    alt: 'Eric Thomas, founder of Budderfly Collection, wearing a navy blazer and white pocket square',
    focalPosition: 'center 14%',
  },
};

export const GIFT_GUIDE_SETS: GiftGuideSet[] = [
  {
    id: 'host-set',
    name: 'Host Set',
    priceLabel: 'About $88',
    description: 'Easy housewarming gift for the friend who always pours a drink and sets the table right.',
    items: [
      { productId: 'oakmoss-amber-candle', label: 'Oakmoss & Amber Candle ($40.00)' },
      { productId: 'ceramic-mug', label: 'Ceramic Mug ($22.99)' },
      { productId: 'stoneware-coaster-set', label: 'Stoneware Coaster Set ($24.99)' },
    ],
    image: '/src/assets/images/budderfly_home_clean_1797933888706.jpg',
    imageAlt: 'Sunlit living room coffee table featuring the frosted wooden-wick candle, wheat sand leaf pillow, and striped cream blanket',
  },
  {
    id: 'estate-set',
    name: 'Estate Set',
    priceLabel: 'About $125',
    description: 'A warm sofa refresh made for slow Sundays, good movies, and afternoon naps.',
    items: [
      { productId: 'sherpa-throw-blanket', label: 'Sherpa Throw Blanket ($74.99)' },
      { productId: 'square-pillow-sand', label: 'Leaf Throw Pillow — Wheat Sand ($49.99)' },
    ],
    image: '/src/assets/images/budderfly_home_clean_1797933888706.jpg',
    imageAlt: 'Cream linen sofa dressed with the wheat sand 18×18 leaf throw pillow and forest-and-gold striped cream blanket',
  },
  {
    id: 'greenhouse-set',
    name: 'Greenhouse Set',
    priceLabel: 'About $110–$124',
    description: 'For the person tending herbs on the windowsill, weekend grilling, and backyard dinners.',
    items: [
      { productId: 'embroidered-apron', label: 'Embroidered Apron ($44.99)' },
      { productId: 'farmers-tea-towel', label: 'Farmers Tea Towel ($24.99)' },
      { productId: 'plant-manager-tee', label: 'Plant Manager Tee ($39.99–$43.99)' },
    ],
    image: '/src/assets/images/v2_home_kitchen_1797919352810.jpg',
    imageAlt: 'Black woman smiling in a sunlit kitchen wearing a natural cotton canvas apron with small green leaf emblem',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-shipping',
    question: 'How does shipping work?',
    answer:
      'U.S. orders of $200 and up ship free. Orders under $200 have shipping charged and calculated at checkout on Etsy. Because each item is made to order, delivery windows appear clearly on Etsy before you pay.',
  },
  {
    id: 'faq-made-to-order',
    question: 'Is everything made to order?',
    answer:
      'Yes. We make each item when you order it instead of keeping piles of extra inventory in a warehouse. That helps cut down on waste.',
  },
  {
    id: 'faq-returns',
    question: 'What is your return policy?',
    answer:
      'Because items are made to order, returns and exchanges follow the policy listed on our Etsy shop. If anything arrives damaged, misprinted, or wrong, message us on Etsy or email concierge@budderflycollection.com and we will make it right.',
  },
  {
    id: 'faq-sizing',
    question: 'How do your clothes fit?',
    answer:
      'Most of our clothing is unisex with a classic, male-driven cut. A few pieces—like the Embroidered Leaf Polo and Embroidered Leaf Quarter-Zip—use a men’s classic fit, worn by anybody. Between sizes? Size up for a relaxed fit. Check the Size Guide on any listing for exact measurements.',
  },
  {
    id: 'faq-beanie',
    question: 'Does the Organic Leaf Beanie run small?',
    answer:
      'Yes, our Organic Leaf Beanie fits snug. If you like extra room or wear braids, locs, or thicker hair, consider sizing up or trying our cuffed Budderfly Knit Beanie.',
  },
  {
    id: 'faq-etsy',
    question: 'Why do I check out on Etsy?',
    answer:
      'You browse everything right here, pick your colors and sizes, and then click Buy on Etsy to check out securely on Etsy in a new tab. Etsy handles payments, receipts, and order tracking.',
  },
  {
    id: 'faq-store',
    question: 'Do you have a physical store?',
    answer:
      'No, we are online-first. Budderfly Collection is based in Playa del Rey, California and ships nationwide across the U.S.',
  },
  {
    id: 'faq-newsletter',
    question: 'What is The Collector’s Dispatch?',
    answer:
      'It is our short email note sent every two weeks with early access to new drops and brand updates. No spam and no discount codes.',
  },
];

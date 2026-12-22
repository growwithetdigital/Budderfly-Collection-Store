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
      'Browse tees, hoodies, polos, knitwear, headwear, jackets, home goods, and everyday accessories from Budderfly Collection. Checkout safely on Etsy. Take a look.',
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
    id: 'jackets',
    label: 'Jackets',
    shortLabel: 'Jackets',
    path: '/jackets',
    headline: 'Jackets',
    description:
      'Duck cloth work jackets, recycled sherpa jackets, and sherpa vests built for layering on cool mornings and evenings. Take a look.',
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
        'Tees, hoodies, polos, knitwear, jackets, hats, and home goods—every piece carries the same plain idea: keep it clean and make it last.',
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
    id: 'car-jackets',
    kicker: 'Outerwear',
    title: 'Duck Cloth & Sherpa Jackets',
    cta: 'Shop Jackets',
    category: 'jackets' as const,
    season: 'fall-winter' as const,
    image: {
      src: '/src/assets/images/v2_duck_jacket_1797919290570.jpg',
      srcSm: '/src/assets/images/v2_duck_jacket_1797919290570.jpg',
      alt: 'Black male model on a front porch wearing Duck Cloth Work Jacket with corduroy collar and small green leaf',
      focalPosition: 'center 18%',
    },
  },
  {
    id: 'car-knitwear',
    kicker: 'Polo & Knitwear',
    title: 'Polos, Sweaters & Cardigans',
    cta: 'Shop Polo & Knitwear',
    category: 'polo-knitwear' as const,
    season: 'spring-summer' as const,
    image: {
      src: '/src/assets/images/v2_knitwear_estate_1797919294585.jpg',
      srcSm: '/src/assets/images/v2_knitwear_estate_1797919294585.jpg',
      alt: 'Black couple standing by a tennis court hedge wearing Knitted Leaf Sweater and Knitted Leaf Cardigan',
      focalPosition: 'center 18%',
    },
  },
  {
    id: 'car-home',
    kicker: 'Budderfly at Home',
    title: 'Pillows, Candles & Kitchen',
    cta: 'Shop Home',
    category: 'home' as const,
    season: 'all' as const,
    image: {
      src: '/src/assets/images/v2_home_living_1797919350921.jpg',
      srcSm: '/src/assets/images/v2_home_living_1797919350921.jpg',
      alt: 'Black couple in a sunlit living room with wheat lumbar pillow, sherpa throw, woven leaf tapestry, and soy candle',
      focalPosition: 'center 25%',
    },
  },
  {
    id: 'car-accessories',
    kicker: 'Accessories',
    title: 'Totes, Scarves, Swim & Pets',
    cta: 'Shop Accessories',
    category: 'accessories' as const,
    season: 'all' as const,
    image: {
      src: '/src/assets/images/v2_accessories_library_1797919351527.jpg',
      srcSm: '/src/assets/images/v2_accessories_library_1797919351527.jpg',
      alt: 'Black man and woman on stone library steps with Estate Canvas Tote, embroidered scarf, and hardcover journal',
      focalPosition: 'center 20%',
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
    'Every tee, hoodie, polo, jacket, hat, and home item here is made to order and checked out safely on Etsy. We are still growing, so if you are one of our first ten genuine customers, thank you for showing up early and sharing it with a friend.',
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
    priceLabel: 'About $89',
    description: 'Easy housewarming gift for the friend who always pours a drink and sets the table right.',
    items: [
      { productId: 'oakmoss-amber-candle', label: 'Oakmoss & Amber Candle ($44.99)' },
      { productId: 'ceramic-mug', label: 'Ceramic Mug ($22.99)' },
      { productId: 'stoneware-coaster-set', label: 'Stoneware Coaster Set ($24.99)' },
    ],
    image: '/src/assets/images/v2_home_living_1797919350921.jpg',
    imageAlt: 'Sunlit living room coffee table featuring a soy candle, stoneware mug, and neutral pillows',
  },
  {
    id: 'estate-set',
    name: 'Estate Set',
    priceLabel: 'About $119',
    description: 'A warm sofa refresh made for slow Sundays, good movies, and afternoon naps.',
    items: [
      { productId: 'sherpa-throw-blanket', label: 'Sherpa Throw Blanket ($74.99)' },
      { productId: 'lumbar-pillow-wheat', label: 'Lumbar Pillow — Wheat ($44.99)' },
    ],
    image: '/src/assets/images/v2_home_living_1797919350921.jpg',
    imageAlt: 'Cream sofa dressed with a wheat lumbar pillow and ivory sherpa throw blanket',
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

export const TRADE_FAQS = FAQ_ITEMS;

export const ATELIER_LOOKBOOK = [
  {
    id: 'look-jackets',
    title: '01. Duck Cloth & Sherpa',
    caption: 'Work jackets with corduroy collars and recycled sherpa layers built for cool weather.',
    productId: 'duck-cloth-work-jacket',
    image: {
      src: '/src/assets/images/v2_duck_jacket_1797919290570.jpg',
      srcSm: '/src/assets/images/v2_duck_jacket_1797919290570.jpg',
      alt: 'Black male model wearing Duck Cloth Work Jacket on a wooden porch',
      focalPosition: 'center 16%',
    },
  },
  {
    id: 'look-knitwear',
    title: '02. Knitwear & Polos',
    caption: 'Classic cotton pique polos and cotton-poly knitted sweaters, cardigans, and vests.',
    productId: 'knitted-leaf-sweater',
    image: {
      src: '/src/assets/images/v2_knitwear_estate_1797919294585.jpg',
      srcSm: '/src/assets/images/v2_knitwear_estate_1797919294585.jpg',
      alt: 'Black couple standing near a tennis court hedge wearing knitted leaf sweater and cardigan',
      focalPosition: 'center 16%',
    },
  },
  {
    id: 'look-home',
    title: '03. Budderfly at Home',
    caption: 'Wheat pillows, sherpa throws, woven wall tapestries, soy candles, and kitchen pieces.',
    productId: 'lumbar-pillow-wheat',
    image: {
      src: '/src/assets/images/v2_home_living_1797919350921.jpg',
      srcSm: '/src/assets/images/v2_home_living_1797919350921.jpg',
      alt: 'Black couple relaxing on a cream sofa with leaf lumbar pillow and sherpa throw blanket',
      focalPosition: 'center 24%',
    },
  },
  {
    id: 'look-porch',
    title: '04. Front Porch & Pets',
    caption: 'Everyday essentials for you, the kitchen, the pool, and small-to-medium dogs.',
    productId: 'knitted-leaf-pet-sweater',
    image: {
      src: '/src/assets/images/v2_pet_sweater_1797919352849.jpg',
      srcSm: '/src/assets/images/v2_pet_sweater_1797919352849.jpg',
      alt: 'Smiling Black man on a sunny porch beside a small-to-medium dog in a green knitted pet sweater',
      focalPosition: 'center 20%',
    },
  },
];

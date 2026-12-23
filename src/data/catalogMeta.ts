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
      'Browse all 69 live pieces from Budderfly Collection — tees, hoodies, polos, jackets, headwear, home goods, and accessories. Order directly on Etsy.',
  },
  {
    id: 'tees',
    label: 'Tees',
    shortLabel: 'Tees',
    path: '/tees',
    headline: 'Tees',
    description:
      'Sixteen everyday botanical clothing tees with clean type and our small green leaf. Made to order in real sizes, ready to ship through Etsy. Take a look.',
  },
  {
    id: 'hoodies-fleece',
    label: 'Hoodies & Fleece',
    shortLabel: 'Hoodies & Fleece',
    path: '/hoodies-fleece',
    headline: 'Hoodies & Fleece',
    description:
      'Pullover hoodies, zip-ups, and heavyweight joggers from Budderfly Collection. Warm layers made to order on Etsy. Take a look.',
  },
  {
    id: 'jackets-layers',
    label: 'Jackets & Layers',
    shortLabel: 'Jackets & Layers',
    path: '/jackets-layers',
    headline: 'Jackets & Layers',
    description:
      'Sturdy cotton duck cloth work jacket and classic fit quarter-zip pullover, each finished with one small embroidered green leaf on the chest. Take a look.',
  },
  {
    id: 'polo-staples',
    label: 'Polo & Staples',
    shortLabel: 'Polo & Staples',
    path: '/polo-staples',
    headline: 'Polo & Staples',
    description:
      'Our classic fit Embroidered Leaf Polo shirt with one small green leaf on the chest, worn by anybody. Simple, sharp, and built to wear. Take a look.',
  },
  {
    id: 'headwear',
    label: 'Headwear',
    shortLabel: 'Headwear',
    path: '/headwear',
    headline: 'Headwear',
    description:
      'Embroidered dad hat, bucket hat, corduroy cap, cuffed beanie, trucker caps, and two-tone snapback from Budderfly Collection. Made to order on Etsy.',
  },
  {
    id: 'home',
    label: 'Budderfly at Home',
    shortLabel: 'Home',
    path: '/home',
    headline: 'Budderfly at Home',
    description:
      'Leaf pillow, lumbar cushion, sherpa throw blanket, oakmoss candle, canvas wall art, tea towel, and organic apron for calm, lived-in rooms. Take a look.',
  },
  {
    id: 'accessories',
    label: 'Accessories',
    shortLabel: 'Accessories',
    path: '/accessories',
    headline: 'Accessories',
    description:
      'Printed and embroidered crew socks, leaf scarves, and a knitted pet sweater for small-to-medium dogs from Budderfly Collection. Great plant lover gifts.',
  },
  {
    id: 'sanctuary',
    label: 'Sanctuary',
    shortLabel: 'Sanctuary',
    path: '/sanctuary',
    headline: 'The Sanctuary Series',
    description:
      'Original gray-wash elephant, lion, panther, and chimp hoodies paired with one small green leaf. Made to order through Etsy. Take a look.',
  },
  {
    id: 'elephant-shop',
    label: 'Elephant Shop',
    shortLabel: 'Elephant',
    path: '/elephant-shop',
    headline: 'The Elephant Shop',
    description:
      'Home to the Surreal Smoke elephant hoodie — our gray-wash elephant artwork with one small green leaf by the trunk. Made to order on Etsy. Take a look.',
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
  alt: 'Budderfly Collection showroom wall with framed leaf prints, trailing green ivy, and cotton garments hanging on a brass rack',
};

export const BRAND_STORY = {
  headline: 'Budderfly Collection — Homegrown Couture',
  eyebrow: 'About the Brand',
  paragraphs: [
    'Budderfly Collection is a Black-owned fashion and home brand based in Los Angeles, California. Founded by Eric Thomas, we make clothes and home goods with one small green leaf on them. Nothing loud. Just good pieces you actually want to wear and keep around the house.',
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
      'Duck cloth is called duck cloth. Printed socks are called printed. Embroidered pieces are called embroidered.',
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
    subtitle: 'Gray-wash elephant artwork with one small green leaf by the trunk',
    image: {
      src: '/assets/optimized/elephant-shop-lg.webp',
      srcSm: '/assets/optimized/elephant-shop-sm.webp',
      alt: 'Gray-wash plush Budderfly Collection elephant mascot wearing tortoiseshell glasses, white shirt, plaid blazer, khaki chinos, and a green leaf scarf',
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
      alt: 'Gray-wash plush Budderfly Collection elephant mascot standing on a misty wooden pier in aviator glasses, tweed blazer, khaki trousers, and green leaf scarf',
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
        'Our Sanctuary hoodies feature gray-wash animal artwork alongside one small green leaf—inspired by real wildlife and made to wear year after year.',
      image: '/assets/optimized/sanctuary-habitat-lg.webp',
      imageSm: '/assets/optimized/sanctuary-habitat-sm.webp',
      productId: 'surreal-smoke-hoodie',
    },
    {
      id: 'scene-showroom',
      act: 'Chapter IV · Everyday Favorites',
      title: 'Simple Things Done Well',
      narration:
        'Tees, hoodies, polos, jackets, hats, and home goods—every piece carries the same plain idea: keep it clean and make it last.',
      image: '/assets/optimized/hero-lg.webp',
      imageSm: '/assets/optimized/hero-sm.webp',
      productId: 'embroidered-leaf-classic-dad-hat',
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
        'When a piece is organic cotton, we say so plainly. Our duck cloth work jacket is cotton duck cloth, not organic. Our printed socks and scarf are called printed, and our embroidered pieces are called embroidered.',
        'No gimmicks, no hidden fine print—just clear labels so you know what arrives at your door.',
      ],
    },
  ],
};

export const WILDLIFE_COLLECTION = {
  eyebrow: 'Original Artwork · Sanctuary Hoodies',
  headline: 'The Sanctuary Hoodie Series',
  subtitle:
    'Elephant, Lion, Panther, and Chimp hoodies featuring gray-wash wildlife artwork paired with one small green leaf.',
  sanctuaryEcoNote:
    'Inspired by real wildlife and made to order through Etsy so nothing sits unsold in a warehouse.',
  bannerImage: {
    src: '/assets/optimized/sanctuary-habitat-lg.webp',
    srcSm: '/assets/optimized/sanctuary-habitat-sm.webp',
    alt: 'Open savanna landscape at golden hour with acacia trees, green canopy, and a quiet river',
  },
  guardians: [
    {
      id: 'elephant',
      title: 'Surreal Smoke Hoodie',
      fabricLabel: 'Made to order · Black or Heather Grey',
      subtitle: 'Gray-wash elephant, one green leaf by the trunk. Quiet, strong, and ours.',
      productId: 'surreal-smoke-hoodie',
      alternateProductId: undefined,
      primaryToggleLabel: '',
      alternateToggleLabel: '',
      primaryImage: {
        src: '/src/assets/images/sanctuary_elephant_hoodie_1797944629081.jpg',
        srcSm: '/src/assets/images/sanctuary_elephant_hoodie_1797944629081.jpg',
        alt: 'Black female model on a coastal bluff wearing black Surreal Smoke Hoodie with unframed gray-wash elephant artwork and one green leaf',
        focalPosition: 'center 14%',
      },
      alternateImage: undefined,
    },
    {
      id: 'lion',
      title: 'Surreal Smoke Lion Hoodie',
      fabricLabel: 'Made to order · Black or Heather Grey',
      subtitle: 'Sanctuary artwork in gray wash with the green leaf. Made to order, worn plainly.',
      productId: 'surreal-smoke-lion-hoodie',
      alternateProductId: 'surreal-smoke-lion-hoodie',
      primaryToggleLabel: 'Black Hoodie',
      alternateToggleLabel: 'Heather Grey Hoodie',
      primaryImage: {
        src: 'https://images.printify.com/mockup/6b2b588c5a000d0c0803f3c4/62261/99231/surreal-smoke-lion-hoodie-botanical-lion-graphic-blk-sweatshirt-quiet-luxury-animal-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front',
        srcSm: 'https://images.printify.com/mockup/6b2b588c5a000d0c0803f3c4/62261/99231/surreal-smoke-lion-hoodie-botanical-lion-graphic-blk-sweatshirt-quiet-luxury-animal-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front',
        alt: 'Surreal Smoke Lion Hoodie in Black — exact Budderfly Collection design as sold on Etsy',
        focalPosition: 'center 20%',
      },
      alternateImage: {
        src: 'https://images.printify.com/mockup/6b2b588c5a000d0c0803f3c4/62275/99231/surreal-smoke-lion-hoodie-botanical-lion-graphic-blk-sweatshirt-quiet-luxury-animal-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front',
        srcSm: 'https://images.printify.com/mockup/6b2b588c5a000d0c0803f3c4/62275/99231/surreal-smoke-lion-hoodie-botanical-lion-graphic-blk-sweatshirt-quiet-luxury-animal-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front',
        alt: 'Surreal Smoke Lion Hoodie in Heather Grey — exact Budderfly Collection design as sold on Etsy',
        focalPosition: 'center 20%',
      },
    },
    {
      id: 'panther',
      title: 'Surreal Smoke Panther Hoodie',
      fabricLabel: 'Made to order · Black or Heather Grey',
      subtitle: 'Sanctuary artwork in gray wash with the green leaf. Made to order, worn plainly.',
      productId: 'surreal-smoke-panther-hoodie',
      alternateProductId: 'surreal-smoke-panther-hoodie',
      primaryToggleLabel: 'Heather Grey Hoodie',
      alternateToggleLabel: 'Black Hoodie',
      primaryImage: {
        src: 'https://images.printify.com/mockup/6b2b55e9f9de63237b0de61f/62275/99231/surreal-smoke-panther-hoodie-botanical-gry-cat-graphic-sweatshirt-quiet-luxury-animal-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front',
        srcSm: 'https://images.printify.com/mockup/6b2b55e9f9de63237b0de61f/62275/99231/surreal-smoke-panther-hoodie-botanical-gry-cat-graphic-sweatshirt-quiet-luxury-animal-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front',
        alt: 'Surreal Smoke Panther Hoodie in Heather Grey — exact Budderfly Collection design as sold on Etsy',
        focalPosition: 'center 20%',
      },
      alternateImage: {
        src: 'https://images.printify.com/mockup/6b2b55e9f9de63237b0de61f/62261/99231/surreal-smoke-panther-hoodie-botanical-gry-cat-graphic-sweatshirt-quiet-luxury-animal-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front',
        srcSm: 'https://images.printify.com/mockup/6b2b55e9f9de63237b0de61f/62261/99231/surreal-smoke-panther-hoodie-botanical-gry-cat-graphic-sweatshirt-quiet-luxury-animal-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front',
        alt: 'Surreal Smoke Panther Hoodie in Black — exact Budderfly Collection design as sold on Etsy',
        focalPosition: 'center 20%',
      },
    },
    {
      id: 'chimp',
      title: 'Surreal Smoke Chimp Hoodie',
      fabricLabel: 'Made to order · Black or Heather Grey',
      subtitle: 'Sanctuary artwork in gray wash with the green leaf. Made to order, worn plainly.',
      productId: 'surreal-smoke-chimp-hoodie',
      alternateProductId: undefined,
      primaryToggleLabel: '',
      alternateToggleLabel: '',
      primaryImage: {
        src: '/src/assets/images/sanctuary_chimp_hoodie_1797944630499.jpg',
        srcSm: '/src/assets/images/sanctuary_chimp_hoodie_1797944630499.jpg',
        alt: 'Black male model on a coastal terrace wearing black Surreal Smoke Chimp Hoodie with unframed gray-wash chimp artwork and one green leaf',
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
    id: 'car-hoodies',
    kicker: 'Warm Layers',
    title: 'Hoodies & Fleece',
    cta: 'Shop Hoodies & Fleece',
    category: 'hoodies-fleece' as const,
    season: 'fall-winter' as const,
    image: {
      src: '/assets/optimized/budderfly-cursive-hoodie-lg.webp',
      srcSm: '/assets/optimized/budderfly-cursive-hoodie-sm.webp',
      alt: 'Black male model leaning on a balcony railing wearing the charcoal Enjoy Budderfly script hoodie',
      focalPosition: 'center 16%',
    },
  },
  {
    id: 'car-jackets',
    kicker: 'Outerwear',
    title: 'Jackets & Layers',
    cta: 'Shop Jackets & Layers',
    category: 'jackets-layers' as const,
    season: 'fall-winter' as const,
    image: {
      src: '/src/assets/images/v2_duck_jacket_1797919290570.jpg',
      srcSm: '/src/assets/images/v2_duck_jacket_1797919290570.jpg',
      alt: 'Smiling Black man on a sunlit front porch wearing the duck brown Embroidered Leaf Duck Cloth Work Jacket with one small green leaf on the chest',
      focalPosition: 'center 16%',
    },
  },
  {
    id: 'car-polo',
    kicker: 'Classic Fit',
    title: 'Polo & Staples',
    cta: 'Shop Polo & Staples',
    category: 'polo-staples' as const,
    season: 'spring-summer' as const,
    image: {
      src: '/src/assets/images/editorial_polo_navy_1797943869677.jpg',
      srcSm: '/src/assets/images/editorial_polo_navy_1797943869677.jpg',
      alt: 'Black male model on a coastal bluff wearing deep navy Embroidered Leaf Polo with one small green leaf on the chest',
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
      alt: 'Black male model wearing dark grey Classic Cuffed Beanie with cream crewneck and sweatpants',
      focalPosition: 'center 16%',
    },
  },
];

export const FOUNDER_PROFILE = {
  name: 'Eric Thomas',
  role: 'Founder & CEO',
  quote:
    'I started Budderfly Collection because cannabis culture deserves better representation—clothes you feel good wearing around anybody, with one small leaf and nothing extra.',
  noteParagraphs: [
    'Budderfly Collection comes first, and my name comes second. I am Eric Thomas, based in Los Angeles, California. I wanted a brand that looked grown up and felt natural—something rooted in real life instead of loud jokes or clichés.',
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
    priceLabel: 'About $105',
    description: 'Easy housewarming gift for the friend who sets the table right and slows the room down.',
    items: [
      { productId: 'oakmoss-and-amber-candle', label: 'Oakmoss and Amber Candle ($40)' },
      { productId: 'tea-towel', label: 'Tea Towel ($25)' },
      { productId: 'lumbar-pillow', label: 'Lumbar Pillow ($40)' },
    ],
    image: '/src/assets/images/budderfly_home_clean_1797933888706.jpg',
    imageAlt: 'Sunlit living room featuring the frosted wooden-wick Oakmoss and Amber Candle, wheat sand leaf pillow, and striped cream blanket',
  },
  {
    id: 'estate-set',
    name: 'Estate Set',
    priceLabel: 'About $100',
    description: 'A calm couch refresh made for slow Sundays, cold mornings, and afternoon naps.',
    items: [
      { productId: 'sherpa-fleece-throw-blanket', label: 'Sherpa Fleece Throw Blanket 50x60 ($60)' },
      { productId: 'leaf-throw-pillow-wheat-sand', label: 'Leaf Throw Pillow 18x18 ($40)' },
    ],
    image: 'https://images.printify.com/mockup/6b2a08c69833383d980cae21/41656/439/sherpa-fleece-throw-blanket-50x60-ivory-botanical-leaf-blanket-forest-stripe-quiet-luxury-home-gift.jpg?camera_label=front',
    imageAlt: 'Sherpa Fleece Throw Blanket 50x60 in ivory with forest stripe and Budderfly Collection leaf, exact design as sold on Etsy',
  },
  {
    id: 'greenhouse-set',
    name: 'Greenhouse Set',
    priceLabel: 'About $105',
    description: 'For the person tending herbs on the windowsill, cooking dinner, and backing local growers.',
    items: [
      { productId: 'organic-cotton-apron', label: 'Organic Cotton Apron ($45)' },
      { productId: 'tea-towel', label: 'Tea Towel ($25)' },
      { productId: 'plant-manager-tee', label: 'Plant Manager Tee ($35)' },
    ],
    image: '/assets/optimized/home-organic-apron.jpg',
    imageAlt: 'Black man cooking in a sunlit kitchen wearing the cream Organic Cotton Apron with the green Budderfly leaf crest',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-shipping',
    question: 'How does shipping work?',
    answer:
      'Free U.S. shipping on all orders. Because each item is made to order, delivery windows appear clearly on Etsy before you pay.',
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
      'Most of our clothing is unisex with a classic, male-driven cut. For men’s-cut pieces like the Embroidered Leaf Polo and Embroidered Leaf Quarter-Zip Pullover, we call them a classic fit, worn by anybody. Between sizes? Size up for a relaxed fit. Check the Size Guide on any listing for measurements.',
  },
  {
    id: 'faq-materials',
    question: 'How do you label fabrics and printing?',
    answer:
      'We label every piece plainly. Only organic cotton pieces are marked organic. The duck cloth work jacket is cotton duck cloth, not organic. Printed crew socks and the monogram scarf are printed, while embroidered socks, scarves, hats, polos, and tees are stitched.',
  },
  {
    id: 'faq-etsy',
    question: 'Why do I check out on Etsy?',
    answer:
      'You browse everything right here, check colors and sizes, and click Buy on Etsy to go straight to that item’s Etsy listing in a new tab. Etsy handles payments, receipts, and order tracking.',
  },
  {
    id: 'faq-store',
    question: 'Do you have a physical store?',
    answer:
      'No, we are online-first. Budderfly Collection is based in Los Angeles, California and ships across the U.S.',
  },
  {
    id: 'faq-newsletter',
    question: 'What is The Collector’s Dispatch?',
    answer:
      'It is our short email note sent every two weeks with early access to new drops and brand updates. No spam and no discount codes.',
  },
];

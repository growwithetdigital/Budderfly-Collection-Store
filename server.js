// server.ts
import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

// server/conciergeCore.ts
import { GoogleGenAI } from "@google/genai";

// src/config/siteConfig.ts
var SITE_CONFIG = {
  brandName: "Budderfly Collection",
  tagline: "Homegrown Couture",
  founderName: "Eric Thomas",
  foundedYear: 2020,
  areaServed: "Los Angeles, California",
  siteUrl: "https://budderflycollection.com",
  supportEmail: "concierge@budderflycollection.com",
  socialHandle: "@budderflycollection_",
  // Live store URL and integration placeholders
  etsyStoreUrl: "https://budderflycollection.etsy.com/",
  kitFormUrl: "REPLACE_ME_KIT_FORM_URL",
  ga4Id: "REPLACE_ME_GA4_ID",
  freeShippingThresholdUsd: 0,
  // Verbatim brand copy
  announcementText: "Free U.S. shipping on all orders \xB7 Checkout securely on Etsy",
  houseLine: "Rooted in nature. Inspired by sustainability. Committed to a better relationship with our planet.",
  trustBlock: "Checkout is secure on Etsy. Everything is made to order. We tell you exactly what each piece is made of.",
  betweenSizesNote: "Between sizes? Size up for a relaxed fit.",
  shippingSummary: "Free U.S. shipping on all orders. International shipping is calculated at checkout.",
  footerTagline: "Los Angeles, California \xB7 Checkout securely on Etsy",
  giftGuideShippingLine: "Free U.S. shipping on all orders.",
  socialLinks: [
    { name: "Instagram", url: "https://www.instagram.com/budderflycollection_" },
    { name: "TikTok", url: "https://www.tiktok.com/@budderflycollection_" },
    { name: "YouTube", url: "https://www.youtube.com/@budderflycollection_" },
    { name: "X", url: "https://x.com/budderflycollection_" },
    { name: "Pinterest", url: "https://www.pinterest.com/budderflycollection_/" },
    { name: "Facebook", url: "https://www.facebook.com/budderflycollection_" }
  ]
};

// src/config/storeConfig.ts
var STORE_CONFIG = {
  brand: {
    name: SITE_CONFIG.brandName,
    tagline: SITE_CONFIG.tagline,
    foundedYear: SITE_CONFIG.foundedYear,
    founder: SITE_CONFIG.founderName,
    areaServed: SITE_CONFIG.areaServed,
    siteUrl: SITE_CONFIG.siteUrl,
    socialHandle: SITE_CONFIG.socialHandle,
    supportEmail: SITE_CONFIG.supportEmail,
    newsletterEndpoint: SITE_CONFIG.kitFormUrl
  },
  etsy: {
    shopUrl: SITE_CONFIG.etsyStoreUrl,
    freeShippingThresholdUsd: SITE_CONFIG.freeShippingThresholdUsd,
    freeShippingSummary: SITE_CONFIG.announcementText,
    checkoutFlow: "Look through sizes, colors, and fabric details right here. When you are ready, click Buy on Etsy on any piece to go straight to its Etsy listing and finish checkout safely in a new tab.",
    processingTime: "Everything is made to order. Each Etsy listing shows its own production and shipping window before you pay.",
    returnsPolicy: "Because items are made to order, returns and exchanges follow the shop policy shown on Etsy. Message us on Etsy or email concierge@budderflycollection.com if something arrives damaged or wrong.",
    internationalShipping: "Free U.S. shipping on all orders. For international orders, shipping is calculated at checkout on Etsy."
  },
  philosophy: {
    core: "Budderfly Collection \u2014 Homegrown Couture. A Black-owned fashion and home brand from Los Angeles, California. Cannabis culture deserves better representation. Changing perceptions without announcing that we are changing perceptions.",
    houseLine: SITE_CONFIG.houseLine,
    consciousLeaf: "One small green leaf on well-made clothes and home goods. Nothing loud. Made for people who take care of what they grow.",
    organicCotton: [
      "Breathable: natural cotton fibers let air move through cleanly all day.",
      "Comfortable: soft organic cotton feels good right out of the wash.",
      "Durable: well-knit cotton holds its collar and shape across years of wear.",
      "Lower-impact farming: grown without synthetic pesticides."
    ]
  },
  concierge: {
    contactEmail: "budderflywear@gmail.com",
    title: "Budderfly Guide",
    subtitle: "Instant Help \xB7 Style & Gift Quizzes",
    welcomeMessage: "Hey, welcome to Budderfly Collection. Pick a quick 2\u20133 question quiz or direct answer below \u2014 no waiting. Still have a question? You can message us straight at budderflywear@gmail.com.",
    starterChips: [
      "Find my piece (style, color, size)",
      "Gift ideas quiz",
      "Sizing & fit help",
      "Shipping, returns & exchanges"
    ]
  }
};

// src/data/catalogMeta.ts
var BRAND_STORY = {
  headline: "Budderfly Collection \u2014 Homegrown Couture",
  eyebrow: "About the Brand",
  paragraphs: [
    "Budderfly Collection is a Black-owned fashion and home brand based in Los Angeles, California. Founded by Eric Thomas, we make clothes and home goods with one small green leaf on them. Nothing loud. Just good pieces you actually want to wear and keep around the house.",
    "Cannabis culture deserves better representation. We are about changing perceptions without announcing that we are changing perceptions. We are not promoting consumption. We are celebrating a lifestyle, a mindset, and a connection to the natural world.",
    "We are starting small and building this the right way. If you are one of our first ten genuine customers, thank you for riding with us from the start. We tell you plainly what every piece is made of, and every order goes through Etsy for safe checkout.",
    SITE_CONFIG.houseLine
  ]
};
var ELEPHANT_MASCOT_WORLD = {
  shopPanel: {
    eyebrow: "Budderfly Collection",
    title: "The Elephant Shop",
    subtitle: "Gray-wash elephant artwork with one small green leaf by the trunk",
    image: {
      src: "/assets/optimized/elephant-shop-lg.webp",
      srcSm: "/assets/optimized/elephant-shop-sm.webp",
      alt: "Gray-wash plush Budderfly Collection elephant mascot wearing tortoiseshell glasses, white shirt, plaid blazer, khaki chinos, and a green leaf scarf",
      focalPosition: "center 25%"
    }
  },
  chroniclesPanel: {
    eyebrow: "Story & Lore",
    title: "Elephant Chronicles",
    subtitle: "He travels light, keeps quiet, and never has needed a name",
    image: {
      src: "/assets/optimized/elephant-chronicles-lg.webp",
      srcSm: "/assets/optimized/elephant-chronicles-sm.webp",
      alt: "Gray-wash plush Budderfly Collection elephant mascot standing on a misty wooden pier in aviator glasses, tweed blazer, khaki trousers, and green leaf scarf",
      focalPosition: "center 22%"
    }
  },
  originLegend: {
    eyebrow: "Story & Lore \xB7 No Name Needed",
    title: "The Quietest Character in the Room",
    epitaph: "No business card, no big introduction\u2014just a steady presence who prefers good clothes over loud talk.",
    aphorisms: [
      "People keep asking how the patio ferns stay so green whenever he stops by.",
      "He takes his time picking fabrics and always checks the collar stitching twice.",
      "Even on breezy mornings by the coast, he keeps the green leaf scarf neatly folded.",
      "He never rushes a good conversation\u2014or a game of chess."
    ]
  },
  filmScenes: [
    {
      id: "scene-library",
      act: "Chapter I \xB7 The Quiet Chair",
      title: "Origin Without a Name",
      narration: "He showed up one cool autumn morning in tortoiseshell glasses, khakis, a pressed white shirt, a plaid jacket, and a green Budderfly scarf. Nobody caught his name, and nobody has asked for one since.",
      image: "/assets/optimized/elephant-shop-lg.webp",
      imageSm: "/assets/optimized/elephant-shop-sm.webp",
      productId: "plant-manager-tee"
    },
    {
      id: "scene-pier",
      act: "Chapter II \xB7 The Long Way Home",
      title: "Calm Along the Coast",
      narration: "Whether walking past the wooden pier at sunrise or dropping by a friend\u2019s backyard dinner, he wears clothes that feel easy and last a long time.",
      image: "/assets/optimized/elephant-chronicles-lg.webp",
      imageSm: "/assets/optimized/elephant-chronicles-sm.webp",
      productId: "embroidered-leaf-polo"
    },
    {
      id: "scene-sanctuary",
      act: "Chapter III \xB7 Out in the Open",
      title: "Inspired by Nature",
      narration: "Our Sanctuary hoodies feature gray-wash animal artwork alongside one small green leaf\u2014inspired by real wildlife and made to wear year after year.",
      image: "/assets/optimized/sanctuary-habitat-lg.webp",
      imageSm: "/assets/optimized/sanctuary-habitat-sm.webp",
      productId: "surreal-smoke-hoodie"
    },
    {
      id: "scene-showroom",
      act: "Chapter IV \xB7 Everyday Favorites",
      title: "Simple Things Done Well",
      narration: "Tees, hoodies, polos, jackets, hats, and home goods\u2014every piece carries the same plain idea: keep it clean and make it last.",
      image: "/assets/optimized/hero-lg.webp",
      imageSm: "/assets/optimized/hero-sm.webp",
      productId: "embroidered-leaf-classic-dad-hat"
    }
  ],
  journalPosts: [
    {
      id: "blog-our-story",
      category: "01 \xB7 Elephant Chronicles",
      title: "Why Our Elephant Doesn\u2019t Have a Name",
      readTime: "Brand Story",
      body: [
        "Some characters do not need a long backstory. Our gray-wash elephant first showed up in our sketches wearing a good blazer and a green leaf scarf, keeping things relaxed.",
        "That is the whole vibe of Budderfly Collection: good fabrics, calm confidence, and zero need to shout."
      ]
    },
    {
      id: "blog-nature-inspired",
      category: "02 \xB7 House Philosophy",
      title: "Rooted in Nature, Plain and Simple",
      readTime: "Our Approach",
      body: [
        "Cannabis culture deserves better representation. Changing perceptions without announcing that we are changing perceptions starts with clothes you feel proud to wear anywhere\u2014around family, at work, or out on the weekend.",
        SITE_CONFIG.houseLine
      ]
    },
    {
      id: "blog-materials",
      category: "03 \xB7 Fabric Notes",
      title: "How We Label What You Are Buying",
      readTime: "Materials Guide",
      body: [
        "When a piece is organic cotton, we say so plainly. Our duck cloth work jacket is cotton duck cloth, not organic. Our printed socks and scarf are called printed, and our embroidered pieces are called embroidered.",
        "No gimmicks, no hidden fine print\u2014just clear labels so you know what arrives at your door."
      ]
    }
  ]
};

// src/data/etsyLinks.ts
var ETSY_SHOP_URL = SITE_CONFIG.etsyStoreUrl;
var ETSY_PRODUCT_URLS = {
  // Tees (16)
  "botanical-evening-tee": "https://www.etsy.com/listing/4646158359/botanical-evening-tee-minimalist",
  "botanical-morning-tee": "https://www.etsy.com/listing/4646158281/botanical-morning-tee-minimalist",
  "cultivate-botanical-tee": "https://www.etsy.com/listing/4646158563/cultivate-botanical-tee-minimalist",
  "embroidered-leaf-tee": "https://www.etsy.com/listing/4646148504/embroidered-leaf-tee-minimalist",
  "enjoy-budderfly-script-tee": "https://www.etsy.com/listing/4646150444/enjoy-budderfly-script-tee-vintage",
  "golden-hour-botanical-tee": "https://www.etsy.com/listing/4646149952/golden-hour-botanical-tee-roman-numeral",
  "grow-botanical-tee": "https://www.etsy.com/listing/4646158491/grow-botanical-tee-minimalist-typography",
  "hi-botanical-tee": "https://www.etsy.com/listing/4646149728/hi-botanical-tee-minimalist-typography",
  "love-botanical-tee": "https://www.etsy.com/listing/4646149410/love-botanical-tee-leaf-letter-graphic",
  "organic-cotton-t-shirt": "https://www.etsy.com/listing/4646150766/organic-cotton-t-shirt-mineral-dye",
  "plant-based-tee": "https://www.etsy.com/listing/4646158111/plant-based-tee-botanical-leaf-graphic",
  "plant-manager-tee": "https://www.etsy.com/listing/4646157947/plant-manager-tee-botanical-typography",
  "plant-wellness-tee": "https://www.etsy.com/listing/4646158173/plant-wellness-tee-minimalist-botanical",
  "recycle-botanical-tee": "https://www.etsy.com/listing/4646149534/recycle-botanical-tee-eco-leaf-graphic",
  "retro-wave-botanical-tee": "https://www.etsy.com/listing/4646150400/retro-wave-botanical-tee-garment-dyed",
  "support-your-local-farmers-tee": "https://www.etsy.com/listing/4646159035/support-your-local-farmers-tee-botanical",
  // Hoodies & Fleece (6)
  "enjoy-budderfly-hoodie": "https://www.etsy.com/listing/4646158853/enjoy-budderfly-hoodie-vintage-script",
  "golden-hour-pullover": "https://www.etsy.com/listing/4646148678/golden-hour-pullover-heavyweight-fleece",
  "heavyweight-jogger-pants": "https://www.etsy.com/listing/4646157439",
  "love-botanical-hoodie": "https://www.etsy.com/listing/4646149318/love-botanical-hoodie-leaf-letter",
  "organic-cotton-hoodie": "https://www.etsy.com/listing/4646159633/organic-cotton-cannabis-hoodie-mineral",
  "organic-zip-hoodie": "https://www.etsy.com/listing/4646148024",
  // Polo & Staples (1)
  "embroidered-leaf-polo": "https://www.etsy.com/listing/4646151280/embroidered-leaf-polo-botanical-crest",
  "embroidered-leaf-button-down-shirt": "https://www.etsy.com/listing/4646588155/embroidered-leaf-button-down-shirt-mens",
  // Jackets & Layers (3)
  "embroidered-leaf-duck-cloth-work-jacket": "https://www.etsy.com/listing/4646156339/embroidered-leaf-duck-cloth-work-jacket",
  "embroidered-leaf-quarter-zip-pullover": "https://www.etsy.com/listing/4646157075/embroidered-leaf-quarter-zip-pullover",
  "embroidered-leaf-quilted-jacket": "https://www.etsy.com/listing/4646632999/embroidered-leaf-quilted-jacket-mens",
  // Headwear (7)
  "classic-cuffed-beanie": "https://www.etsy.com/listing/4646151364/classic-cuffed-beanie-embroidered",
  "embroidered-leaf-bucket-hat": "https://www.etsy.com/listing/4646157925",
  "embroidered-leaf-classic-dad-hat": "https://www.etsy.com/listing/4646150838/embroidered-leaf-classic-dad-hat",
  "embroidered-leaf-corduroy-hat": "https://www.etsy.com/listing/4646149172",
  "plant-based-trucker-cap": "https://www.etsy.com/listing/4646159489/plant-based-trucker-cap-organic-cannabis",
  "plant-manager-trucker-cap": "https://www.etsy.com/listing/4646150588/plant-manager-trucker-cap-organic",
  "two-tone-baseball-cap": "https://www.etsy.com/listing/4646159981/two-tone-baseball-cap-vintage-snapback",
  // Sanctuary / Elephant Shop (5)
  "surreal-smoke-chimp-hoodie": "https://www.etsy.com/listing/4646803309/surreal-smoke-chimp-hoodie-botanical-ape",
  "surreal-smoke-hoodie": "https://www.etsy.com/listing/4646795322/surreal-smoke-hoodie-botanical-elephant",
  "surreal-smoke-lion-hoodie": "https://www.etsy.com/listing/4646795372/surreal-smoke-lion-hoodie-botanical-lion",
  "surreal-smoke-panther-hoodie": "https://www.etsy.com/listing/4646795442/surreal-smoke-panther-hoodie-botanical",
  // Home (12)
  "canvas-wall-art-18x24": "https://www.etsy.com/listing/4646148128/canvas-wall-art-18x24-botanical-leaf",
  "the-painter-canvas-wall-art-24x24": "https://www.etsy.com/listing/4646510677/the-painter-canvas-wall-art-24x24-starry",
  "starry-night-canvas-wall-art-24x24": "https://www.etsy.com/listing/4646500288/starry-night-botanical-canvas-wall-art",
  "leaf-throw-pillow-wheat-sand": "https://www.etsy.com/listing/4646147548",
  "lumbar-pillow": "https://www.etsy.com/listing/4646148408/lumbar-pillow-wheat-sand-single-leaf",
  "oakmoss-and-amber-candle": "https://www.etsy.com/listing/4646156447/oakmoss-and-amber-candle-frosted-glass",
  "sherpa-fleece-throw-blanket": "https://www.etsy.com/listing/4646156779/sherpa-fleece-throw-blanket-50x60-ivory",
  "tea-towel": "https://www.etsy.com/listing/4646148218/tea-towel-support-your-local-farmers",
  "organic-cotton-apron": "https://www.etsy.com/listing/4646148876",
  "bath-sheet-towel": "https://www.etsy.com/listing/4646588443/bath-sheet-towel-oversized-cotton-terry",
  "hand-towel": "https://www.etsy.com/listing/4646588307/hand-towel-cotton-terry-fingertip-towel",
  "face-towel-washcloth": "https://www.etsy.com/listing/4646579602/face-towel-washcloth-13x13-single",
  "beach-towel": "https://www.etsy.com/listing/4646579760/beach-towel-single-botanical-leaf-corner",
  "embroidered-leaf-beach-throw": "https://www.etsy.com/listing/4646579900/embroidered-leaf-beach-throw-striped",
  // Accessories (16)
  "embroidered-leaf-scarf": "https://www.etsy.com/listing/4646148800/embroidered-leaf-scarf-heritage-prep",
  "embroidered-leaf-socks": "https://www.etsy.com/listing/4646156599",
  "knitted-leaf-pet-sweater": "https://www.etsy.com/listing/4646157169",
  "leaf-logo-crew-socks": "https://www.etsy.com/listing/4646148912/leaf-logo-crew-socks-cream-botanical",
  "leaf-monogram-crew-socks": "https://www.etsy.com/listing/4646157475/leaf-monogram-crew-socks-forest-all-over",
  "leaf-monogram-scarf": "https://www.etsy.com/listing/4646157557/leaf-monogram-scarf-mustard-gold",
  "leaf-monogram-scarf-forest-green": "https://www.etsy.com/listing/4646547128/leaf-monogram-scarf-forest-green",
  "estate-tote-bag": "https://www.etsy.com/listing/4646160492/estate-tote-bag-botanical-leaf-crest",
  "leaf-monogram-tie-cream": "https://www.etsy.com/listing/4646632837/leaf-monogram-tie-mens-necktie-green",
  "leaf-monogram-tie-gold-on-forest": "https://www.etsy.com/listing/4646632767/leaf-monogram-tie-mens-necktie-gold-leaf",
  "leaf-monogram-tie-khaki-tan": "https://www.etsy.com/listing/4646632695/leaf-monogram-tie-khaki-tan-mens-necktie",
  "leaf-monogram-tie-olive": "https://www.etsy.com/listing/4646631043/leaf-monogram-tie-olive-mens-necktie",
  "leaf-monogram-tie-espresso": "https://www.etsy.com/listing/4646621998/leaf-monogram-tie-espresso-brown-mens",
  "leaf-monogram-tie-navy": "https://www.etsy.com/listing/4646621930/leaf-monogram-tie-navy-mens-necktie",
  "leaf-monogram-tie-black": "https://www.etsy.com/listing/4646630807/leaf-monogram-tie-black-mens-necktie",
  "leaf-monogram-tie-antique-gold": "https://www.etsy.com/listing/4646630713/leaf-monogram-tie-antique-gold-mens",
  "leaf-monogram-tie-forest": "https://www.etsy.com/listing/4646621696/leaf-monogram-tie-forest-green-mens"
};

// src/data/catalog.ts
var opt = (name, alt, focalPosition = "center 16%") => ({
  src: `/assets/optimized/${name}-lg.webp`,
  srcSm: `/assets/optimized/${name}-sm.webp`,
  alt,
  focalPosition
});
var jpg = (file, alt, focalPosition = "center 16%") => ({
  src: `/assets/optimized/${file}`,
  srcSm: `/assets/optimized/${file}`,
  alt,
  focalPosition
});
var v2 = (file, alt, focalPosition = "center 20%") => ({
  src: `/src/assets/images/${file}`,
  srcSm: `/src/assets/images/${file}`,
  alt,
  focalPosition
});
var ext = (url, alt, focalPosition = "center") => ({
  src: url,
  srcSm: url,
  alt,
  focalPosition
});
var CATEGORY_LABEL_MAP = {
  tees: "Tees",
  "hoodies-fleece": "Hoodies & Fleece",
  "polo-staples": "Polo & Staples",
  "jackets-layers": "Jackets & Layers",
  headwear: "Headwear",
  home: "Budderfly at Home",
  accessories: "Accessories",
  sanctuary: "Sanctuary Series"
};
var UNISEX_FIT = "Unisex, classic male-driven cut";
var MENS_CLASSIC_FIT = "Classic fit, worn by anybody";
var MADE_TO_ORDER = "Made to order through Etsy. Check listing for current shipping window.";
var HEX = {
  "Athletic Heather": "#B6B9BC",
  Natural: "#ECE5D5",
  Pink: "#EBC8CF",
  White: "#FFFFFF",
  Ash: "#DDDFE1",
  "Heather Ice Blue": "#BDD0DC",
  Mustard: "#C99B3B",
  "Heather Prism Ice Blue": "#C8DBE3",
  Asphalt: "#4A4D4F",
  "Baby Blue": "#A7C8E2",
  Black: "#141414",
  Forest: "#1F3A2B",
  "Forest Green": "#1F3A2B",
  Navy: "#1D2B44",
  "True Navy": "#1D2B44",
  "True Navy Heather": "#36445C",
  Olive: "#555E42",
  Red: "#9E2A2B",
  "True Red": "#A1262A",
  "Military Green": "#4F5841",
  Tan: "#CBB89D",
  "Driftwood Grey": "#8C8880",
  "Golden Wheat": "#D2B47A",
  "Lichen Green": "#7E8F78",
  "Saltwater Blue": "#7E9EAE",
  "Blue Spruce": "#3F5C58",
  Seafoam: "#98B8AE",
  Grey: "#8B8F92",
  Gray: "#8B8F92",
  Orchid: "#B799B2",
  "Army Green": "#4B553E",
  Butter: "#EFE2AE",
  Pepper: "#4E4C4A",
  "Light Green": "#A5BA9B",
  Watermelon: "#D46E75",
  "Heather Grey": "#B2B5B8",
  "Pale Pink": "#EFD2D7",
  "Steel Grey": "#6D7278",
  Stone: "#D9D2C5",
  "White/Light Stone": "#F4F0E6",
  "Black/Light Stone": "#1B1B1B",
  "Navy/Light Stone": "#1D2B44",
  "Steel Grey/Light Stone": "#6D7278",
  "Light Blue/Light Stone": "#A8C4DC",
  "Burgundy/Light Stone": "#6E2434",
  "Purple/Light Stone": "#59486B",
  "Cool Grey": "#9EA2A5",
  Charcoal: "#2F2F2E",
  "Charcoal Grey": "#4A4C4E",
  "Charcoal Grey Heather": "#5E6164",
  "Duck Brown": "#7C5A3C",
  "Baby Pink": "#F0CED5",
  "Dark Grey": "#4B4E50",
  Royal: "#23448A",
  Spruce: "#2D4D42",
  Khaki: "#C7B69B",
  "Light Blue": "#A8C4DC",
  "Green Camo": "#4E5D45",
  Cranberry: "#7A2634",
  Green: "#265336",
  Blue: "#2E5B88",
  "Dark Green": "#1D3E2B",
  "Dark Navy": "#19263B",
  Midnight: "#1E2738",
  Walnut: "#5E4635",
  "Light Grey": "#C2C5C7",
  Army: "#4F5740",
  "Wheat Sand": "#D9CAB2",
  "Oakmoss and Amber": "#EAE6DC",
  "Oakmoss & Amber": "#EAE6DC",
  Ivory: "#F3EFE4",
  "Mustard Gold": "#C29638",
  "Deep Black": "#000000",
  "Townsend Green": "#454831",
  Cream: "#F7F2E7",
  "Khaki Tan": "#C7AD7F",
  "Espresso Brown": "#3A2A1E",
  "Antique Gold": "#B99049"
};
var c = (...names) => names.map((name) => ({ name, hex: HEX[name] ?? "#D8CEBA" }));
var STANDARD_TEE_COLORS = c(
  "Athletic Heather",
  "Natural",
  "Pink",
  "White",
  "Ash",
  "Heather Ice Blue",
  "Mustard",
  "Heather Prism Ice Blue"
);
var TEE_SIZES_S_3XL = ["S", "M", "L", "XL", "2XL", "3XL"];
var SIZES_XS_3XL = ["XS", "S", "M", "L", "XL", "2XL", "3XL"];
var SIZES_XS_4XL = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"];
var SIZES_XS_5XL = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"];
var SIZES_XS_6XL = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL", "6XL"];
function p(input) {
  const etsyUrl = ETSY_PRODUCT_URLS[input.slug] ?? "";
  return {
    ...input,
    id: input.slug,
    categoryLabel: CATEGORY_LABEL_MAP[input.category],
    originNote: input.originNote ?? MADE_TO_ORDER,
    fitLabel: input.fitLabel ?? UNISEX_FIT,
    fitNote: input.fitNote ?? "Unisex, classic male-driven cut. Between sizes? Size up for a relaxed fit.",
    sizes: input.sizes ?? TEE_SIZES_S_3XL,
    complementaryIds: input.complementaryIds ?? [],
    stylingNote: input.stylingNote ?? "Easy to wear solo or layered with everyday staples.",
    etsyUrl,
    etsyShareSaveUrl: ""
  };
}
var PRODUCTS = [
  // =========================================================
  // 1. TEES (16 live Etsy listings)
  // =========================================================
  p({
    slug: "plant-manager-tee",
    sku: "BC-TE-001",
    name: "Plant Manager Tee",
    subtitle: "Classic Tee \xB7 Core Piece",
    category: "tees",
    season: "spring-summer",
    seasonLabel: "Everyday Tee",
    toneFamily: "sand-camel",
    price: 35,
    tag: "Core Piece",
    isInauguralCore: true,
    giftGroups: ["the-plant-manager", "for-anybody"],
    description: "For the ones who keep everything alive. Clean type, small leaf, no shouting.",
    seoDescription: "Plant Manager Tee by Budderfly Collection. Clean botanical clothing with our small green leaf, made to order on Etsy in sizes S to 3XL. Take a look.",
    fabricSpec: "See Etsy listing for exact fabric blend by color",
    materialNote: "Made to order. Offered in Athletic Heather, Natural, Pink, White, Ash, Heather Ice Blue, Mustard, and Heather Prism Ice Blue.",
    colors: STANDARD_TEE_COLORS,
    sizes: TEE_SIZES_S_3XL,
    images: [
      opt("16_681fca70", "Black male model wearing olive houndstooth blazer over cream Plant Manager Tee with small green leaf"),
      ext("https://images.printify.com/mockup/6b2963472dc4bf650a094dd4/66485/102044/plant-manager-tee-botanical-typography-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Manager Tee in Mustard \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "Athletic Heather": ext("https://images.printify.com/mockup/6b2963472dc4bf650a094dd4/18078/102044/plant-manager-tee-botanical-typography-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Manager Tee in Athletic Heather \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Natural": ext("https://images.printify.com/mockup/6b2963472dc4bf650a094dd4/18391/102044/plant-manager-tee-botanical-typography-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Manager Tee in Natural \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Pink": ext("https://images.printify.com/mockup/6b2963472dc4bf650a094dd4/18438/102044/plant-manager-tee-botanical-typography-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Manager Tee in Pink \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6b2963472dc4bf650a094dd4/18542/102044/plant-manager-tee-botanical-typography-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Manager Tee in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Ash": ext("https://images.printify.com/mockup/6b2963472dc4bf650a094dd4/38608/102044/plant-manager-tee-botanical-typography-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Manager Tee in Ash \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Ice Blue": ext("https://images.printify.com/mockup/6b2963472dc4bf650a094dd4/38770/102044/plant-manager-tee-botanical-typography-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Manager Tee in Heather Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Mustard": ext("https://images.printify.com/mockup/6b2963472dc4bf650a094dd4/66485/102044/plant-manager-tee-botanical-typography-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Manager Tee in Mustard \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Prism Ice Blue": ext("https://images.printify.com/mockup/6b2963472dc4bf650a094dd4/80523/102044/plant-manager-tee-botanical-typography-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Manager Tee in Heather Prism Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["embroidered-leaf-classic-dad-hat", "plant-manager-trucker-cap", "organic-cotton-apron"],
    stylingNote: "Wear under an open jacket or straight with chinos and sneakers."
  }),
  p({
    slug: "support-your-local-farmers-tee",
    sku: "BC-TE-002",
    name: "Support Your Local Farmers Tee",
    subtitle: "Graphic Tee \xB7 Core Piece",
    category: "tees",
    season: "spring-summer",
    seasonLabel: "Everyday Tee",
    toneFamily: "sand-camel",
    price: 35,
    tag: "Core Piece",
    isInauguralCore: true,
    giftGroups: ["the-plant-manager", "housewarming", "for-anybody"],
    description: "A white tee for the people who feed us. Black and green print, plain and proud.",
    seoDescription: "Support Your Local Farmers Tee by Budderfly Collection. White tee with black and green print, made to order on Etsy in sizes S to 3XL. Take a look.",
    fabricSpec: "See Etsy listing for exact fabric blend by color",
    materialNote: "Shown in white with black and green print (gray or tan acceptable; never olive on product photos).",
    colors: STANDARD_TEE_COLORS,
    sizes: TEE_SIZES_S_3XL,
    images: [
      opt("27_a09eb454", "Black model wearing white Support Your Local Farmers Tee with black and green print", "center 20%"),
      ext("https://images.printify.com/mockup/6b296318402d2f001204ccd0/18542/102044/support-your-local-farmers-tee-botanical-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Support Your Local Farmers Tee in White \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "Athletic Heather": ext("https://images.printify.com/mockup/6b296318402d2f001204ccd0/18078/102044/support-your-local-farmers-tee-botanical-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Support Your Local Farmers Tee in Athletic Heather \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Natural": ext("https://images.printify.com/mockup/6b296318402d2f001204ccd0/18391/102044/support-your-local-farmers-tee-botanical-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Support Your Local Farmers Tee in Natural \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Pink": ext("https://images.printify.com/mockup/6b296318402d2f001204ccd0/18438/102044/support-your-local-farmers-tee-botanical-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Support Your Local Farmers Tee in Pink \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6b296318402d2f001204ccd0/18542/102044/support-your-local-farmers-tee-botanical-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Support Your Local Farmers Tee in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Ash": ext("https://images.printify.com/mockup/6b296318402d2f001204ccd0/38608/102044/support-your-local-farmers-tee-botanical-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Support Your Local Farmers Tee in Ash \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Ice Blue": ext("https://images.printify.com/mockup/6b296318402d2f001204ccd0/38770/102044/support-your-local-farmers-tee-botanical-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Support Your Local Farmers Tee in Heather Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Mustard": ext("https://images.printify.com/mockup/6b296318402d2f001204ccd0/66485/102044/support-your-local-farmers-tee-botanical-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Support Your Local Farmers Tee in Mustard \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Prism Ice Blue": ext("https://images.printify.com/mockup/6b296318402d2f001204ccd0/80523/102044/support-your-local-farmers-tee-botanical-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Support Your Local Farmers Tee in Heather Prism Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["tea-towel", "organic-cotton-apron", "embroidered-leaf-classic-dad-hat"],
    stylingNote: "Pairs naturally with denim, aprons, and farmers market mornings."
  }),
  p({
    slug: "plant-based-tee",
    sku: "BC-TE-003",
    name: "Plant Based Tee",
    subtitle: "Graphic Tee \xB7 Core Piece",
    category: "tees",
    season: "spring-summer",
    seasonLabel: "Everyday Tee",
    toneFamily: "sand-camel",
    price: 35,
    tag: "Core Piece",
    isInauguralCore: true,
    giftGroups: ["the-plant-manager", "for-anybody"],
    description: "Clean type and the small green leaf. Simple on purpose, made to order.",
    seoDescription: "Plant Based Tee by Budderfly Collection. Simple botanical clothing with clean type and one small green leaf, made to order on Etsy. Take a look.",
    fabricSpec: "See Etsy listing for exact fabric blend by color",
    materialNote: "Made to order. Offered in eight colorways, sizes S through 3XL.",
    colors: STANDARD_TEE_COLORS,
    sizes: TEE_SIZES_S_3XL,
    images: [jpg("plant-based-tee.jpg", "Plant Based Tee \u2014 professional campaign mockup"), ext("https://images.printify.com/mockup/6b2963423c7dec4ff70afe48/18078/102044/plant-based-tee-botanical-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Based Tee in Athletic Heather \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Athletic Heather": ext("https://images.printify.com/mockup/6b2963423c7dec4ff70afe48/18078/102044/plant-based-tee-botanical-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Based Tee in Athletic Heather \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Natural": ext("https://images.printify.com/mockup/6b2963423c7dec4ff70afe48/18391/102044/plant-based-tee-botanical-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Based Tee in Natural \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Pink": ext("https://images.printify.com/mockup/6b2963423c7dec4ff70afe48/18438/102044/plant-based-tee-botanical-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Based Tee in Pink \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6b2963423c7dec4ff70afe48/18542/102044/plant-based-tee-botanical-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Based Tee in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Ash": ext("https://images.printify.com/mockup/6b2963423c7dec4ff70afe48/38608/102044/plant-based-tee-botanical-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Based Tee in Ash \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Ice Blue": ext("https://images.printify.com/mockup/6b2963423c7dec4ff70afe48/38770/102044/plant-based-tee-botanical-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Based Tee in Heather Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Mustard": ext("https://images.printify.com/mockup/6b2963423c7dec4ff70afe48/66485/102044/plant-based-tee-botanical-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Based Tee in Mustard \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Prism Ice Blue": ext("https://images.printify.com/mockup/6b2963423c7dec4ff70afe48/80523/102044/plant-based-tee-botanical-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Based Tee in Heather Prism Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["plant-based-trucker-cap", "embroidered-leaf-classic-dad-hat", "heavyweight-jogger-pants"],
    stylingNote: "Easy uniform with jeans, shorts, or under a quarter-zip."
  }),
  p({
    slug: "love-botanical-tee",
    sku: "BC-TE-004",
    name: "LOVE Botanical Tee",
    subtitle: "Graphic Tee \xB7 Core Piece",
    category: "tees",
    season: "year-round",
    seasonLabel: "Everyday Tee",
    toneFamily: "forest-sage",
    price: 35,
    tag: "Core Piece",
    isInauguralCore: true,
    giftGroups: ["the-collector", "for-anybody"],
    description: "Clean type and the small green leaf. Simple on purpose, made to order.",
    seoDescription: "LOVE Botanical Tee by Budderfly Collection. Clean LOVE lettering paired with our small green leaf, made to order on Etsy in sizes S to 3XL. Take a look.",
    fabricSpec: "See Etsy listing for exact fabric blend by color",
    materialNote: "Made to order. Check Etsy listing for full color and care details.",
    colors: STANDARD_TEE_COLORS,
    sizes: TEE_SIZES_S_3XL,
    images: [
      v2("editorial_love_tee_1797943873735.jpg", "Smiling Black woman on a coastal bluff wearing natural ivory LOVE Botanical Tee with green leaf mark", "center 16%"),
      ext("https://images.printify.com/mockup/6b29634a42392e2ef50c3787/66485/102044/love-botanical-tee-leaf-letter-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "LOVE Botanical Tee in Mustard \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "Athletic Heather": ext("https://images.printify.com/mockup/6b29634a42392e2ef50c3787/18078/102044/love-botanical-tee-leaf-letter-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "LOVE Botanical Tee in Athletic Heather \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Natural": ext("https://images.printify.com/mockup/6b29634a42392e2ef50c3787/18391/102044/love-botanical-tee-leaf-letter-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "LOVE Botanical Tee in Natural \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Pink": ext("https://images.printify.com/mockup/6b29634a42392e2ef50c3787/18438/102044/love-botanical-tee-leaf-letter-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "LOVE Botanical Tee in Pink \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6b29634a42392e2ef50c3787/18542/102044/love-botanical-tee-leaf-letter-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "LOVE Botanical Tee in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Ash": ext("https://images.printify.com/mockup/6b29634a42392e2ef50c3787/38608/102044/love-botanical-tee-leaf-letter-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "LOVE Botanical Tee in Ash \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Ice Blue": ext("https://images.printify.com/mockup/6b29634a42392e2ef50c3787/38770/102044/love-botanical-tee-leaf-letter-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "LOVE Botanical Tee in Heather Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Mustard": ext("https://images.printify.com/mockup/6b29634a42392e2ef50c3787/66485/102044/love-botanical-tee-leaf-letter-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "LOVE Botanical Tee in Mustard \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Prism Ice Blue": ext("https://images.printify.com/mockup/6b29634a42392e2ef50c3787/80523/102044/love-botanical-tee-leaf-letter-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "LOVE Botanical Tee in Heather Prism Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["love-botanical-hoodie", "embroidered-leaf-classic-dad-hat", "leaf-logo-crew-socks"]
  }),
  p({
    slug: "botanical-evening-tee",
    sku: "BC-TE-005",
    name: "Botanical Evening Tee",
    subtitle: "Minimalist Leaf Tee",
    category: "tees",
    season: "year-round",
    seasonLabel: "Everyday Tee",
    toneFamily: "espresso-onyx",
    price: 35,
    giftGroups: ["for-anybody", "the-collector"],
    description: "Clean type and the small green leaf. Simple on purpose, made to order.",
    seoDescription: "Botanical Evening Tee by Budderfly Collection. Minimalist plant clothing with our small green leaf mark, made to order on Etsy in S to 3XL. Take a look.",
    fabricSpec: "See Etsy listing for exact fabric blend by color",
    materialNote: "Made to order. Check Etsy listing for current inventory and care.",
    colors: STANDARD_TEE_COLORS,
    sizes: TEE_SIZES_S_3XL,
    images: [ext("https://images.printify.com/mockup/6b29633842392e2ef50c376c/38770/102044/botanical-evening-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Botanical Evening Tee in Heather Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Athletic Heather": ext("https://images.printify.com/mockup/6b29633842392e2ef50c376c/18078/102044/botanical-evening-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Botanical Evening Tee in Athletic Heather \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Natural": ext("https://images.printify.com/mockup/6b29633842392e2ef50c376c/18391/102044/botanical-evening-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Botanical Evening Tee in Natural \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Pink": ext("https://images.printify.com/mockup/6b29633842392e2ef50c376c/18438/102044/botanical-evening-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Botanical Evening Tee in Pink \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6b29633842392e2ef50c376c/18542/102044/botanical-evening-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Botanical Evening Tee in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Ash": ext("https://images.printify.com/mockup/6b29633842392e2ef50c376c/38608/102044/botanical-evening-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Botanical Evening Tee in Ash \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Ice Blue": ext("https://images.printify.com/mockup/6b29633842392e2ef50c376c/38770/102044/botanical-evening-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Botanical Evening Tee in Heather Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Mustard": ext("https://images.printify.com/mockup/6b29633842392e2ef50c376c/66485/102044/botanical-evening-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Botanical Evening Tee in Mustard \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Prism Ice Blue": ext("https://images.printify.com/mockup/6b29633842392e2ef50c376c/80523/102044/botanical-evening-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Botanical Evening Tee in Heather Prism Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["botanical-morning-tee", "oakmoss-and-amber-candle"]
  }),
  p({
    slug: "botanical-morning-tee",
    sku: "BC-TE-006",
    name: "Botanical Morning Tee",
    subtitle: "Minimalist Leaf Tee",
    category: "tees",
    season: "spring-summer",
    seasonLabel: "Everyday Tee",
    toneFamily: "sand-camel",
    price: 35,
    giftGroups: ["for-anybody", "the-host"],
    description: "Clean type and the small green leaf. Simple on purpose, made to order.",
    seoDescription: "Botanical Morning Tee by Budderfly Collection. Minimalist everyday tee with our small green leaf mark, made to order on Etsy in S to 3XL. Take a look.",
    fabricSpec: "See Etsy listing for exact fabric blend by color",
    materialNote: "Made to order. Check Etsy listing for current inventory and care.",
    colors: STANDARD_TEE_COLORS,
    sizes: TEE_SIZES_S_3XL,
    images: [ext("https://images.printify.com/mockup/6b29633a7a3548ea2d017fea/18390/102044/botanical-morning-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Botanical Morning Tee in Natural \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Athletic Heather": ext("https://images.printify.com/mockup/6b29633a7a3548ea2d017fea/18078/102044/botanical-morning-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Botanical Morning Tee in Athletic Heather \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Natural": ext("https://images.printify.com/mockup/6b29633a7a3548ea2d017fea/18391/102044/botanical-morning-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Botanical Morning Tee in Natural \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Pink": ext("https://images.printify.com/mockup/6b29633a7a3548ea2d017fea/18438/102044/botanical-morning-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Botanical Morning Tee in Pink \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6b29633a7a3548ea2d017fea/18542/102044/botanical-morning-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Botanical Morning Tee in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Ash": ext("https://images.printify.com/mockup/6b29633a7a3548ea2d017fea/38608/102044/botanical-morning-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Botanical Morning Tee in Ash \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Ice Blue": ext("https://images.printify.com/mockup/6b29633a7a3548ea2d017fea/38770/102044/botanical-morning-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Botanical Morning Tee in Heather Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Mustard": ext("https://images.printify.com/mockup/6b29633a7a3548ea2d017fea/66485/102044/botanical-morning-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Botanical Morning Tee in Mustard \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Prism Ice Blue": ext("https://images.printify.com/mockup/6b29633a7a3548ea2d017fea/80523/102044/botanical-morning-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Botanical Morning Tee in Heather Prism Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["botanical-evening-tee", "tea-towel"]
  }),
  p({
    slug: "cultivate-botanical-tee",
    sku: "BC-TE-007",
    name: "Cultivate Botanical Tee",
    subtitle: "Minimalist Leaf Tee",
    category: "tees",
    season: "spring-summer",
    seasonLabel: "Everyday Tee",
    toneFamily: "forest-sage",
    price: 35,
    giftGroups: ["the-plant-manager", "for-anybody"],
    description: "Clean type and the small green leaf. Simple on purpose, made to order.",
    seoDescription: "Cultivate Botanical Tee by Budderfly Collection. A clean gardener gift tee with our small green leaf mark, made to order on Etsy in S to 3XL. Take a look.",
    fabricSpec: "See Etsy listing for exact fabric blend by color",
    materialNote: "Made to order. Offered in eight colorways, sizes S through 3XL.",
    colors: STANDARD_TEE_COLORS,
    sizes: TEE_SIZES_S_3XL,
    images: [ext("https://images.printify.com/mockup/6b29633042392e2ef50c3765/38770/102044/cultivate-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Cultivate Botanical Tee in Heather Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Athletic Heather": ext("https://images.printify.com/mockup/6b29633042392e2ef50c3765/18078/102044/cultivate-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Cultivate Botanical Tee in Athletic Heather \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Natural": ext("https://images.printify.com/mockup/6b29633042392e2ef50c3765/18391/102044/cultivate-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Cultivate Botanical Tee in Natural \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Pink": ext("https://images.printify.com/mockup/6b29633042392e2ef50c3765/18438/102044/cultivate-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Cultivate Botanical Tee in Pink \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6b29633042392e2ef50c3765/18542/102044/cultivate-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Cultivate Botanical Tee in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Ash": ext("https://images.printify.com/mockup/6b29633042392e2ef50c3765/38608/102044/cultivate-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Cultivate Botanical Tee in Ash \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Ice Blue": ext("https://images.printify.com/mockup/6b29633042392e2ef50c3765/38770/102044/cultivate-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Cultivate Botanical Tee in Heather Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Mustard": ext("https://images.printify.com/mockup/6b29633042392e2ef50c3765/66485/102044/cultivate-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Cultivate Botanical Tee in Mustard \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Prism Ice Blue": ext("https://images.printify.com/mockup/6b29633042392e2ef50c3765/80523/102044/cultivate-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Cultivate Botanical Tee in Heather Prism Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["grow-botanical-tee", "embroidered-leaf-classic-dad-hat"]
  }),
  p({
    slug: "embroidered-leaf-tee",
    sku: "BC-TE-008",
    name: "Embroidered Leaf Tee",
    subtitle: "Embroidered Chest Leaf \xB7 XS\u20135XL",
    category: "tees",
    season: "year-round",
    seasonLabel: "Embroidered Tee",
    toneFamily: "forest-sage",
    price: 50,
    tag: "Embroidered",
    giftGroups: ["for-anybody", "the-plant-manager"],
    description: "Clean type and the small green leaf. Simple on purpose, made to order.",
    seoDescription: "Embroidered Leaf Tee by Budderfly Collection. Stitched small green leaf on the chest across 15 colors and sizes XS to 5XL. Order on Etsy. Take a look.",
    fabricSpec: "Embroidered green leaf detail; see Etsy listing for exact cotton spec",
    materialNote: "Embroidered leaf on chest. Offered in 15 colors and sizes XS through 5XL.",
    colors: c(
      "Asphalt",
      "Athletic Heather",
      "Baby Blue",
      "Black",
      "Forest",
      "Natural",
      "Navy",
      "Olive",
      "Pink",
      "Red",
      "White",
      "Ash",
      "Military Green",
      "Mustard",
      "Tan"
    ),
    sizes: SIZES_XS_5XL,
    images: [ext("https://images.printify.com/mockup/6b29fb70e081b989a209171c/18102/102044/embroidered-leaf-tee-minimalist-botanical-crest-shirt-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front-2", "Embroidered Leaf Tee in Black \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Asphalt": ext("https://images.printify.com/mockup/6b29fb70e081b989a209171c/18070/102044/embroidered-leaf-tee-minimalist-botanical-crest-shirt-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front-2", "Embroidered Leaf Tee in Asphalt \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Athletic Heather": ext("https://images.printify.com/mockup/6b29fb70e081b989a209171c/18078/102044/embroidered-leaf-tee-minimalist-botanical-crest-shirt-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front-2", "Embroidered Leaf Tee in Athletic Heather \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Baby Blue": ext("https://images.printify.com/mockup/6b29fb70e081b989a209171c/18086/102044/embroidered-leaf-tee-minimalist-botanical-crest-shirt-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front-2", "Embroidered Leaf Tee in Baby Blue \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Black": ext("https://images.printify.com/mockup/6b29fb70e081b989a209171c/18102/102044/embroidered-leaf-tee-minimalist-botanical-crest-shirt-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front-2", "Embroidered Leaf Tee in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Forest": ext("https://images.printify.com/mockup/6b29fb70e081b989a209171c/18182/102044/embroidered-leaf-tee-minimalist-botanical-crest-shirt-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front-2", "Embroidered Leaf Tee in Forest \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Natural": ext("https://images.printify.com/mockup/6b29fb70e081b989a209171c/18390/102044/embroidered-leaf-tee-minimalist-botanical-crest-shirt-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front-2", "Embroidered Leaf Tee in Natural \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Navy": ext("https://images.printify.com/mockup/6b29fb70e081b989a209171c/18398/102044/embroidered-leaf-tee-minimalist-botanical-crest-shirt-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front-2", "Embroidered Leaf Tee in Navy \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Olive": ext("https://images.printify.com/mockup/6b29fb70e081b989a209171c/18414/102044/embroidered-leaf-tee-minimalist-botanical-crest-shirt-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front-2", "Embroidered Leaf Tee in Olive \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Pink": ext("https://images.printify.com/mockup/6b29fb70e081b989a209171c/18438/102044/embroidered-leaf-tee-minimalist-botanical-crest-shirt-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front-2", "Embroidered Leaf Tee in Pink \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Red": ext("https://images.printify.com/mockup/6b29fb70e081b989a209171c/18446/102044/embroidered-leaf-tee-minimalist-botanical-crest-shirt-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front-2", "Embroidered Leaf Tee in Red \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6b29fb70e081b989a209171c/18542/102044/embroidered-leaf-tee-minimalist-botanical-crest-shirt-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front-2", "Embroidered Leaf Tee in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Ash": ext("https://images.printify.com/mockup/6b29fb70e081b989a209171c/38608/102044/embroidered-leaf-tee-minimalist-botanical-crest-shirt-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front-2", "Embroidered Leaf Tee in Ash \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Military Green": ext("https://images.printify.com/mockup/6b29fb70e081b989a209171c/64319/102044/embroidered-leaf-tee-minimalist-botanical-crest-shirt-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front-2", "Embroidered Leaf Tee in Military Green \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Mustard": ext("https://images.printify.com/mockup/6b29fb70e081b989a209171c/66485/102044/embroidered-leaf-tee-minimalist-botanical-crest-shirt-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front-2", "Embroidered Leaf Tee in Mustard \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Tan": ext("https://images.printify.com/mockup/6b29fb70e081b989a209171c/67515/102044/embroidered-leaf-tee-minimalist-botanical-crest-shirt-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front-2", "Embroidered Leaf Tee in Tan \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["embroidered-leaf-classic-dad-hat", "embroidered-leaf-socks"]
  }),
  p({
    slug: "enjoy-budderfly-script-tee",
    sku: "BC-TE-009",
    name: "Enjoy Budderfly Script Tee",
    subtitle: "Script Graphic Tee \xB7 XS\u20135XL",
    category: "tees",
    season: "year-round",
    seasonLabel: "Everyday Tee",
    toneFamily: "espresso-onyx",
    price: 35,
    giftGroups: ["for-anybody"],
    description: "Clean type and the small green leaf. Simple on purpose, made to order.",
    seoDescription: "Enjoy Budderfly Script Tee by Budderfly Collection. Script lettering in Black, Olive, or Red, made to order on Etsy in sizes XS to 5XL. Take a look.",
    fabricSpec: "See Etsy listing for exact fabric blend by color",
    materialNote: "Offered in Black, Olive, and Red only. Sizes XS through 5XL.",
    colors: c("Black", "Olive", "Red"),
    sizes: SIZES_XS_5XL,
    images: [ext("https://images.printify.com/mockup/6b2963247a3548ea2d017fde/18102/102044/enjoy-budderfly-script-tee-vintage-botanical-lettering-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Enjoy Budderfly Script Tee in Black \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Black": ext("https://images.printify.com/mockup/6b2963247a3548ea2d017fde/18102/102044/enjoy-budderfly-script-tee-vintage-botanical-lettering-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Enjoy Budderfly Script Tee in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Olive": ext("https://images.printify.com/mockup/6b2963247a3548ea2d017fde/18414/102044/enjoy-budderfly-script-tee-vintage-botanical-lettering-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Enjoy Budderfly Script Tee in Olive \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Red": ext("https://images.printify.com/mockup/6b2963247a3548ea2d017fde/18446/102044/enjoy-budderfly-script-tee-vintage-botanical-lettering-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Enjoy Budderfly Script Tee in Red \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["enjoy-budderfly-hoodie", "embroidered-leaf-classic-dad-hat"]
  }),
  p({
    slug: "golden-hour-botanical-tee",
    sku: "BC-TE-010",
    name: "Golden Hour Botanical Tee",
    subtitle: "Minimalist Leaf Tee",
    category: "tees",
    season: "spring-summer",
    seasonLabel: "Everyday Tee",
    toneFamily: "sand-camel",
    price: 35,
    giftGroups: ["for-anybody", "the-collector"],
    description: "Clean type and the small green leaf. Simple on purpose, made to order.",
    seoDescription: "Golden Hour Botanical Tee by Budderfly Collection. Minimalist graphic tee with our small green leaf, made to order on Etsy in sizes S to 3XL. Take a look.",
    fabricSpec: "See Etsy listing for exact fabric blend by color",
    materialNote: "Made to order. Offered in eight colorways, sizes S through 3XL.",
    colors: STANDARD_TEE_COLORS,
    sizes: TEE_SIZES_S_3XL,
    images: [jpg("tees-golden-hour-earth.jpg", "Black male model on a coastal terrace at sunset wearing athletic heather gray Golden Hour Botanical Tee with cream clock dial and green leaf"), ext("https://images.printify.com/mockup/6b29633542392e2ef50c376a/66485/102044/golden-hour-botanical-tee-roman-numeral-dial-graphic-quiet-luxury-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Golden Hour Botanical Tee in Mustard \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Athletic Heather": ext("https://images.printify.com/mockup/6b29633542392e2ef50c376a/18078/102044/golden-hour-botanical-tee-roman-numeral-dial-graphic-quiet-luxury-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Golden Hour Botanical Tee in Athletic Heather \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Natural": ext("https://images.printify.com/mockup/6b29633542392e2ef50c376a/18391/102044/golden-hour-botanical-tee-roman-numeral-dial-graphic-quiet-luxury-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Golden Hour Botanical Tee in Natural \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Pink": ext("https://images.printify.com/mockup/6b29633542392e2ef50c376a/18438/102044/golden-hour-botanical-tee-roman-numeral-dial-graphic-quiet-luxury-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Golden Hour Botanical Tee in Pink \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6b29633542392e2ef50c376a/18542/102044/golden-hour-botanical-tee-roman-numeral-dial-graphic-quiet-luxury-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Golden Hour Botanical Tee in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Ash": ext("https://images.printify.com/mockup/6b29633542392e2ef50c376a/38608/102044/golden-hour-botanical-tee-roman-numeral-dial-graphic-quiet-luxury-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Golden Hour Botanical Tee in Ash \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Ice Blue": ext("https://images.printify.com/mockup/6b29633542392e2ef50c376a/38770/102044/golden-hour-botanical-tee-roman-numeral-dial-graphic-quiet-luxury-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Golden Hour Botanical Tee in Heather Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Mustard": ext("https://images.printify.com/mockup/6b29633542392e2ef50c376a/66485/102044/golden-hour-botanical-tee-roman-numeral-dial-graphic-quiet-luxury-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Golden Hour Botanical Tee in Mustard \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Prism Ice Blue": ext("https://images.printify.com/mockup/6b29633542392e2ef50c376a/80523/102044/golden-hour-botanical-tee-roman-numeral-dial-graphic-quiet-luxury-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Golden Hour Botanical Tee in Heather Prism Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["golden-hour-pullover", "two-tone-baseball-cap"]
  }),
  p({
    slug: "grow-botanical-tee",
    sku: "BC-TE-011",
    name: "Grow Botanical Tee",
    subtitle: "Minimalist Leaf Tee",
    category: "tees",
    season: "spring-summer",
    seasonLabel: "Everyday Tee",
    toneFamily: "forest-sage",
    price: 35,
    giftGroups: ["the-plant-manager", "for-anybody"],
    description: "Clean type and the small green leaf. Simple on purpose, made to order.",
    seoDescription: "Grow Botanical Tee by Budderfly Collection. An easy plant lover gift tee with clean type and one green leaf, made to order on Etsy. Take a look.",
    fabricSpec: "See Etsy listing for exact fabric blend by color",
    materialNote: "Made to order. Offered in eight colorways, sizes S through 3XL.",
    colors: STANDARD_TEE_COLORS,
    sizes: TEE_SIZES_S_3XL,
    images: [ext("https://images.printify.com/mockup/6b2963331411fb6bbd03271e/18078/102044/grow-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Grow Botanical Tee in Athletic Heather \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Athletic Heather": ext("https://images.printify.com/mockup/6b2963331411fb6bbd03271e/18078/102044/grow-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Grow Botanical Tee in Athletic Heather \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Natural": ext("https://images.printify.com/mockup/6b2963331411fb6bbd03271e/18391/102044/grow-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Grow Botanical Tee in Natural \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Pink": ext("https://images.printify.com/mockup/6b2963331411fb6bbd03271e/18438/102044/grow-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Grow Botanical Tee in Pink \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6b2963331411fb6bbd03271e/18542/102044/grow-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Grow Botanical Tee in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Ash": ext("https://images.printify.com/mockup/6b2963331411fb6bbd03271e/38608/102044/grow-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Grow Botanical Tee in Ash \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Ice Blue": ext("https://images.printify.com/mockup/6b2963331411fb6bbd03271e/38770/102044/grow-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Grow Botanical Tee in Heather Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Mustard": ext("https://images.printify.com/mockup/6b2963331411fb6bbd03271e/66485/102044/grow-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Grow Botanical Tee in Mustard \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Prism Ice Blue": ext("https://images.printify.com/mockup/6b2963331411fb6bbd03271e/80523/102044/grow-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Grow Botanical Tee in Heather Prism Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["plant-manager-tee", "embroidered-leaf-classic-dad-hat"]
  }),
  p({
    slug: "hi-botanical-tee",
    sku: "BC-TE-012",
    name: "Hi Botanical Tee",
    subtitle: "Minimalist Leaf Tee",
    category: "tees",
    season: "spring-summer",
    seasonLabel: "Everyday Tee",
    toneFamily: "sand-camel",
    price: 35,
    giftGroups: ["for-anybody"],
    description: "Clean type and the small green leaf. Simple on purpose, made to order.",
    seoDescription: "Hi Botanical Tee by Budderfly Collection. Clean everyday tee with our small green leaf mark, made to order on Etsy in sizes S to 3XL. Take a look.",
    fabricSpec: "See Etsy listing for exact fabric blend by color",
    materialNote: "Made to order. Offered in eight colorways, sizes S through 3XL.",
    colors: STANDARD_TEE_COLORS,
    sizes: TEE_SIZES_S_3XL,
    images: [jpg("tees-hi-earth.jpg", "Black woman at a caf\xE9 terrace wearing natural ivory Hi Botanical Tee with dark green HI lettering and green leaf"), ext("https://images.printify.com/mockup/6b29633c5d61e12cab0f3d9a/18438/102044/hi-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Hi Botanical Tee in Pink \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Athletic Heather": ext("https://images.printify.com/mockup/6b29633c5d61e12cab0f3d9a/18078/102044/hi-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Hi Botanical Tee in Athletic Heather \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Natural": ext("https://images.printify.com/mockup/6b29633c5d61e12cab0f3d9a/18391/102044/hi-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Hi Botanical Tee in Natural \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Pink": ext("https://images.printify.com/mockup/6b29633c5d61e12cab0f3d9a/18438/102044/hi-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Hi Botanical Tee in Pink \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6b29633c5d61e12cab0f3d9a/18542/102044/hi-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Hi Botanical Tee in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Ash": ext("https://images.printify.com/mockup/6b29633c5d61e12cab0f3d9a/38608/102044/hi-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Hi Botanical Tee in Ash \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Ice Blue": ext("https://images.printify.com/mockup/6b29633c5d61e12cab0f3d9a/38770/102044/hi-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Hi Botanical Tee in Heather Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Mustard": ext("https://images.printify.com/mockup/6b29633c5d61e12cab0f3d9a/66485/102044/hi-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Hi Botanical Tee in Mustard \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Prism Ice Blue": ext("https://images.printify.com/mockup/6b29633c5d61e12cab0f3d9a/80523/102044/hi-botanical-tee-minimalist-typography-quiet-luxury-plant-lover-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Hi Botanical Tee in Heather Prism Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["embroidered-leaf-classic-dad-hat", "leaf-logo-crew-socks"]
  }),
  p({
    slug: "organic-cotton-t-shirt",
    sku: "BC-TE-013",
    name: "Organic Cotton T-Shirt",
    subtitle: "Organic Cotton \xB7 Mineral Dye",
    category: "tees",
    season: "year-round",
    seasonLabel: "Organic Cotton",
    toneFamily: "sand-camel",
    price: 55,
    isOrganic: true,
    tag: "Organic Cotton",
    giftGroups: ["the-plant-manager", "for-anybody"],
    description: "Clean type and the small green leaf. Simple on purpose, made to order.",
    seoDescription: "Organic Cotton T-Shirt by Budderfly Collection. Mineral-dyed organic cotton in four earth tones, made to order on Etsy in sizes XS to 4XL. Take a look.",
    fabricSpec: "Organic cotton (mineral-dyed finish)",
    materialNote: "Organic cotton. Offered in Driftwood Grey, Golden Wheat, Lichen Green, and Saltwater Blue.",
    colors: c("Driftwood Grey", "Golden Wheat", "Lichen Green", "Saltwater Blue"),
    sizes: SIZES_XS_4XL,
    images: [ext("https://images.printify.com/mockup/6aefb13063570647801063cc/166736/121294/organic-cotton-t-shirt-mineral-dye-vintage-tee-minimalist-streetwear-shirt-eco-friendly-apparel-retro-botanical-shirt.jpg?camera_label=front", "Organic Cotton T-Shirt in Lichen Green \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Driftwood Grey": ext("https://images.printify.com/mockup/6aefb13063570647801063cc/166739/121294/organic-cotton-t-shirt-mineral-dye-vintage-tee-minimalist-streetwear-shirt-eco-friendly-apparel-retro-botanical-shirt.jpg?camera_label=front", "Organic Cotton T-Shirt in Driftwood Grey \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Golden Wheat": ext("https://images.printify.com/mockup/6aefb13063570647801063cc/166738/121294/organic-cotton-t-shirt-mineral-dye-vintage-tee-minimalist-streetwear-shirt-eco-friendly-apparel-retro-botanical-shirt.jpg?camera_label=front", "Organic Cotton T-Shirt in Golden Wheat \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Lichen Green": ext("https://images.printify.com/mockup/6aefb13063570647801063cc/166736/121294/organic-cotton-t-shirt-mineral-dye-vintage-tee-minimalist-streetwear-shirt-eco-friendly-apparel-retro-botanical-shirt.jpg?camera_label=front", "Organic Cotton T-Shirt in Lichen Green \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Saltwater Blue": ext("https://images.printify.com/mockup/6aefb13063570647801063cc/166803/121294/organic-cotton-t-shirt-mineral-dye-vintage-tee-minimalist-streetwear-shirt-eco-friendly-apparel-retro-botanical-shirt.jpg?camera_label=front", "Organic Cotton T-Shirt in Saltwater Blue \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["organic-cotton-hoodie", "embroidered-leaf-bucket-hat"]
  }),
  p({
    slug: "plant-wellness-tee",
    sku: "BC-TE-014",
    name: "Plant Wellness Tee",
    subtitle: "Minimalist Leaf Tee",
    category: "tees",
    season: "spring-summer",
    seasonLabel: "Everyday Tee",
    toneFamily: "forest-sage",
    price: 35,
    giftGroups: ["the-plant-manager", "for-anybody"],
    description: "Clean type and the small green leaf. Simple on purpose, made to order.",
    seoDescription: "Plant Wellness Tee by Budderfly Collection. Simple botanical clothing with clean type and one green leaf, made to order on Etsy in S to 3XL. Take a look.",
    fabricSpec: "See Etsy listing for exact fabric blend by color",
    materialNote: "Made to order. Offered in eight colorways, sizes S through 3XL.",
    colors: STANDARD_TEE_COLORS,
    sizes: TEE_SIZES_S_3XL,
    images: [ext("https://images.printify.com/mockup/6b29633f2dc4bf650a094dcb/18078/102044/plant-wellness-tee-minimalist-botanical-typography-quiet-luxury-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Wellness Tee in Athletic Heather \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Athletic Heather": ext("https://images.printify.com/mockup/6b29633f2dc4bf650a094dcb/18078/102044/plant-wellness-tee-minimalist-botanical-typography-quiet-luxury-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Wellness Tee in Athletic Heather \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Natural": ext("https://images.printify.com/mockup/6b29633f2dc4bf650a094dcb/18391/102044/plant-wellness-tee-minimalist-botanical-typography-quiet-luxury-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Wellness Tee in Natural \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Pink": ext("https://images.printify.com/mockup/6b29633f2dc4bf650a094dcb/18438/102044/plant-wellness-tee-minimalist-botanical-typography-quiet-luxury-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Wellness Tee in Pink \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6b29633f2dc4bf650a094dcb/18542/102044/plant-wellness-tee-minimalist-botanical-typography-quiet-luxury-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Wellness Tee in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Ash": ext("https://images.printify.com/mockup/6b29633f2dc4bf650a094dcb/38608/102044/plant-wellness-tee-minimalist-botanical-typography-quiet-luxury-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Wellness Tee in Ash \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Ice Blue": ext("https://images.printify.com/mockup/6b29633f2dc4bf650a094dcb/38770/102044/plant-wellness-tee-minimalist-botanical-typography-quiet-luxury-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Wellness Tee in Heather Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Mustard": ext("https://images.printify.com/mockup/6b29633f2dc4bf650a094dcb/66485/102044/plant-wellness-tee-minimalist-botanical-typography-quiet-luxury-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Wellness Tee in Mustard \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Prism Ice Blue": ext("https://images.printify.com/mockup/6b29633f2dc4bf650a094dcb/80523/102044/plant-wellness-tee-minimalist-botanical-typography-quiet-luxury-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Plant Wellness Tee in Heather Prism Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["plant-based-tee", "classic-cuffed-beanie"]
  }),
  p({
    slug: "recycle-botanical-tee",
    sku: "BC-TE-015",
    name: "Recycle Botanical Tee",
    subtitle: "Eco Leaf Graphic Tee",
    category: "tees",
    season: "year-round",
    seasonLabel: "Everyday Tee",
    toneFamily: "forest-sage",
    price: 35,
    giftGroups: ["the-plant-manager", "for-anybody"],
    description: "Clean type and the small green leaf. Simple on purpose, made to order.",
    seoDescription: "Recycle Botanical Tee by Budderfly Collection. Clean leaf graphic tee made to order on Etsy in eight colors and sizes S through 3XL. Take a look.",
    fabricSpec: "See Etsy listing for exact fabric blend by color",
    materialNote: "Made to order. Offered in eight colorways, sizes S through 3XL.",
    colors: STANDARD_TEE_COLORS,
    sizes: TEE_SIZES_S_3XL,
    images: [ext("https://images.printify.com/mockup/6b2963457a3548ea2d017ff0/38770/102044/recycle-botanical-tee-eco-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Recycle Botanical Tee in Heather Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Athletic Heather": ext("https://images.printify.com/mockup/6b2963457a3548ea2d017ff0/18078/102044/recycle-botanical-tee-eco-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Recycle Botanical Tee in Athletic Heather \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Natural": ext("https://images.printify.com/mockup/6b2963457a3548ea2d017ff0/18391/102044/recycle-botanical-tee-eco-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Recycle Botanical Tee in Natural \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Pink": ext("https://images.printify.com/mockup/6b2963457a3548ea2d017ff0/18438/102044/recycle-botanical-tee-eco-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Recycle Botanical Tee in Pink \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6b2963457a3548ea2d017ff0/18542/102044/recycle-botanical-tee-eco-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Recycle Botanical Tee in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Ash": ext("https://images.printify.com/mockup/6b2963457a3548ea2d017ff0/38608/102044/recycle-botanical-tee-eco-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Recycle Botanical Tee in Ash \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Ice Blue": ext("https://images.printify.com/mockup/6b2963457a3548ea2d017ff0/38770/102044/recycle-botanical-tee-eco-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Recycle Botanical Tee in Heather Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Mustard": ext("https://images.printify.com/mockup/6b2963457a3548ea2d017ff0/66485/102044/recycle-botanical-tee-eco-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Recycle Botanical Tee in Mustard \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Prism Ice Blue": ext("https://images.printify.com/mockup/6b2963457a3548ea2d017ff0/80523/102044/recycle-botanical-tee-eco-leaf-graphic-quiet-luxury-unisex-shirt-gift-for-plant-lovers.jpg?camera_label=front-2", "Recycle Botanical Tee in Heather Prism Ice Blue \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["embroidered-leaf-classic-dad-hat", "tea-towel"]
  }),
  p({
    slug: "retro-wave-botanical-tee",
    sku: "BC-TE-016",
    name: "Retro Wave Botanical Tee",
    subtitle: "Garment-Dyed Tee \xB7 S\u20134XL",
    category: "tees",
    season: "spring-summer",
    seasonLabel: "Garment-Dyed",
    toneFamily: "forest-sage",
    price: 50,
    giftGroups: ["the-collector", "for-anybody"],
    description: "Clean type and the small green leaf. Simple on purpose, made to order.",
    seoDescription: "Retro Wave Botanical Tee by Budderfly Collection. Garment-dyed leaf tee in six colors, made to order on Etsy in sizes S through 4XL. Take a look.",
    fabricSpec: "Garment-dyed tee; see Etsy listing for exact fabric details",
    materialNote: "Offered in Black, White, Blue Spruce, Seafoam, Grey, and Orchid. Sizes S\u20134XL.",
    colors: c("Black", "White", "Blue Spruce", "Seafoam", "Grey", "Orchid"),
    sizes: ["S", "M", "L", "XL", "2XL", "3XL", "4XL"],
    images: [ext("https://images.printify.com/mockup/6b296326aa576961600053d4/78973/98445/retro-wave-botanical-tee-garment-dyed-heavyweight-cotton-vintage-70s-leaf-shirt-gift-for-plant-lovers.jpg?camera_label=front", "Retro Wave Botanical Tee in Grey \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Black": ext("https://images.printify.com/mockup/6b296326aa576961600053d4/73200/98445/retro-wave-botanical-tee-garment-dyed-heavyweight-cotton-vintage-70s-leaf-shirt-gift-for-plant-lovers.jpg?camera_label=front", "Retro Wave Botanical Tee in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6b296326aa576961600053d4/73207/98445/retro-wave-botanical-tee-garment-dyed-heavyweight-cotton-vintage-70s-leaf-shirt-gift-for-plant-lovers.jpg?camera_label=front", "Retro Wave Botanical Tee in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Blue Spruce": ext("https://images.printify.com/mockup/6b296326aa576961600053d4/78898/98445/retro-wave-botanical-tee-garment-dyed-heavyweight-cotton-vintage-70s-leaf-shirt-gift-for-plant-lovers.jpg?camera_label=front", "Retro Wave Botanical Tee in Blue Spruce \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Seafoam": ext("https://images.printify.com/mockup/6b296326aa576961600053d4/78952/98445/retro-wave-botanical-tee-garment-dyed-heavyweight-cotton-vintage-70s-leaf-shirt-gift-for-plant-lovers.jpg?camera_label=front", "Retro Wave Botanical Tee in Seafoam \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Grey": ext("https://images.printify.com/mockup/6b296326aa576961600053d4/78973/98445/retro-wave-botanical-tee-garment-dyed-heavyweight-cotton-vintage-70s-leaf-shirt-gift-for-plant-lovers.jpg?camera_label=front", "Retro Wave Botanical Tee in Grey \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Orchid": ext("https://images.printify.com/mockup/6b296326aa576961600053d4/79037/98445/retro-wave-botanical-tee-garment-dyed-heavyweight-cotton-vintage-70s-leaf-shirt-gift-for-plant-lovers.jpg?camera_label=front", "Retro Wave Botanical Tee in Orchid \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["two-tone-baseball-cap", "embroidered-leaf-bucket-hat"]
  }),
  // =========================================================
  // 2. HOODIES & FLEECE (6 live Etsy listings)
  // =========================================================
  p({
    slug: "love-botanical-hoodie",
    sku: "BC-HF-017",
    name: "LOVE Botanical Hoodie",
    subtitle: "Fleece Hoodie \xB7 Core Piece",
    category: "hoodies-fleece",
    season: "fall-winter",
    seasonLabel: "Hoodies & Fleece",
    toneFamily: "sand-camel",
    price: 65,
    tag: "Core Piece",
    isInauguralCore: true,
    giftGroups: ["the-collector", "for-anybody"],
    description: "A clean hoodie with our design up front. Made to order and easy to live in.",
    seoDescription: "LOVE Botanical Hoodie by Budderfly Collection. Clean pullover hoodie with our green leaf mark, made to order on Etsy in sizes XS to 3XL. Take a look.",
    fabricSpec: "See Etsy listing for exact fleece blend by color",
    materialNote: "Offered in Heather Grey, Army Green, Pale Pink, and White. Sizes XS\u20133XL.",
    colors: c("Heather Grey", "Army Green", "Pale Pink", "White"),
    sizes: SIZES_XS_3XL,
    images: [
      v2("editorial_love_hoodie_1797943872099.jpg", "Black woman with box braids on a coastal bluff wearing white LOVE Botanical Hoodie with green leaf mark", "center 14%"),
      ext("https://images.printify.com/mockup/6b29634c2dc4bf650a094ddb/68028/99231/love-botanical-hoodie-leaf-letter-graphic-quiet-luxury-pullover-gift-for-nature-lovers.jpg?camera_label=front", "LOVE Botanical Hoodie in Army Green \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "Heather Grey": ext("https://images.printify.com/mockup/6b29634c2dc4bf650a094ddb/62275/99231/love-botanical-hoodie-leaf-letter-graphic-quiet-luxury-pullover-gift-for-nature-lovers.jpg?camera_label=front", "LOVE Botanical Hoodie in Heather Grey \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Army Green": ext("https://images.printify.com/mockup/6b29634c2dc4bf650a094ddb/68028/99231/love-botanical-hoodie-leaf-letter-graphic-quiet-luxury-pullover-gift-for-nature-lovers.jpg?camera_label=front", "LOVE Botanical Hoodie in Army Green \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Pale Pink": ext("https://images.printify.com/mockup/6b29634c2dc4bf650a094ddb/68046/99231/love-botanical-hoodie-leaf-letter-graphic-quiet-luxury-pullover-gift-for-nature-lovers.jpg?camera_label=front", "LOVE Botanical Hoodie in Pale Pink \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6b29634c2dc4bf650a094ddb/68053/99231/love-botanical-hoodie-leaf-letter-graphic-quiet-luxury-pullover-gift-for-nature-lovers.jpg?camera_label=front", "LOVE Botanical Hoodie in White \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["love-botanical-tee", "embroidered-leaf-classic-dad-hat"]
  }),
  p({
    slug: "surreal-smoke-hoodie",
    sku: "BC-HF-018",
    name: "Surreal Smoke Hoodie",
    subtitle: "Sanctuary Series \xB7 Elephant Shop",
    category: "sanctuary",
    season: "fall-winter",
    seasonLabel: "Elephant Shop",
    toneFamily: "espresso-onyx",
    price: 65,
    tag: "Core Piece",
    isInauguralCore: true,
    giftGroups: ["the-collector", "for-anybody"],
    description: "Gray-wash elephant, one green leaf by the trunk. Quiet, strong, and ours.",
    seoDescription: "Surreal Smoke elephant hoodie by Budderfly Collection. Gray-wash elephant artwork with one green leaf by the trunk, made to order on Etsy. Take a look.",
    fabricSpec: "See Etsy listing for exact fleece blend and care details",
    materialNote: "Offered in Black and Heather Grey. Sizes XS through 3XL. Each colour is its own Etsy listing \u2014 this page buys the Black hoodie; Heather Grey has its own listing in our Etsy shop.",
    colors: c("Black", "Heather Grey"),
    sizes: SIZES_XS_3XL,
    images: [
      v2("sanctuary_elephant_hoodie_1797944629081.jpg", "Black female model on a coastal bluff wearing black Surreal Smoke Hoodie with unframed gray-wash elephant artwork and one green leaf", "center 14%"),
      ext("https://images.printify.com/mockup/6b2b5a7b515e0d77880352fa/62261/99231/surreal-smoke-hoodie-botanical-elephant-blk-sweatshirt-quiet-luxury-animal-graphic-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front", "Surreal Smoke Hoodie in Black \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "Black": ext("https://images.printify.com/mockup/6b2b5a7b515e0d77880352fa/62261/99231/surreal-smoke-hoodie-botanical-elephant-blk-sweatshirt-quiet-luxury-animal-graphic-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front", "Surreal Smoke Hoodie in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Grey": ext("https://images.printify.com/mockup/6b29634e71d166d35c0a9ba6/62275/99231/surreal-smoke-hoodie-botanical-elephant-gry-sweatshirt-quiet-luxury-animal-graphic-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front", "Surreal Smoke Hoodie in Heather Grey \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["classic-cuffed-beanie", "surreal-smoke-panther-hoodie"]
  }),
  p({
    slug: "enjoy-budderfly-hoodie",
    sku: "BC-HF-019",
    name: "Enjoy Budderfly Hoodie",
    subtitle: "Script Hoodie \xB7 XS\u20133XL",
    category: "hoodies-fleece",
    season: "fall-winter",
    seasonLabel: "Hoodies & Fleece",
    toneFamily: "espresso-onyx",
    price: 65,
    giftGroups: ["the-collector", "for-anybody"],
    description: "A clean hoodie with our design up front. Made to order and easy to live in.",
    seoDescription: "Enjoy Budderfly Hoodie by Budderfly Collection. Script pullover hoodie in Black or Army Green, made to order on Etsy in sizes XS to 3XL. Take a look.",
    fabricSpec: "See Etsy listing for exact fleece blend and care details",
    materialNote: "Offered in Black and Army Green only. Sizes XS through 3XL.",
    colors: c("Black", "Army Green"),
    sizes: SIZES_XS_3XL,
    images: [
      opt("budderfly-cursive-hoodie", "Black male model leaning on a balcony railing wearing the black Enjoy Budderfly Hoodie", "center 14%"),
      ext("https://images.printify.com/mockup/6b296329bc23082e1b0d2478/68028/99231/enjoy-budderfly-hoodie-vintage-script-pullover-quiet-luxury-botanical-sweatshirt-gift-for-nature-lovers.jpg?camera_label=front", "Enjoy Budderfly Hoodie in Army Green \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "Black": ext("https://images.printify.com/mockup/6b296329bc23082e1b0d2478/62261/99231/enjoy-budderfly-hoodie-vintage-script-pullover-quiet-luxury-botanical-sweatshirt-gift-for-nature-lovers.jpg?camera_label=front", "Enjoy Budderfly Hoodie in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Army Green": ext("https://images.printify.com/mockup/6b296329bc23082e1b0d2478/68028/99231/enjoy-budderfly-hoodie-vintage-script-pullover-quiet-luxury-botanical-sweatshirt-gift-for-nature-lovers.jpg?camera_label=front", "Enjoy Budderfly Hoodie in Army Green \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["enjoy-budderfly-script-tee", "classic-cuffed-beanie"]
  }),
  p({
    slug: "golden-hour-pullover",
    sku: "BC-HF-020",
    name: "Golden Hour Pullover",
    subtitle: "Pullover Fleece \xB7 S\u20133XL",
    category: "hoodies-fleece",
    season: "fall-winter",
    seasonLabel: "Hoodies & Fleece",
    toneFamily: "sand-camel",
    price: 75,
    giftGroups: ["for-anybody", "the-collector"],
    description: "A clean hoodie with our design up front. Made to order and easy to live in.",
    seoDescription: "Golden Hour Pullover by Budderfly Collection. Warm pullover hoodie in five colors, made to order on Etsy in sizes S through 3XL. Take a look.",
    fabricSpec: "See Etsy listing for exact fleece blend and weight",
    materialNote: "Offered in Butter, White, Pepper, Light Green, and Watermelon. Sizes S\u20133XL.",
    colors: c("Butter", "White", "Pepper", "Light Green", "Watermelon"),
    sizes: TEE_SIZES_S_3XL,
    images: [jpg("eric-supplied-dial-sweatshirt.jpg", "Golden Hour Pullover \u2014 professional campaign mockup"), ext("https://images.printify.com/mockup/6b29d3ecc84bbe206f0467d0/96846/99007/golden-hour-pullover-heavyweight-fleece-sweatshirt-quiet-luxury-organic-sweater-minimalist-plant-apparel-heritage-sweatshirt.jpg?camera_label=front", "Golden Hour Pullover in Butter \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Butter": ext("https://images.printify.com/mockup/6b29d3ecc84bbe206f0467d0/96846/99007/golden-hour-pullover-heavyweight-fleece-sweatshirt-quiet-luxury-organic-sweater-minimalist-plant-apparel-heritage-sweatshirt.jpg?camera_label=front", "Golden Hour Pullover in Butter \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6b29d3ecc84bbe206f0467d0/96921/99007/golden-hour-pullover-heavyweight-fleece-sweatshirt-quiet-luxury-organic-sweater-minimalist-plant-apparel-heritage-sweatshirt.jpg?camera_label=front", "Golden Hour Pullover in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Pepper": ext("https://images.printify.com/mockup/6b29d3ecc84bbe206f0467d0/96896/99007/golden-hour-pullover-heavyweight-fleece-sweatshirt-quiet-luxury-organic-sweater-minimalist-plant-apparel-heritage-sweatshirt.jpg?camera_label=front", "Golden Hour Pullover in Pepper \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Light Green": ext("https://images.printify.com/mockup/6b29d3ecc84bbe206f0467d0/96886/99007/golden-hour-pullover-heavyweight-fleece-sweatshirt-quiet-luxury-organic-sweater-minimalist-plant-apparel-heritage-sweatshirt.jpg?camera_label=front", "Golden Hour Pullover in Light Green \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Watermelon": ext("https://images.printify.com/mockup/6b29d3ecc84bbe206f0467d0/96916/99007/golden-hour-pullover-heavyweight-fleece-sweatshirt-quiet-luxury-organic-sweater-minimalist-plant-apparel-heritage-sweatshirt.jpg?camera_label=front", "Golden Hour Pullover in Watermelon \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["golden-hour-botanical-tee", "two-tone-baseball-cap"]
  }),
  p({
    slug: "heavyweight-jogger-pants",
    sku: "BC-HF-021",
    name: "Heavyweight Jogger Pants \u2014 Embroidered Leaf",
    subtitle: "Heavyweight Joggers \xB7 Embroidered",
    category: "hoodies-fleece",
    season: "year-round",
    seasonLabel: "Hoodies & Fleece",
    toneFamily: "sand-camel",
    price: 75,
    tag: "Embroidered",
    giftGroups: ["for-anybody"],
    description: "Heavyweight joggers with the small embroidered leaf. Built for real days.",
    seoDescription: "Heavyweight Jogger Pants with a small embroidered leaf by Budderfly Collection. Built for real days and made to order on Etsy. Take a look.",
    fabricSpec: "Heavyweight fleece with embroidered green leaf; see Etsy listing for color options",
    materialNote: "Embroidered leaf detail. See Etsy listing for current colors and sizes.",
    colors: c("Black", "Heather Grey", "Natural Raw"),
    sizes: ["See Etsy listing"],
    fitNote: "See Etsy listing for current sizes and colors. Between sizes? Size up for a relaxed fit.",
    images: [ext("https://files.cdn.printful.com/files/1c0/1c0f4dd6874215f5f93012c397905a8e_preview.png", "Heavyweight Jogger Pants \u2014 Embroidered Leaf in Black \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Black": ext("https://files.cdn.printful.com/files/1c0/1c0f4dd6874215f5f93012c397905a8e_preview.png", "Heavyweight Jogger Pants \u2014 Embroidered Leaf in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Grey": ext("https://files.cdn.printful.com/files/bd5/bd5bd9f1985342065d65bed016df565e_preview.png", "Heavyweight Jogger Pants \u2014 Embroidered Leaf in Heather Grey \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Natural Raw": ext("https://files.cdn.printful.com/files/abc/abc487f714dab968925d3a675e729cda_preview.png", "Heavyweight Jogger Pants \u2014 Embroidered Leaf in Natural Raw \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["organic-zip-hoodie", "organic-cotton-hoodie"]
  }),
  p({
    slug: "organic-cotton-hoodie",
    sku: "BC-HF-022",
    name: "Organic Cotton Hoodie",
    subtitle: "Organic Cotton \xB7 Mineral Dye",
    category: "hoodies-fleece",
    season: "fall-winter",
    seasonLabel: "Organic Cotton",
    toneFamily: "sand-camel",
    price: 75,
    isOrganic: true,
    tag: "Organic Cotton",
    giftGroups: ["for-anybody", "the-plant-manager"],
    description: "A clean hoodie with our design up front. Made to order and easy to live in.",
    seoDescription: "Organic Cotton Hoodie by Budderfly Collection. Mineral-dyed organic cotton in four earth tones, made to order on Etsy in sizes XS to 4XL. Take a look.",
    fabricSpec: "Organic cotton (mineral-dyed finish)",
    materialNote: "Organic cotton. Offered in Driftwood Grey, Golden Wheat, Lichen Green, and Saltwater Blue.",
    colors: c("Driftwood Grey", "Golden Wheat", "Lichen Green", "Saltwater Blue"),
    sizes: SIZES_XS_4XL,
    images: [
      ext("https://images.printify.com/mockup/6add86e6268f6fa1c3037439/167920/172634/organic-cotton-cannabis-hoodie-mineral-dye-botanical-sweatshirt-quiet-luxury-weed-hoodie-minimalist-eco-pullover-homegrown-couture.jpg?camera_label=front", "Organic Cotton Hoodie in Lichen Green \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "Driftwood Grey": ext("https://images.printify.com/mockup/6add86e6268f6fa1c3037439/167921/172634/organic-cotton-cannabis-hoodie-mineral-dye-botanical-sweatshirt-quiet-luxury-weed-hoodie-minimalist-eco-pullover-homegrown-couture.jpg?camera_label=front", "Organic Cotton Hoodie in Driftwood Grey \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Golden Wheat": ext("https://images.printify.com/mockup/6add86e6268f6fa1c3037439/167923/172634/organic-cotton-cannabis-hoodie-mineral-dye-botanical-sweatshirt-quiet-luxury-weed-hoodie-minimalist-eco-pullover-homegrown-couture.jpg?camera_label=front", "Organic Cotton Hoodie in Golden Wheat \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Lichen Green": ext("https://images.printify.com/mockup/6add86e6268f6fa1c3037439/167920/172634/organic-cotton-cannabis-hoodie-mineral-dye-botanical-sweatshirt-quiet-luxury-weed-hoodie-minimalist-eco-pullover-homegrown-couture.jpg?camera_label=front", "Organic Cotton Hoodie in Lichen Green \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Saltwater Blue": ext("https://images.printify.com/mockup/6add86e6268f6fa1c3037439/167918/172634/organic-cotton-cannabis-hoodie-mineral-dye-botanical-sweatshirt-quiet-luxury-weed-hoodie-minimalist-eco-pullover-homegrown-couture.jpg?camera_label=front", "Organic Cotton Hoodie in Saltwater Blue \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["organic-cotton-t-shirt", "embroidered-leaf-bucket-hat"]
  }),
  p({
    slug: "organic-zip-hoodie",
    sku: "BC-HF-023",
    name: "Organic Zip Hoodie \u2014 Embroidered Leaf",
    subtitle: "Organic Cotton \xB7 Embroidered Zip-Up",
    category: "hoodies-fleece",
    season: "fall-winter",
    seasonLabel: "Organic Cotton",
    toneFamily: "forest-sage",
    price: 90,
    isOrganic: true,
    tag: "Organic Cotton",
    giftGroups: ["for-anybody", "the-plant-manager"],
    description: "A zip hoodie with the small embroidered leaf. Clean, warm, and easy to layer.",
    seoDescription: "Organic Zip Hoodie with a small embroidered leaf by Budderfly Collection. Clean, warm, easy to layer, and made to order on Etsy. Take a look.",
    fabricSpec: "Organic cotton zip hoodie with embroidered green leaf",
    materialNote: "Organic cotton with embroidered leaf. See Etsy listing for current colors and sizes.",
    colors: c("Khaki Green", "Black", "French Navy", "Heather Grey", "Natural Raw"),
    sizes: ["See Etsy listing"],
    fitNote: "See Etsy listing for current sizes and colors. Between sizes? Size up for a relaxed fit.",
    images: [ext("https://files.cdn.printful.com/files/3a7/3a75281c534fb43a56efa03002f685e7_preview.png", "Organic Zip Hoodie \u2014 Embroidered Leaf in Khaki Green \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Khaki Green": ext("https://files.cdn.printful.com/files/3a7/3a75281c534fb43a56efa03002f685e7_preview.png", "Organic Zip Hoodie \u2014 Embroidered Leaf in Khaki Green \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Black": ext("https://files.cdn.printful.com/files/901/901bc96ce135ed7c747cbac8b166a976_preview.png", "Organic Zip Hoodie \u2014 Embroidered Leaf in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "French Navy": ext("https://files.cdn.printful.com/files/76c/76c1a09a24c2d6a8ccb8c0a1ce8f4621_preview.png", "Organic Zip Hoodie \u2014 Embroidered Leaf in French Navy \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Grey": ext("https://files.cdn.printful.com/files/1dd/1dd7d6adfeccb13392ddc5bc7f705450_preview.png", "Organic Zip Hoodie \u2014 Embroidered Leaf in Heather Grey \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Natural Raw": ext("https://files.cdn.printful.com/files/ea3/ea3468ede82eb25a067fab0138c870be_preview.png", "Organic Zip Hoodie \u2014 Embroidered Leaf in Natural Raw \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["heavyweight-jogger-pants", "plant-manager-tee"]
  }),
  p({
    slug: "surreal-smoke-chimp-hoodie",
    sku: "BC-HF-024",
    name: "Surreal Smoke Chimp Hoodie",
    subtitle: "Sanctuary Series \xB7 XS\u20133XL",
    category: "sanctuary",
    season: "fall-winter",
    seasonLabel: "Sanctuary Series",
    toneFamily: "espresso-onyx",
    price: 65,
    giftGroups: ["the-collector"],
    description: "Sanctuary artwork in gray wash with the green leaf. Made to order, worn plainly.",
    seoDescription: "Surreal Smoke Chimp Hoodie by Budderfly Collection. Gray-wash chimp artwork with our green leaf, made to order on Etsy in Black or Heather Grey. Take a look.",
    fabricSpec: "See Etsy listing for exact fleece blend and care details",
    materialNote: "Offered in Black and Heather Grey only. Sizes XS through 3XL.",
    colors: c("Black", "Heather Grey"),
    sizes: SIZES_XS_3XL,
    images: [
      v2("sanctuary_chimp_hoodie_1797944630499.jpg", "Black male model on a coastal terrace wearing black Surreal Smoke Chimp Hoodie with unframed gray-wash chimp artwork and one green leaf", "center 14%"),
      ext("https://images.printify.com/mockup/6b2b5d685a000d0c0803f797/62261/99231/surreal-smoke-chimp-hoodie-botanical-ape-graphic-gray-sweatshirt-quiet-luxury-animal-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front", "Surreal Smoke Chimp Hoodie in Black \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "Black": ext("https://images.printify.com/mockup/6b2b5d685a000d0c0803f797/62261/99231/surreal-smoke-chimp-hoodie-botanical-ape-graphic-gray-sweatshirt-quiet-luxury-animal-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front", "Surreal Smoke Chimp Hoodie in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Grey": ext("https://images.printify.com/mockup/6b2b5d685a000d0c0803f797/62275/99231/surreal-smoke-chimp-hoodie-botanical-ape-graphic-gray-sweatshirt-quiet-luxury-animal-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front", "Surreal Smoke Chimp Hoodie in Heather Grey \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["surreal-smoke-hoodie", "classic-cuffed-beanie"]
  }),
  p({
    slug: "surreal-smoke-lion-hoodie",
    sku: "BC-HF-025",
    name: "Surreal Smoke Lion Hoodie",
    subtitle: "Sanctuary Series \xB7 XS\u20133XL",
    category: "sanctuary",
    season: "fall-winter",
    seasonLabel: "Sanctuary Series",
    toneFamily: "espresso-onyx",
    price: 65,
    giftGroups: ["the-collector"],
    description: "Sanctuary artwork in gray wash with the green leaf. Made to order, worn plainly.",
    seoDescription: "Surreal Smoke Lion Hoodie by Budderfly Collection. Gray-wash lion artwork with our green leaf, made to order on Etsy in Black or Heather Grey. Take a look.",
    fabricSpec: "See Etsy listing for exact fleece blend and care details",
    materialNote: "Offered in Black and Heather Grey only. Sizes XS through 3XL.",
    colors: c("Black", "Heather Grey"),
    sizes: SIZES_XS_3XL,
    images: [
      ext("https://images.printify.com/mockup/6b2b588c5a000d0c0803f3c4/62261/99231/surreal-smoke-lion-hoodie-botanical-lion-graphic-blk-sweatshirt-quiet-luxury-animal-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front", "Surreal Smoke Lion Hoodie in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b588c5a000d0c0803f3c4/62275/99231/surreal-smoke-lion-hoodie-botanical-lion-graphic-blk-sweatshirt-quiet-luxury-animal-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front", "Surreal Smoke Lion Hoodie in Heather Grey \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "Black": ext("https://images.printify.com/mockup/6b2b588c5a000d0c0803f3c4/62261/99231/surreal-smoke-lion-hoodie-botanical-lion-graphic-blk-sweatshirt-quiet-luxury-animal-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front", "Surreal Smoke Lion Hoodie in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Grey": ext("https://images.printify.com/mockup/6b2b588c5a000d0c0803f3c4/62275/99231/surreal-smoke-lion-hoodie-botanical-lion-graphic-blk-sweatshirt-quiet-luxury-animal-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front", "Surreal Smoke Lion Hoodie in Heather Grey \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["surreal-smoke-hoodie", "surreal-smoke-panther-hoodie"]
  }),
  p({
    slug: "surreal-smoke-panther-hoodie",
    sku: "BC-HF-026",
    name: "Surreal Smoke Panther Hoodie",
    subtitle: "Sanctuary Series \xB7 XS\u20133XL",
    category: "sanctuary",
    season: "fall-winter",
    seasonLabel: "Sanctuary Series",
    toneFamily: "espresso-onyx",
    price: 65,
    giftGroups: ["the-collector"],
    description: "Sanctuary artwork in gray wash with the green leaf. Made to order, worn plainly.",
    seoDescription: "Surreal Smoke Panther Hoodie by Budderfly Collection. Gray-wash panther artwork with our green leaf, made to order on Etsy in Black or Heather Grey. Take a look.",
    fabricSpec: "See Etsy listing for exact fleece blend and care details",
    materialNote: "Offered in Black and Heather Grey only. Sizes XS through 3XL.",
    colors: c("Black", "Heather Grey"),
    sizes: SIZES_XS_3XL,
    images: [
      ext("https://images.printify.com/mockup/6b2b55e9f9de63237b0de61f/62261/99231/surreal-smoke-panther-hoodie-botanical-gry-cat-graphic-sweatshirt-quiet-luxury-animal-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front", "Surreal Smoke Panther Hoodie in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b55e9f9de63237b0de61f/62275/99231/surreal-smoke-panther-hoodie-botanical-gry-cat-graphic-sweatshirt-quiet-luxury-animal-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front", "Surreal Smoke Panther Hoodie in Heather Grey \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "Black": ext("https://images.printify.com/mockup/6b2b55e9f9de63237b0de61f/62261/99231/surreal-smoke-panther-hoodie-botanical-gry-cat-graphic-sweatshirt-quiet-luxury-animal-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front", "Surreal Smoke Panther Hoodie in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Grey": ext("https://images.printify.com/mockup/6b2b55e9f9de63237b0de61f/62275/99231/surreal-smoke-panther-hoodie-botanical-gry-cat-graphic-sweatshirt-quiet-luxury-animal-pullover-elevated-stoner-apparel-homegrown-couture.jpg?camera_label=front", "Surreal Smoke Panther Hoodie in Heather Grey \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["surreal-smoke-hoodie", "classic-cuffed-beanie"]
  }),
  // =========================================================
  // 3. POLO & STAPLES (1 live Etsy listing — NO green polo!)
  // =========================================================
  p({
    slug: "embroidered-leaf-polo",
    sku: "BC-PS-028",
    name: "Embroidered Leaf Polo",
    subtitle: "Classic Fit \xB7 Core Piece",
    category: "polo-staples",
    season: "spring-summer",
    seasonLabel: "Polo & Staples",
    toneFamily: "forest-sage",
    price: 65,
    tag: "Core Piece",
    isInauguralCore: true,
    fitLabel: MENS_CLASSIC_FIT,
    fitNote: "Classic fit, worn by anybody. Between sizes? Size up for a relaxed fit.",
    giftGroups: ["the-plant-manager", "the-host", "for-anybody"],
    description: "A classic polo with one small embroidered leaf on the chest. That is the point.",
    seoDescription: "Embroidered Leaf Polo shirt by Budderfly Collection. Classic fit, worn by anybody, with one small stitched green leaf. Made to order on Etsy. Take a look.",
    fabricSpec: "Embroidered green leaf on chest; see Etsy listing for exact polo fabric",
    materialNote: "Embroidered chest leaf. Offered in Black, Navy, Steel Grey, Stone, White, Red, and Cool Grey.",
    colors: c("Stone", "Navy", "Black", "Steel Grey", "White", "Red", "Cool Grey"),
    sizes: TEE_SIZES_S_3XL,
    images: [
      v2("editorial_polo_navy_1797943869677.jpg", "Black male model on a coastal bluff wearing deep navy Embroidered Leaf Polo with one small green leaf on the chest", "center 14%"),
      ext("https://images.printify.com/mockup/6a97bf245100c415920d875c/118288/109526/embroidered-leaf-polo-botanical-crest-pique-tennis-shirt-quiet-luxury-preppy-tennis-gift.jpg?camera_label=front", "Embroidered Leaf Polo in Stone \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "Stone": ext("https://images.printify.com/mockup/6a97bf245100c415920d875c/118288/109526/embroidered-leaf-polo-botanical-crest-pique-tennis-shirt-quiet-luxury-preppy-tennis-gift.jpg?camera_label=front", "Embroidered Leaf Polo in Stone \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Navy": ext("https://images.printify.com/mockup/6a97bf245100c415920d875c/118285/109526/embroidered-leaf-polo-botanical-crest-pique-tennis-shirt-quiet-luxury-preppy-tennis-gift.jpg?camera_label=front", "Embroidered Leaf Polo in Navy \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Black": ext("https://images.printify.com/mockup/6a97bf245100c415920d875c/118284/109526/embroidered-leaf-polo-botanical-crest-pique-tennis-shirt-quiet-luxury-preppy-tennis-gift.jpg?camera_label=front", "Embroidered Leaf Polo in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Steel Grey": ext("https://images.printify.com/mockup/6a97bf245100c415920d875c/118287/109526/embroidered-leaf-polo-botanical-crest-pique-tennis-shirt-quiet-luxury-preppy-tennis-gift.jpg?camera_label=front", "Embroidered Leaf Polo in Steel Grey \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6a97bf245100c415920d875c/118289/109526/embroidered-leaf-polo-botanical-crest-pique-tennis-shirt-quiet-luxury-preppy-tennis-gift.jpg?camera_label=front", "Embroidered Leaf Polo in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Red": ext("https://images.printify.com/mockup/6a97bf245100c415920d875c/118286/109526/embroidered-leaf-polo-botanical-crest-pique-tennis-shirt-quiet-luxury-preppy-tennis-gift.jpg?camera_label=front", "Embroidered Leaf Polo in Red \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Cool Grey": ext("https://images.printify.com/mockup/6a97bf245100c415920d875c/118322/109526/embroidered-leaf-polo-botanical-crest-pique-tennis-shirt-quiet-luxury-preppy-tennis-gift.jpg?camera_label=front", "Embroidered Leaf Polo in Cool Grey \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["embroidered-leaf-classic-dad-hat", "embroidered-leaf-quarter-zip-pullover"],
    stylingNote: "Tuck into pleated chinos or wear untucked over dark denim."
  }),
  p({
    slug: "embroidered-leaf-button-down-shirt",
    sku: "BC-PS-029",
    name: "Embroidered Leaf Button-Down Shirt",
    subtitle: "Long Sleeve \xB7 Core Piece",
    category: "polo-staples",
    season: "year-round",
    seasonLabel: "Polo & Staples",
    toneFamily: "sand-camel",
    price: 75,
    tag: "Core Piece",
    fitLabel: MENS_CLASSIC_FIT,
    fitNote: "Classic fit, worn by anybody. Between sizes? Size up for a relaxed fit.",
    giftGroups: ["the-plant-manager", "the-host", "for-anybody"],
    description: "A clean long sleeve button-down with one small embroidered leaf just above the chest pocket. Real thread, not a print.",
    seoDescription: "Embroidered Leaf Button-Down Shirt by Budderfly Collection. Classic long sleeve shirt with one small stitched green leaf above the pocket. Made to order on Etsy. Take a look.",
    fabricSpec: "Embroidered green leaf above the left chest pocket; 55% cotton / 45% polyester easy-care fabric",
    materialNote: "Embroidered chest leaf. Offered in Stone, White/Light Stone, Navy/Light Stone, Black/Light Stone, Light Blue/Light Stone, Steel Grey/Light Stone, Burgundy/Light Stone, and Purple/Light Stone. Most colors run XS through 6XL; Stone runs S through 3XL.",
    colors: c("Stone", "White/Light Stone", "Navy/Light Stone", "Black/Light Stone", "Light Blue/Light Stone", "Steel Grey/Light Stone", "Burgundy/Light Stone", "Purple/Light Stone"),
    sizes: SIZES_XS_6XL,
    images: [
      jpg("polo-button-down-editorial.jpg", "Embroidered Leaf Button-Down Shirt in White \u2014 Black model on a stone terrace, small green leaf embroidered above the chest pocket"),
      ext("https://images.printify.com/mockup/6b2ace09aefb9ea93a07f989/121477/110510/embroidered-leaf-button-down-shirt-mens-long-sleeve-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Button-Down Shirt in Stone \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2ace09aefb9ea93a07f989/121481/110510/embroidered-leaf-button-down-shirt-mens-long-sleeve-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Button-Down Shirt in White/Light Stone \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "Stone": ext("https://images.printify.com/mockup/6b2ace09aefb9ea93a07f989/121477/110510/embroidered-leaf-button-down-shirt-mens-long-sleeve-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Button-Down Shirt in Stone \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White/Light Stone": ext("https://images.printify.com/mockup/6b2ace09aefb9ea93a07f989/121481/110510/embroidered-leaf-button-down-shirt-mens-long-sleeve-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Button-Down Shirt in White/Light Stone \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Navy/Light Stone": ext("https://images.printify.com/mockup/6b2ace09aefb9ea93a07f989/121472/110510/embroidered-leaf-button-down-shirt-mens-long-sleeve-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Button-Down Shirt in Navy/Light Stone \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Black/Light Stone": ext("https://images.printify.com/mockup/6b2ace09aefb9ea93a07f989/121465/110510/embroidered-leaf-button-down-shirt-mens-long-sleeve-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Button-Down Shirt in Black/Light Stone \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Light Blue/Light Stone": ext("https://images.printify.com/mockup/6b2ace09aefb9ea93a07f989/121470/110510/embroidered-leaf-button-down-shirt-mens-long-sleeve-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Button-Down Shirt in Light Blue/Light Stone \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Steel Grey/Light Stone": ext("https://images.printify.com/mockup/6b2ace09aefb9ea93a07f989/121476/110510/embroidered-leaf-button-down-shirt-mens-long-sleeve-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Button-Down Shirt in Steel Grey/Light Stone \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Burgundy/Light Stone": ext("https://images.printify.com/mockup/6b2ace09aefb9ea93a07f989/121466/110510/embroidered-leaf-button-down-shirt-mens-long-sleeve-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Button-Down Shirt in Burgundy/Light Stone \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Purple/Light Stone": ext("https://images.printify.com/mockup/6b2ace09aefb9ea93a07f989/121473/110510/embroidered-leaf-button-down-shirt-mens-long-sleeve-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Button-Down Shirt in Purple/Light Stone \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["embroidered-leaf-polo", "embroidered-leaf-quarter-zip-pullover", "embroidered-leaf-classic-dad-hat"],
    stylingNote: "Button it up with chinos, or leave it open over a tee."
  }),
  // =========================================================
  // 4. JACKETS & LAYERS (3 live Etsy listings)
  // =========================================================
  p({
    slug: "embroidered-leaf-duck-cloth-work-jacket",
    sku: "BC-JL-029",
    name: "Embroidered Leaf Duck Cloth Work Jacket",
    subtitle: "Cotton Duck Cloth \xB7 XS\u20136XL",
    category: "jackets-layers",
    season: "fall-winter",
    seasonLabel: "Jackets & Layers",
    toneFamily: "espresso-onyx",
    price: 150,
    tag: "Embroidered",
    giftGroups: ["the-collector", "for-anybody"],
    description: "A sturdy duck cloth work jacket with the leaf embroidered at the chest. Built for real days.",
    seoDescription: "Embroidered Leaf Duck Cloth Work Jacket by Budderfly Collection. Cotton duck cloth with a stitched chest leaf, sizes XS to 6XL on Etsy. Take a look.",
    fabricSpec: "Cotton duck cloth (not organic) with embroidered green leaf on chest",
    materialNote: "Cotton duck cloth \u2014 NOT organic. Embroidered leaf at chest. Sizes XS through 6XL.",
    colors: c("Black", "Charcoal", "Duck Brown", "Navy"),
    sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL", "6XL"],
    images: [
      v2("v2_duck_jacket_1797919290570.jpg", "Black man wearing duck brown Embroidered Leaf Duck Cloth Work Jacket with small green leaf on chest", "center 18%"),
      ext("https://images.printify.com/mockup/6b2a0b34ba5711e038031bb4/121887/110573/embroidered-leaf-duck-cloth-work-jacket-cotton-canvas-chore-jacket-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Duck Cloth Work Jacket in Duck Brown \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "Black": ext("https://images.printify.com/mockup/6b2a0b34ba5711e038031bb4/121885/110573/embroidered-leaf-duck-cloth-work-jacket-cotton-canvas-chore-jacket-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Duck Cloth Work Jacket in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Charcoal": ext("https://images.printify.com/mockup/6b2a0b34ba5711e038031bb4/121886/110573/embroidered-leaf-duck-cloth-work-jacket-cotton-canvas-chore-jacket-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Duck Cloth Work Jacket in Charcoal \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Duck Brown": ext("https://images.printify.com/mockup/6b2a0b34ba5711e038031bb4/121887/110573/embroidered-leaf-duck-cloth-work-jacket-cotton-canvas-chore-jacket-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Duck Cloth Work Jacket in Duck Brown \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Navy": ext("https://images.printify.com/mockup/6b2a0b34ba5711e038031bb4/121888/110573/embroidered-leaf-duck-cloth-work-jacket-cotton-canvas-chore-jacket-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Duck Cloth Work Jacket in Navy \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["plant-manager-tee", "classic-cuffed-beanie"],
    stylingNote: "Layer over a Plant Manager Tee or hoodie when the temperature drops."
  }),
  p({
    slug: "embroidered-leaf-quarter-zip-pullover",
    sku: "BC-JL-030",
    name: "Embroidered Leaf Quarter-Zip Pullover",
    subtitle: "Classic Fit \xB7 XS\u20134XL",
    category: "jackets-layers",
    season: "year-round",
    seasonLabel: "Jackets & Layers",
    toneFamily: "forest-sage",
    price: 85,
    tag: "Embroidered",
    fitLabel: MENS_CLASSIC_FIT,
    fitNote: "Classic fit, worn by anybody. Between sizes? Size up for a relaxed fit.",
    giftGroups: ["the-host", "for-anybody"],
    description: "A clean quarter-zip with one embroidered leaf at the chest. Classic fit, worn by anybody.",
    seoDescription: "Embroidered Leaf Quarter-Zip Pullover by Budderfly Collection. Classic fit, worn by anybody, with stitched green leaf in sizes XS to 4XL. Take a look.",
    fabricSpec: "Embroidered green leaf on chest; see Etsy listing for exact fabric blend",
    materialNote: "Embroidered chest leaf. Classic fit, worn by anybody. Offered in 8 colors, sizes XS\u20134XL.",
    colors: c(
      "Black",
      "Charcoal Grey Heather",
      "Forest Green",
      "True Navy",
      "True Navy Heather",
      "True Red",
      "White",
      "Charcoal Grey"
    ),
    sizes: SIZES_XS_4XL,
    images: [
      v2("editorial_quarter_zip_1797943871123.jpg", "Black male model on a coastal bluff wearing true navy Embroidered Leaf Quarter-Zip Pullover with small stitched green leaf on the chest", "center 14%"),
      ext("https://images.printify.com/mockup/6b29f53730c4c850520f1193/123754/126014/embroidered-leaf-quarter-zip-pullover-botanical-crest-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Quarter-Zip Pullover in Forest Green \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "Black": ext("https://images.printify.com/mockup/6b29f53730c4c850520f1193/123752/126014/embroidered-leaf-quarter-zip-pullover-botanical-crest-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Quarter-Zip Pullover in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Charcoal Grey Heather": ext("https://images.printify.com/mockup/6b29f53730c4c850520f1193/123753/126014/embroidered-leaf-quarter-zip-pullover-botanical-crest-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Quarter-Zip Pullover in Charcoal Grey Heather \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Forest Green": ext("https://images.printify.com/mockup/6b29f53730c4c850520f1193/123754/126014/embroidered-leaf-quarter-zip-pullover-botanical-crest-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Quarter-Zip Pullover in Forest Green \u2014 exact Budderfly Collection design as sold on Etsy"),
      "True Navy": ext("https://images.printify.com/mockup/6b29f53730c4c850520f1193/123756/126014/embroidered-leaf-quarter-zip-pullover-botanical-crest-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Quarter-Zip Pullover in True Navy \u2014 exact Budderfly Collection design as sold on Etsy"),
      "True Navy Heather": ext("https://images.printify.com/mockup/6b29f53730c4c850520f1193/123757/126014/embroidered-leaf-quarter-zip-pullover-botanical-crest-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Quarter-Zip Pullover in True Navy Heather \u2014 exact Budderfly Collection design as sold on Etsy"),
      "True Red": ext("https://images.printify.com/mockup/6b29f53730c4c850520f1193/123758/126014/embroidered-leaf-quarter-zip-pullover-botanical-crest-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Quarter-Zip Pullover in True Red \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6b29f53730c4c850520f1193/123761/126014/embroidered-leaf-quarter-zip-pullover-botanical-crest-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Quarter-Zip Pullover in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Charcoal Grey": ext("https://images.printify.com/mockup/6b29f53730c4c850520f1193/123805/126014/embroidered-leaf-quarter-zip-pullover-botanical-crest-heritage-prep-quiet-luxury-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Quarter-Zip Pullover in Charcoal Grey \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["embroidered-leaf-polo", "embroidered-leaf-classic-dad-hat"]
  }),
  p({
    slug: "embroidered-leaf-quilted-jacket",
    sku: "BC-JL-031",
    name: "Embroidered Leaf Quilted Jacket",
    subtitle: "Diamond-Quilt Full-Zip \xB7 XS\u20134XL",
    category: "jackets-layers",
    season: "fall-winter",
    seasonLabel: "Jackets & Layers",
    toneFamily: "espresso-onyx",
    price: 150,
    tag: "Embroidered",
    fitLabel: MENS_CLASSIC_FIT,
    fitNote: "Classic fit, worn by anybody. Between sizes? Size up for layering room.",
    giftGroups: ["the-collector", "for-anybody"],
    description: "Our evening layer. A diamond-quilted full-zip jacket with our green leaf embroidered on the left chest \u2014 real thread, not a print. Country-estate polish without trying too hard.",
    seoDescription: "Embroidered Leaf Quilted Jacket by Budderfly Collection. Diamond-quilted full-zip with a stitched chest leaf, in Deep Black or Townsend Green, sizes XS to 4XL on Etsy. Take a look.",
    fabricSpec: "100% nylon shell with a water-repellent finish; 100% polyester lining and insulation; leaf embroidered at left chest",
    materialNote: "Embroidered leaf \u2014 real thread, not a print. Offered in Deep Black and Townsend Green. Sizes XS\u20134XL.",
    colors: c("Deep Black", "Townsend Green"),
    sizes: SIZES_XS_4XL,
    images: [
      jpg("jackets-quilted-editorial.jpg", "Embroidered Leaf Quilted Jacket in Deep Black \u2014 Black model on an estate terrace at golden hour, small green leaf embroidered on the chest"),
      ext("https://images.printify.com/mockup/6b2ad3bfad8015ce61013298/121263/150972/embroidered-leaf-quilted-jacket-mens-full-zip-diamond-quilt-evening-layer-heritage-estate-style.jpg?camera_label=front", "Embroidered Leaf Quilted Jacket in Deep Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2ad3bfad8015ce61013298/121264/150972/embroidered-leaf-quilted-jacket-mens-full-zip-diamond-quilt-evening-layer-heritage-estate-style.jpg?camera_label=front", "Embroidered Leaf Quilted Jacket in Townsend Green \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "Deep Black": ext("https://images.printify.com/mockup/6b2ad3bfad8015ce61013298/121263/150972/embroidered-leaf-quilted-jacket-mens-full-zip-diamond-quilt-evening-layer-heritage-estate-style.jpg?camera_label=front", "Embroidered Leaf Quilted Jacket in Deep Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Townsend Green": ext("https://images.printify.com/mockup/6b2ad3bfad8015ce61013298/121264/150972/embroidered-leaf-quilted-jacket-mens-full-zip-diamond-quilt-evening-layer-heritage-estate-style.jpg?camera_label=front", "Embroidered Leaf Quilted Jacket in Townsend Green \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["embroidered-leaf-duck-cloth-work-jacket", "embroidered-leaf-quarter-zip-pullover"]
  }),
  // =========================================================
  // 5. HEADWEAR (7 live Etsy listings)
  // =========================================================
  p({
    slug: "embroidered-leaf-classic-dad-hat",
    sku: "BC-HW-031",
    name: "Embroidered Leaf Classic Dad Hat",
    subtitle: "Embroidered Cap \xB7 Core Piece",
    category: "headwear",
    season: "year-round",
    seasonLabel: "Headwear",
    toneFamily: "forest-sage",
    price: 40,
    tag: "Core Piece",
    isInauguralCore: true,
    sizes: ["One size"],
    fitLabel: "One size, adjustable",
    fitNote: "One size with adjustable strap.",
    giftGroups: ["for-anybody", "the-plant-manager", "the-collector"],
    description: "A clean dad hat with the small green leaf up front. Goes with everything we make.",
    seoDescription: "Embroidered Leaf Classic Dad Hat by Budderfly Collection. Stitched small green leaf across 11 colors, made to order on Etsy. A plant lover gift.",
    fabricSpec: "Embroidered green leaf; see Etsy listing for exact twill material",
    materialNote: "Embroidered front leaf. Offered in 11 colors, one size.",
    colors: c(
      "Black",
      "Khaki",
      "Navy",
      "Light Blue",
      "White",
      "Stone",
      "Green Camo",
      "Dark Grey",
      "Spruce",
      "Pink",
      "Cranberry"
    ),
    images: [
      v2("editorial_dad_hat_1797943873695.jpg", "Smiling Black male model on a coastal terrace wearing khaki Embroidered Leaf Classic Dad Hat with small stitched green leaf", "center 16%"),
      jpg("eric-supplied-dad-hat-greenhouse.jpg", "Embroidered Leaf Classic Dad Hat \u2014 professional campaign mockup"),
      ext("https://images.printify.com/mockup/6aee7072a19c6caea308a125/105375/102307/embroidered-leaf-classic-dad-hat-minimalist-botanical-baseball-cap-quiet-luxury-stoner-hat-discreet-cannabis-cap-budderfly-couture.jpg?camera_label=front", "Embroidered Leaf Classic Dad Hat in Khaki \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "Black": ext("https://images.printify.com/mockup/6aee7072a19c6caea308a125/105372/102307/embroidered-leaf-classic-dad-hat-minimalist-botanical-baseball-cap-quiet-luxury-stoner-hat-discreet-cannabis-cap-budderfly-couture.jpg?camera_label=front", "Embroidered Leaf Classic Dad Hat in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Khaki": ext("https://images.printify.com/mockup/6aee7072a19c6caea308a125/105375/102307/embroidered-leaf-classic-dad-hat-minimalist-botanical-baseball-cap-quiet-luxury-stoner-hat-discreet-cannabis-cap-budderfly-couture.jpg?camera_label=front", "Embroidered Leaf Classic Dad Hat in Khaki \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Navy": ext("https://images.printify.com/mockup/6aee7072a19c6caea308a125/105377/102307/embroidered-leaf-classic-dad-hat-minimalist-botanical-baseball-cap-quiet-luxury-stoner-hat-discreet-cannabis-cap-budderfly-couture.jpg?camera_label=front", "Embroidered Leaf Classic Dad Hat in Navy \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Light Blue": ext("https://images.printify.com/mockup/6aee7072a19c6caea308a125/105376/102307/embroidered-leaf-classic-dad-hat-minimalist-botanical-baseball-cap-quiet-luxury-stoner-hat-discreet-cannabis-cap-budderfly-couture.jpg?camera_label=front", "Embroidered Leaf Classic Dad Hat in Light Blue \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6aee7072a19c6caea308a125/105381/102307/embroidered-leaf-classic-dad-hat-minimalist-botanical-baseball-cap-quiet-luxury-stoner-hat-discreet-cannabis-cap-budderfly-couture.jpg?camera_label=front", "Embroidered Leaf Classic Dad Hat in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Stone": ext("https://images.printify.com/mockup/6aee7072a19c6caea308a125/105380/102307/embroidered-leaf-classic-dad-hat-minimalist-botanical-baseball-cap-quiet-luxury-stoner-hat-discreet-cannabis-cap-budderfly-couture.jpg?camera_label=front", "Embroidered Leaf Classic Dad Hat in Stone \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Green Camo": ext("https://images.printify.com/mockup/6aee7072a19c6caea308a125/105374/102307/embroidered-leaf-classic-dad-hat-minimalist-botanical-baseball-cap-quiet-luxury-stoner-hat-discreet-cannabis-cap-budderfly-couture.jpg?camera_label=front", "Embroidered Leaf Classic Dad Hat in Green Camo \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Dark Grey": ext("https://images.printify.com/mockup/6aee7072a19c6caea308a125/105373/102307/embroidered-leaf-classic-dad-hat-minimalist-botanical-baseball-cap-quiet-luxury-stoner-hat-discreet-cannabis-cap-budderfly-couture.jpg?camera_label=front", "Embroidered Leaf Classic Dad Hat in Dark Grey \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Spruce": ext("https://images.printify.com/mockup/6aee7072a19c6caea308a125/105379/102307/embroidered-leaf-classic-dad-hat-minimalist-botanical-baseball-cap-quiet-luxury-stoner-hat-discreet-cannabis-cap-budderfly-couture.jpg?camera_label=front", "Embroidered Leaf Classic Dad Hat in Spruce \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Pink": ext("https://images.printify.com/mockup/6aee7072a19c6caea308a125/105378/102307/embroidered-leaf-classic-dad-hat-minimalist-botanical-baseball-cap-quiet-luxury-stoner-hat-discreet-cannabis-cap-budderfly-couture.jpg?camera_label=front", "Embroidered Leaf Classic Dad Hat in Pink \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Cranberry": ext("https://images.printify.com/mockup/6aee7072a19c6caea308a125/117642/102307/embroidered-leaf-classic-dad-hat-minimalist-botanical-baseball-cap-quiet-luxury-stoner-hat-discreet-cannabis-cap-budderfly-couture.jpg?camera_label=front", "Embroidered Leaf Classic Dad Hat in Cranberry \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["plant-manager-tee", "embroidered-leaf-polo"]
  }),
  p({
    slug: "classic-cuffed-beanie",
    sku: "BC-HW-032",
    name: "Classic Cuffed Beanie",
    subtitle: "Embroidered Knit \xB7 One Size",
    category: "headwear",
    season: "fall-winter",
    seasonLabel: "Headwear",
    toneFamily: "espresso-onyx",
    price: 30,
    sizes: ["One size"],
    fitLabel: "One size, cuffed",
    fitNote: "One size cuffed knit.",
    giftGroups: ["for-anybody"],
    description: "Headwear with the small green leaf. Clean, classic, and ready every day.",
    seoDescription: "Classic Cuffed Beanie by Budderfly Collection. Embroidered green leaf on a cuffed knit beanie in six colors, made to order on Etsy. Take a look.",
    fabricSpec: "Embroidered green leaf; see Etsy listing for exact yarn blend",
    materialNote: "Embroidered leaf on cuff. Offered in Baby Pink, Black, Dark Grey, Olive, Royal, and Spruce.",
    colors: c("Baby Pink", "Black", "Dark Grey", "Olive", "Royal", "Spruce"),
    images: [
      ext("https://images.printify.com/mockup/6a97bc0f602dd54e1a0dd6fd/116426/109382/classic-cuffed-beanie-embroidered-cannabis-leaf-hat-botanical-winter-cap-quiet-luxury-streetwear-headwear.jpg?camera_label=front", "Classic Cuffed Beanie in Olive \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "Baby Pink": ext("https://images.printify.com/mockup/6a97bc0f602dd54e1a0dd6fd/116416/109382/classic-cuffed-beanie-embroidered-cannabis-leaf-hat-botanical-winter-cap-quiet-luxury-streetwear-headwear.jpg?camera_label=front", "Classic Cuffed Beanie in Baby Pink \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Black": ext("https://images.printify.com/mockup/6a97bc0f602dd54e1a0dd6fd/116417/109382/classic-cuffed-beanie-embroidered-cannabis-leaf-hat-botanical-winter-cap-quiet-luxury-streetwear-headwear.jpg?camera_label=front", "Classic Cuffed Beanie in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Dark Grey": ext("https://images.printify.com/mockup/6a97bc0f602dd54e1a0dd6fd/116421/109382/classic-cuffed-beanie-embroidered-cannabis-leaf-hat-botanical-winter-cap-quiet-luxury-streetwear-headwear.jpg?camera_label=front", "Classic Cuffed Beanie in Dark Grey \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Olive": ext("https://images.printify.com/mockup/6a97bc0f602dd54e1a0dd6fd/116426/109382/classic-cuffed-beanie-embroidered-cannabis-leaf-hat-botanical-winter-cap-quiet-luxury-streetwear-headwear.jpg?camera_label=front", "Classic Cuffed Beanie in Olive \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Royal": ext("https://images.printify.com/mockup/6a97bc0f602dd54e1a0dd6fd/116429/109382/classic-cuffed-beanie-embroidered-cannabis-leaf-hat-botanical-winter-cap-quiet-luxury-streetwear-headwear.jpg?camera_label=front", "Classic Cuffed Beanie in Royal \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Spruce": ext("https://images.printify.com/mockup/6a97bc0f602dd54e1a0dd6fd/116432/109382/classic-cuffed-beanie-embroidered-cannabis-leaf-hat-botanical-winter-cap-quiet-luxury-streetwear-headwear.jpg?camera_label=front", "Classic Cuffed Beanie in Spruce \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["enjoy-budderfly-hoodie", "embroidered-leaf-duck-cloth-work-jacket"]
  }),
  p({
    slug: "embroidered-leaf-bucket-hat",
    sku: "BC-HW-033",
    name: "Embroidered Leaf Bucket Hat \u2014 Organic Cotton",
    subtitle: "Organic Cotton \xB7 Embroidered",
    category: "headwear",
    season: "spring-summer",
    seasonLabel: "Organic Cotton",
    toneFamily: "sand-camel",
    price: 40,
    isOrganic: true,
    tag: "Organic Cotton",
    sizes: ["See Etsy listing"],
    fitLabel: "Bucket hat fit",
    fitNote: "See Etsy listing for current colors and sizing (black is not offered).",
    giftGroups: ["the-plant-manager", "for-anybody"],
    description: "An organic cotton bucket hat with the embroidered leaf. Shade, done simply.",
    seoDescription: "Embroidered Leaf Bucket Hat in organic cotton by Budderfly Collection. Simple shade with our stitched green leaf, made to order on Etsy. Take a look.",
    fabricSpec: "Organic cotton with embroidered green leaf",
    materialNote: "Organic cotton. Embroidered leaf. Black variant is not offered; see Etsy listing for current colors.",
    colors: c("Dill", "Slate Blue", "Stone", "Bio White"),
    images: [jpg("headwear-bucket-hat.jpg", "Embroidered Leaf Bucket Hat \u2014 Organic Cotton \u2014 professional campaign mockup"), ext("https://files.cdn.printful.com/files/96a/96aa46dd5d33750c942f8290fc203b38_preview.png", "Embroidered Leaf Bucket Hat \u2014 Organic Cotton in Dill \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Dill": ext("https://files.cdn.printful.com/files/96a/96aa46dd5d33750c942f8290fc203b38_preview.png", "Embroidered Leaf Bucket Hat \u2014 Organic Cotton in Dill \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Slate Blue": ext("https://files.cdn.printful.com/files/716/7166cda5c776bdd2c7f414ea7098cb07_preview.png", "Embroidered Leaf Bucket Hat \u2014 Organic Cotton in Slate Blue \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Stone": ext("https://files.cdn.printful.com/files/468/468d2093f322974131732d0e1ad580fd_preview.png", "Embroidered Leaf Bucket Hat \u2014 Organic Cotton in Stone \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Bio White": ext("https://files.cdn.printful.com/files/856/856143aba7ddbb7dea2cb0a46bc4cf81_preview.png", "Embroidered Leaf Bucket Hat \u2014 Organic Cotton in Bio White \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["organic-cotton-t-shirt", "retro-wave-botanical-tee"]
  }),
  p({
    slug: "embroidered-leaf-corduroy-hat",
    sku: "BC-HW-034",
    name: "Embroidered Leaf Corduroy Hat",
    subtitle: "Corduroy \xB7 Embroidered Leaf",
    category: "headwear",
    season: "year-round",
    seasonLabel: "Headwear",
    toneFamily: "sand-camel",
    price: 40,
    sizes: ["See Etsy listing"],
    fitLabel: "Adjustable corduroy cap",
    fitNote: "See Etsy listing for current colors.",
    giftGroups: ["for-anybody", "the-collector"],
    description: "A corduroy hat with the small embroidered leaf. Clean and classic.",
    seoDescription: "Embroidered Leaf Corduroy Hat by Budderfly Collection. Clean classic corduroy cap with a small stitched green leaf, made to order on Etsy. Take a look.",
    fabricSpec: "Corduroy cap with embroidered green leaf",
    materialNote: "Embroidered leaf. See Etsy listing for current colors.",
    colors: c("Camel", "Black", "Oxford Navy", "Dark Olive"),
    images: [jpg("headwear-corduroy-hat.jpg", "Embroidered Leaf Corduroy Hat \u2014 professional campaign mockup"), ext("https://files.cdn.printful.com/files/2ac/2ac3845b9ba83ae7d658ef3efd697fea_preview.png", "Embroidered Leaf Corduroy Hat in Camel \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Camel": ext("https://files.cdn.printful.com/files/1df/1df50db817dc660b644cb31b08541cd8_preview.png", "Embroidered Leaf Corduroy Hat in Camel \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Black": ext("https://files.cdn.printful.com/files/325/325769acc07faa6cfe1494fbb007047f_preview.png", "Embroidered Leaf Corduroy Hat in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Oxford Navy": ext("https://files.cdn.printful.com/files/15a/15a7cb1337e7476ca9f41a93316c2293_preview.png", "Embroidered Leaf Corduroy Hat in Oxford Navy \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Dark Olive": ext("https://files.cdn.printful.com/files/c9c/c9ca919c2f743714a17f49c0a4922525_preview.png", "Embroidered Leaf Corduroy Hat in Dark Olive \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["embroidered-leaf-polo", "embroidered-leaf-quarter-zip-pullover"]
  }),
  p({
    slug: "plant-based-trucker-cap",
    sku: "BC-HW-035",
    name: "Plant Based Trucker Cap",
    subtitle: "Mesh Back Cap \xB7 One Size",
    category: "headwear",
    season: "spring-summer",
    seasonLabel: "Headwear",
    toneFamily: "forest-sage",
    price: 30,
    sizes: ["One size"],
    fitLabel: "One size, adjustable",
    fitNote: "One size adjustable snap.",
    giftGroups: ["the-plant-manager", "for-anybody"],
    description: "Headwear with the small green leaf. Clean, classic, and ready every day.",
    seoDescription: "Plant Based Trucker Cap by Budderfly Collection. Clean everyday cap in eight colors, made to order on Etsy. An easy gardener gift. Take a look.",
    fabricSpec: "See Etsy listing for exact front panel and mesh specs",
    materialNote: "Offered in Black, Green, Pink, Blue, Dark Green, Dark Navy, Royal, and Red. One size.",
    colors: c("Black", "Green", "Pink", "Blue", "Dark Green", "Dark Navy", "Royal", "Red"),
    images: [ext("https://images.printify.com/mockup/6addc0c7961864b80104aa60/104275/110578/plant-based-trucker-cap-organic-cannabis-hat-botanical-mesh-snapback-sustainable-streetwear-headwear.jpg?camera_label=front", "Plant Based Trucker Cap in Dark Green \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Black": ext("https://images.printify.com/mockup/6addc0c7961864b80104aa60/84650/110578/plant-based-trucker-cap-organic-cannabis-hat-botanical-mesh-snapback-sustainable-streetwear-headwear.jpg?camera_label=front", "Plant Based Trucker Cap in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Green": ext("https://images.printify.com/mockup/6addc0c7961864b80104aa60/84651/110578/plant-based-trucker-cap-organic-cannabis-hat-botanical-mesh-snapback-sustainable-streetwear-headwear.jpg?camera_label=front", "Plant Based Trucker Cap in Green \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Pink": ext("https://images.printify.com/mockup/6addc0c7961864b80104aa60/84652/110578/plant-based-trucker-cap-organic-cannabis-hat-botanical-mesh-snapback-sustainable-streetwear-headwear.jpg?camera_label=front", "Plant Based Trucker Cap in Pink \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Blue": ext("https://images.printify.com/mockup/6addc0c7961864b80104aa60/84653/110578/plant-based-trucker-cap-organic-cannabis-hat-botanical-mesh-snapback-sustainable-streetwear-headwear.jpg?camera_label=front", "Plant Based Trucker Cap in Blue \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Dark Green": ext("https://images.printify.com/mockup/6addc0c7961864b80104aa60/104275/110578/plant-based-trucker-cap-organic-cannabis-hat-botanical-mesh-snapback-sustainable-streetwear-headwear.jpg?camera_label=front", "Plant Based Trucker Cap in Dark Green \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Dark Navy": ext("https://images.printify.com/mockup/6addc0c7961864b80104aa60/104276/110578/plant-based-trucker-cap-organic-cannabis-hat-botanical-mesh-snapback-sustainable-streetwear-headwear.jpg?camera_label=front", "Plant Based Trucker Cap in Dark Navy \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Royal": ext("https://images.printify.com/mockup/6addc0c7961864b80104aa60/104277/110578/plant-based-trucker-cap-organic-cannabis-hat-botanical-mesh-snapback-sustainable-streetwear-headwear.jpg?camera_label=front", "Plant Based Trucker Cap in Royal \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Red": ext("https://images.printify.com/mockup/6addc0c7961864b80104aa60/84653/110578/plant-based-trucker-cap-organic-cannabis-hat-botanical-mesh-snapback-sustainable-streetwear-headwear.jpg?camera_label=front", "Plant Based Trucker Cap in Red \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["plant-based-tee", "support-your-local-farmers-tee"]
  }),
  p({
    slug: "plant-manager-trucker-cap",
    sku: "BC-HW-036",
    name: "Plant Manager Trucker Cap",
    subtitle: "Mesh Back Cap \xB7 One Size",
    category: "headwear",
    season: "spring-summer",
    seasonLabel: "Headwear",
    toneFamily: "forest-sage",
    price: 30,
    sizes: ["One size"],
    fitLabel: "One size, adjustable",
    fitNote: "One size adjustable snap.",
    giftGroups: ["the-plant-manager", "for-anybody"],
    description: "Headwear with the small green leaf. Clean, classic, and ready every day.",
    seoDescription: "Plant Manager Trucker Cap by Budderfly Collection. Classic trucker hat in eight colors, made to order on Etsy. A great plant lover gift. Take a look.",
    fabricSpec: "See Etsy listing for exact front panel and mesh specs",
    materialNote: "Offered in Black, Green, Pink, Blue, Dark Green, Dark Navy, Royal, and Red. One size.",
    colors: c("Black", "Green", "Pink", "Blue", "Dark Green", "Dark Navy", "Royal", "Red"),
    images: [ext("https://images.printify.com/mockup/6af0b4355a7173e14f0abb60/104275/110578/plant-manager-trucker-cap-organic-cannabis-hat-botanical-mesh-snapback-sustainable-streetwear-headwear.jpg?camera_label=front", "Plant Manager Trucker Cap in Dark Green \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Black": ext("https://images.printify.com/mockup/6af0b4355a7173e14f0abb60/84650/110578/plant-manager-trucker-cap-organic-cannabis-hat-botanical-mesh-snapback-sustainable-streetwear-headwear.jpg?camera_label=front", "Plant Manager Trucker Cap in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Green": ext("https://images.printify.com/mockup/6af0b4355a7173e14f0abb60/84651/110578/plant-manager-trucker-cap-organic-cannabis-hat-botanical-mesh-snapback-sustainable-streetwear-headwear.jpg?camera_label=front", "Plant Manager Trucker Cap in Green \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Pink": ext("https://images.printify.com/mockup/6af0b4355a7173e14f0abb60/84652/110578/plant-manager-trucker-cap-organic-cannabis-hat-botanical-mesh-snapback-sustainable-streetwear-headwear.jpg?camera_label=front", "Plant Manager Trucker Cap in Pink \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Blue": ext("https://images.printify.com/mockup/6af0b4355a7173e14f0abb60/84653/110578/plant-manager-trucker-cap-organic-cannabis-hat-botanical-mesh-snapback-sustainable-streetwear-headwear.jpg?camera_label=front", "Plant Manager Trucker Cap in Blue \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Dark Green": ext("https://images.printify.com/mockup/6af0b4355a7173e14f0abb60/104275/110578/plant-manager-trucker-cap-organic-cannabis-hat-botanical-mesh-snapback-sustainable-streetwear-headwear.jpg?camera_label=front", "Plant Manager Trucker Cap in Dark Green \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Dark Navy": ext("https://images.printify.com/mockup/6af0b4355a7173e14f0abb60/104276/110578/plant-manager-trucker-cap-organic-cannabis-hat-botanical-mesh-snapback-sustainable-streetwear-headwear.jpg?camera_label=front", "Plant Manager Trucker Cap in Dark Navy \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Royal": ext("https://images.printify.com/mockup/6af0b4355a7173e14f0abb60/104277/110578/plant-manager-trucker-cap-organic-cannabis-hat-botanical-mesh-snapback-sustainable-streetwear-headwear.jpg?camera_label=front", "Plant Manager Trucker Cap in Royal \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Red": ext("https://images.printify.com/mockup/6af0b4355a7173e14f0abb60/84653/110578/plant-manager-trucker-cap-organic-cannabis-hat-botanical-mesh-snapback-sustainable-streetwear-headwear.jpg?camera_label=front", "Plant Manager Trucker Cap in Red \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["plant-manager-tee", "organic-cotton-apron"]
  }),
  p({
    slug: "two-tone-baseball-cap",
    sku: "BC-HW-037",
    name: "Two Tone Baseball Cap",
    subtitle: "Two-Tone Snapback \xB7 One Size",
    category: "headwear",
    season: "year-round",
    seasonLabel: "Headwear",
    toneFamily: "forest-sage",
    price: 40,
    sizes: ["One size"],
    fitLabel: "One size, adjustable",
    fitNote: "One size adjustable fit.",
    giftGroups: ["for-anybody"],
    description: "Headwear with the small green leaf. Clean, classic, and ready every day.",
    seoDescription: "Two Tone Baseball Cap by Budderfly Collection. Structured cap with our small green leaf, offered in six two-tone colorways on Etsy. Take a look.",
    fabricSpec: "See Etsy listing for exact cap material",
    materialNote: "Offered in Black / Natural, Forest / Walnut, Midnight / Light Grey, Natural / Army, Natural / Forest, and Natural / Walnut. One size.",
    colors: c("Black / Natural", "Forest / Walnut", "Midnight / Light Grey", "Natural / Army", "Natural / Forest", "Natural / Walnut"),
    images: [
      ext("https://images.printify.com/mockup/6a97b6ca2d69a74c0d0cd518/251806/142896/two-tone-baseball-cap-vintage-snapback-hat-minimalist-streetwear-headwear-cultivator-style-hat-retro-plant-dad-cap.jpg?camera_label=front", "Two Tone Baseball Cap in Natural / Forest \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "Black / Natural": ext("https://images.printify.com/mockup/6a97b6ca2d69a74c0d0cd518/251796/142896/two-tone-baseball-cap-vintage-snapback-hat-minimalist-streetwear-headwear-cultivator-style-hat-retro-plant-dad-cap.jpg?camera_label=front", "Two Tone Baseball Cap in Black / Natural \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Forest / Walnut": ext("https://images.printify.com/mockup/6a97b6ca2d69a74c0d0cd518/251797/142896/two-tone-baseball-cap-vintage-snapback-hat-minimalist-streetwear-headwear-cultivator-style-hat-retro-plant-dad-cap.jpg?camera_label=front", "Two Tone Baseball Cap in Forest / Walnut \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Midnight / Light Grey": ext("https://images.printify.com/mockup/6a97b6ca2d69a74c0d0cd518/251801/142896/two-tone-baseball-cap-vintage-snapback-hat-minimalist-streetwear-headwear-cultivator-style-hat-retro-plant-dad-cap.jpg?camera_label=front", "Two Tone Baseball Cap in Midnight / Light Grey \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Natural / Army": ext("https://images.printify.com/mockup/6a97b6ca2d69a74c0d0cd518/251802/142896/two-tone-baseball-cap-vintage-snapback-hat-minimalist-streetwear-headwear-cultivator-style-hat-retro-plant-dad-cap.jpg?camera_label=front", "Two Tone Baseball Cap in Natural / Army \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Natural / Forest": ext("https://images.printify.com/mockup/6a97b6ca2d69a74c0d0cd518/251806/142896/two-tone-baseball-cap-vintage-snapback-hat-minimalist-streetwear-headwear-cultivator-style-hat-retro-plant-dad-cap.jpg?camera_label=front", "Two Tone Baseball Cap in Natural / Forest \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Natural / Walnut": ext("https://images.printify.com/mockup/6a97b6ca2d69a74c0d0cd518/251809/142896/two-tone-baseball-cap-vintage-snapback-hat-minimalist-streetwear-headwear-cultivator-style-hat-retro-plant-dad-cap.jpg?camera_label=front", "Two Tone Baseball Cap in Natural / Walnut \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["embroidered-leaf-tee", "embroidered-leaf-polo"]
  }),
  // =========================================================
  // 6. HOME — BUDDERFLY AT HOME (12 live Etsy listings)
  // =========================================================
  p({
    slug: "canvas-wall-art-18x24",
    sku: "BC-HM-038",
    name: "Canvas Wall Art 18x24",
    subtitle: "Budderfly at Home \xB7 Wall Art",
    category: "home",
    season: "year-round",
    seasonLabel: "Budderfly at Home",
    toneFamily: "sand-camel",
    price: 60,
    sizes: ['18" \xD7 24" (0.75")'],
    fitLabel: "18\u2033 \xD7 24\u2033 vertical canvas",
    fitNote: "Vertical 18\u2033 \xD7 24\u2033 canvas, 0.75\u2033 depth, ready to hang.",
    giftGroups: ["housewarming", "the-collector"],
    description: "The leaf as a botanical study, centered on ivory and ready to hang.",
    seoDescription: "Canvas Wall Art 18x24 by Budderfly Collection. Vertical leaf print on ivory, 0.75 inch depth, ready to hang. Made to order on Etsy. Take a look.",
    fabricSpec: "Wrapped vertical canvas print, 18\u2033 \xD7 24\u2033, 0.75\u2033 depth",
    materialNote: "Made to order. Ready to hang.",
    colors: c("Ivory"),
    images: [jpg("home-canvas-wall-art.jpg", "Canvas Wall Art 18x24 \u2014 professional campaign mockup"), ext("https://images.printify.com/mockup/6b2a08cd9c2758e6e80ff53b/82232/53162/canvas-wall-art-18x24-botanical-leaf-study-stretched-canvas-ivory-estate-print-quiet-luxury-home-gift.jpg?camera_label=front", "Canvas Wall Art 18x24 in 18\u2033 x 24\u2033 (Vertical) / 0.75 in \u2014 exact Budderfly Collection design as sold on Etsy")],
    complementaryIds: ["leaf-throw-pillow-wheat-sand", "oakmoss-and-amber-candle"]
  }),
  p({
    slug: "the-painter-canvas-wall-art-24x24",
    sku: "BC-HM-046",
    name: "The Painter Canvas Wall Art 24x24",
    subtitle: "Budderfly at Home \xB7 Wall Art",
    category: "home",
    season: "year-round",
    seasonLabel: "Budderfly at Home",
    toneFamily: "sand-camel",
    price: 90,
    sizes: ['24" \xD7 24" (0.75")'],
    fitLabel: "24\u2033 \xD7 24\u2033 square canvas",
    fitNote: "Square 24\u2033 \xD7 24\u2033 canvas, 0.75\u2033 depth, ready to hang.",
    giftGroups: ["housewarming", "the-collector"],
    description: "A painter under a swirling night sky, cannabis leaves growing up around him. AI-inspired art, printed on canvas and ready to hang.",
    seoDescription: "The Painter Canvas Wall Art 24x24 by Budderfly Collection. Starry night painter portrait with cannabis leaves, square canvas, 0.75 inch depth, ready to hang. Made to order on Etsy. Take a look.",
    fabricSpec: "Wrapped square canvas print, 24\u2033 \xD7 24\u2033, 0.75\u2033 depth",
    materialNote: "Made to order. Ready to hang.",
    colors: c("Custom"),
    images: [jpg("home-painter-canvas-room.jpg", "The Painter Canvas Wall Art 24x24 \u2014 the Van Gogh-style portrait canvas hanging above a cognac leather sofa in a warm living room"), ext("https://images.printify.com/mockup/6b2ae0e24df75fab58028207/82239/53166/the-painter-canvas-wall-art-24x24-starry-night-portrait-cannabis-leaf-painting-stretched-canvas-ai-inspired-art.jpg?camera_label=front", "The Painter Canvas Wall Art 24x24 in 24\u2033 x 24\u2033 / 0.75 in \u2014 exact Budderfly Collection design as sold on Etsy"), ext("https://images.printify.com/mockup/6b2ae0e24df75fab58028207/82239/108143/the-painter-canvas-wall-art-24x24-starry-night-portrait-cannabis-leaf-painting-stretched-canvas-ai-inspired-art.jpg?camera_label=context-1", "The Painter Canvas Wall Art 24x24 hanging on a wall \u2014 exact Budderfly Collection design as sold on Etsy")],
    complementaryIds: ["canvas-wall-art-18x24", "oakmoss-and-amber-candle"]
  }),
  p({
    slug: "starry-night-canvas-wall-art-24x24",
    sku: "BC-HM-047",
    name: "Starry Night Canvas Wall Art 24x24",
    subtitle: "Budderfly at Home \xB7 Wall Art",
    category: "home",
    season: "year-round",
    seasonLabel: "Budderfly at Home",
    toneFamily: "sand-camel",
    price: 90,
    sizes: ['24" \xD7 24" (0.75")'],
    fitLabel: "24\u2033 \xD7 24\u2033 square canvas",
    fitNote: "Square 24\u2033 \xD7 24\u2033 canvas, 0.75\u2033 depth, ready to hang.",
    giftGroups: ["housewarming", "the-collector"],
    description: "A cannabis plant under a swirling starry sky, in bold blue, gold, and green. AI-inspired art, printed on canvas and ready to hang.",
    seoDescription: "Starry Night Canvas Wall Art 24x24 by Budderfly Collection. Cannabis plant under a swirling night sky, square canvas, 0.75 inch depth, ready to hang. Made to order on Etsy. Take a look.",
    fabricSpec: "Wrapped square canvas print, 24\u2033 \xD7 24\u2033, 0.75\u2033 depth",
    materialNote: "Made to order. Ready to hang.",
    colors: c("Custom"),
    images: [jpg("home-starry-night-canvas-room.jpg", "Starry Night Botanical Canvas Wall Art 24x24 \u2014 the starry-night cannabis canvas hanging in a forest-green reading corner"), ext(
      "https://images.printify.com/mockup/6b2ae05c7e9d6258f70ee7cc/82239/53166/starry-night-botanical-canvas-wall-art-24x24-cannabis-plant-painting-stretched-canvas-ai-inspired-art-home-gift.jpg?camera_label=front",
      "Starry Night Canvas Wall Art 24x24 in 24\u2033 x 24\u2033 / 0.75 in \u2014 exact Budderfly Collection design as sold on Etsy"
    ), ext(
      "https://images.printify.com/mockup/6b2ae05c7e9d6258f70ee7cc/82239/108143/starry-night-botanical-canvas-wall-art-24x24-cannabis-plant-painting-stretched-canvas-ai-inspired-art-home-gift.jpg?camera_label=context-1",
      "Starry Night Canvas Wall Art 24x24 hanging on a wall \u2014 exact Budderfly Collection design as sold on Etsy"
    )],
    complementaryIds: ["the-painter-canvas-wall-art-24x24", "canvas-wall-art-18x24"]
  }),
  p({
    slug: "leaf-throw-pillow-wheat-sand",
    sku: "BC-HM-039",
    name: "Leaf Throw Pillow \u2014 Wheat Sand Single Leaf Cushion 18x18",
    subtitle: "Budderfly at Home \xB7 18\xD718 Cushion",
    category: "home",
    season: "year-round",
    seasonLabel: "Budderfly at Home",
    toneFamily: "sand-camel",
    price: 40,
    sizes: ['18" \xD7 18"'],
    fitLabel: "18\xD718 in square cushion",
    fitNote: "Wheat/sand single leaf cushion. See Etsy listing for current options.",
    giftGroups: ["housewarming", "the-host"],
    description: "Wheat and sand, one leaf in the middle. Quiet on a sofa, chair, or bed.",
    seoDescription: "Leaf Throw Pillow in wheat sand (18x18) by Budderfly Collection. One centered green leaf for sofas, chairs, and beds. Order on Etsy. Take a look.",
    fabricSpec: "Printed single leaf cushion; see Etsy listing for exact cover and fill",
    materialNote: "Wheat/sand 18\xD718 cushion. Made to order.",
    colors: c("Wheat Sand"),
    images: [
      ext("https://files.cdn.printful.com/files/e8e/e8e50f9198f817ca0e467fdb9e023c8a_preview.png", "Leaf Throw Pillow \u2014 Wheat Sand Single Leaf Cushion 18x18 in wheat/sand single leaf \u2014 exact Budderfly Collection design as sold on Etsy"),
      v2("budderfly_home_clean_1797933888706.jpg", "Budderfly Collection at home \u2014 wheat leaf pillow, ivory throw and candle in a lived-in room")
    ],
    complementaryIds: ["lumbar-pillow", "sherpa-fleece-throw-blanket"]
  }),
  p({
    slug: "lumbar-pillow",
    sku: "BC-HM-040",
    name: "Lumbar Pillow",
    subtitle: "Budderfly at Home \xB7 20\u2033 \xD7 14\u2033",
    category: "home",
    season: "year-round",
    seasonLabel: "Budderfly at Home",
    toneFamily: "sand-camel",
    price: 40,
    sizes: ['20" \xD7 14"'],
    fitLabel: "20\u2033 \xD7 14\u2033 lumbar pillow",
    fitNote: "Single size: 20\u2033 \xD7 14\u2033.",
    giftGroups: ["housewarming", "the-host"],
    description: "Wheat and sand, one leaf in the middle. Quiet on a sofa, chair, or bed.",
    seoDescription: "Wheat sand Lumbar Pillow (20x14) by Budderfly Collection. One centered green leaf for calm living rooms and beds. Made to order on Etsy. Take a look.",
    fabricSpec: "Printed single leaf lumbar pillow; see Etsy listing for exact cover and fill",
    materialNote: "Made to order. Size: 20\u2033 \xD7 14\u2033.",
    colors: c("Wheat Sand"),
    images: [ext("https://images.printify.com/mockup/6b2a08be9833383d980cae1c/69371/8411/lumbar-pillow-wheat-sand-single-leaf-throw-pillow-20x14-botanical-accent-cushion-quiet-luxury-home-gift.jpg?camera_label=front", 'Lumbar Pillow in 20" \xD7 14" \u2014 exact Budderfly Collection design as sold on Etsy')],
    complementaryIds: ["leaf-throw-pillow-wheat-sand", "sherpa-fleece-throw-blanket"]
  }),
  p({
    slug: "oakmoss-and-amber-candle",
    sku: "BC-HM-041",
    name: "Oakmoss and Amber Candle",
    subtitle: "Budderfly at Home \xB7 11oz Frosted Glass",
    category: "home",
    season: "year-round",
    seasonLabel: "Budderfly at Home",
    toneFamily: "sand-camel",
    price: 40,
    tag: "Host Gift",
    sizes: ["11 oz"],
    fitLabel: "11oz frosted glass, wooden wick",
    fitNote: "Oakmoss and Amber scent, 11oz frosted glass jar with wooden wick.",
    giftGroups: ["the-host", "housewarming", "for-anybody"],
    description: "Oakmoss and amber in frosted glass, with a wooden wick. For the room where the day slows down.",
    seoDescription: "Oakmoss and Amber Candle by Budderfly Collection. 11oz frosted glass jar with wooden wick and clean green leaf label. Order on Etsy. Take a look.",
    fabricSpec: "11oz frosted glass candle with wooden wick and wood lid",
    materialNote: "Oakmoss and Amber scent. Frosted glass jar with wooden wick.",
    colors: c("Oakmoss and Amber"),
    images: [
      ext("https://images.printify.com/mockup/6b2a08cf15c0b9425506b99f/114654/108755/oakmoss-and-amber-candle-frosted-glass-wooden-wick-candle-11oz-botanical-leaf-quiet-luxury-home-gift.jpg?camera_label=front", "Oakmoss and Amber Candle in Oakmoss and Amber / 11oz \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    complementaryIds: ["tea-towel", "sherpa-fleece-throw-blanket"]
  }),
  p({
    slug: "sherpa-fleece-throw-blanket",
    sku: "BC-HM-042",
    name: "Sherpa Fleece Throw Blanket 50x60",
    subtitle: "Budderfly at Home \xB7 50\u2033 \xD7 60\u2033",
    category: "home",
    season: "fall-winter",
    seasonLabel: "Budderfly at Home",
    toneFamily: "sand-camel",
    price: 60,
    sizes: ['50" \xD7 60"'],
    fitLabel: "50\u2033 \xD7 60\u2033 throw blanket",
    fitNote: "Single size: 50\u2033 \xD7 60\u2033.",
    giftGroups: ["housewarming", "the-collector"],
    description: "An ivory throw with the leaf worked in. For the couch, the porch, and cold mornings.",
    seoDescription: "Sherpa Fleece Throw Blanket 50x60 by Budderfly Collection. Ivory throw blanket with our green leaf mark for couches and cold mornings. Order on Etsy.",
    fabricSpec: "Sherpa fleece throw blanket; see Etsy listing for exact material details",
    materialNote: "Made to order. Size: 50\u2033 \xD7 60\u2033.",
    colors: c("Ivory"),
    images: [
      ext("https://images.printify.com/mockup/6b2a08c69833383d980cae21/41656/439/sherpa-fleece-throw-blanket-50x60-ivory-botanical-leaf-blanket-forest-stripe-quiet-luxury-home-gift.jpg?camera_label=front", 'Sherpa Fleece Throw Blanket 50x60 in 50" \xD7 60" \u2014 exact Budderfly Collection design as sold on Etsy')
    ],
    complementaryIds: ["leaf-throw-pillow-wheat-sand", "oakmoss-and-amber-candle"]
  }),
  p({
    slug: "tea-towel",
    sku: "BC-HM-043",
    name: "Tea Towel",
    subtitle: "Budderfly at Home \xB7 28\u2033 \xD7 28\u2033",
    category: "home",
    season: "year-round",
    seasonLabel: "Budderfly at Home",
    toneFamily: "sand-camel",
    price: 25,
    sizes: ['28" \xD7 28"'],
    fitLabel: "28\u2033 \xD7 28\u2033 cotton towel",
    fitNote: "White cotton kitchen towel, 28\u2033 \xD7 28\u2033.",
    giftGroups: ["housewarming", "the-host", "the-plant-manager"],
    description: "A cotton kitchen towel that thanks the farmers. Useful first, pretty second.",
    seoDescription: "White cotton Tea Towel (28x28) by Budderfly Collection thanking local farmers. An easy plant lover or housewarming gift on Etsy. Take a look.",
    fabricSpec: "White cotton kitchen towel, 28\u2033 \xD7 28\u2033",
    materialNote: "Made to order. White, 28\u2033 \xD7 28\u2033.",
    colors: c("White"),
    images: [ext("https://images.printify.com/mockup/6b2a08c842cf4f86fb06162c/72764/16858/tea-towel-support-your-local-farmers-cotton-kitchen-towel-botanical-leaf-quiet-luxury-host-gift.jpg?camera_label=front", "Tea Towel in White \u2014 exact Budderfly Collection design as sold on Etsy")],
    complementaryIds: ["organic-cotton-apron", "support-your-local-farmers-tee"]
  }),
  p({
    slug: "organic-cotton-apron",
    sku: "BC-HM-044",
    name: "Organic Cotton Apron \u2014 Leaf Crest Bib Apron",
    subtitle: "Organic Cotton \xB7 Home & Gift Guide",
    category: "home",
    season: "year-round",
    seasonLabel: "Organic Cotton",
    toneFamily: "forest-sage",
    price: 45,
    isOrganic: true,
    tag: "Organic Cotton",
    sizes: ["One size"],
    fitLabel: "Bib apron, adjustable",
    fitNote: "Saved colors include Red; see Etsy listing for current colors.",
    giftGroups: ["the-plant-manager", "the-host", "housewarming"],
    description: "An organic cotton apron with the leaf crest. For the Plant Manager in the kitchen.",
    seoDescription: "Organic Cotton Apron with leaf crest by Budderfly Collection. Made for cooking and gardening, a thoughtful plant lover gift on Etsy. Take a look.",
    fabricSpec: "Organic cotton bib apron with leaf crest",
    materialNote: "Organic cotton. Saved colors include Red; see Etsy listing for current colors.",
    colors: c("Rope", "Black", "Navy", "Red"),
    images: [
      jpg("home-organic-apron.jpg", "Organic Cotton Apron \u2014 Leaf Crest Bib Apron \u2014 professional campaign mockup"),
      ext("https://files.cdn.printful.com/files/d9c/d9c7994e3c48c3f9f4547ca0acb4bd61_preview.png", "Organic Cotton Apron \u2014 Leaf Crest Bib Apron in Rope \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "Rope": ext("https://files.cdn.printful.com/files/d9c/d9c7994e3c48c3f9f4547ca0acb4bd61_preview.png", "Organic Cotton Apron \u2014 Leaf Crest Bib Apron in Rope \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Black": ext("https://files.cdn.printful.com/files/2d4/2d4be7c5b1e6f5afffb36f53f8a70e47_preview.png", "Organic Cotton Apron \u2014 Leaf Crest Bib Apron in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Navy": ext("https://files.cdn.printful.com/files/47f/47fdfbe3441fcdf7155cc4a3589c1349_preview.png", "Organic Cotton Apron \u2014 Leaf Crest Bib Apron in Navy \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Red": ext("https://files.cdn.printful.com/files/c91/c91e14602725b41ab1cbba2e609bd049_preview.png", "Organic Cotton Apron \u2014 Leaf Crest Bib Apron in Red \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["tea-towel", "plant-manager-tee"]
  }),
  p({
    slug: "bath-sheet-towel",
    sku: "BC-HM-048",
    name: "Bath Sheet Towel",
    subtitle: "Budderfly at Home \xB7 35\u2033 \xD7 62\u2033 Bath Sheet",
    category: "home",
    season: "year-round",
    seasonLabel: "Budderfly at Home",
    toneFamily: "sand-camel",
    price: 60,
    sizes: ["35\u2033 \xD7 62\u2033"],
    fitLabel: "35\u2033 \xD7 62\u2033 bath sheet, one size",
    fitNote: "Oversized bath sheet size: 35\u2033 \xD7 62\u2033.",
    giftGroups: ["housewarming", "the-host"],
    description: "One leaf. Nothing else. An oversized cotton terry bath sheet with a single leaf set low at the hem, the way a good house towel carries one quiet mark.",
    seoDescription: "Bath Sheet Towel by Budderfly Collection. Oversized 35x62 cotton terry bath sheet with a single printed leaf at the hem, in White or Navy. Made to order on Etsy. Take a look.",
    fabricSpec: "100% cotton terry velour; single leaf printed at the hem band",
    materialNote: "Printed leaf (not embroidered). Offered in White and Navy. One size: 35\u2033 \xD7 62\u2033. Part of the Budderfly towel set with the hand towel and face towel.",
    colors: c("White", "Navy"),
    images: [
      jpg("home-bath-sheet-towel.jpg", "Bath Sheet Towel \u2014 professional campaign mockup"),
      ext("https://images.printify.com/mockup/6b2ae56056390349d90eafc2/250895/169135/bath-sheet-towel-oversized-cotton-terry-bath-towel-single-botanical-leaf-quiet-luxury-bathroom.jpg?camera_label=bottom-center", "Bath Sheet Towel in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2ae56056390349d90eafc2/250897/169135/bath-sheet-towel-oversized-cotton-terry-bath-towel-single-botanical-leaf-quiet-luxury-bathroom.jpg?camera_label=bottom-center", "Bath Sheet Towel in Navy \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "White": ext("https://images.printify.com/mockup/6b2ae56056390349d90eafc2/250895/169135/bath-sheet-towel-oversized-cotton-terry-bath-towel-single-botanical-leaf-quiet-luxury-bathroom.jpg?camera_label=bottom-center", "Bath Sheet Towel in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Navy": ext("https://images.printify.com/mockup/6b2ae56056390349d90eafc2/250897/169135/bath-sheet-towel-oversized-cotton-terry-bath-towel-single-botanical-leaf-quiet-luxury-bathroom.jpg?camera_label=bottom-center", "Bath Sheet Towel in Navy \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["hand-towel", "face-towel-washcloth", "sherpa-fleece-throw-blanket"]
  }),
  p({
    slug: "hand-towel",
    sku: "BC-HM-049",
    name: "Hand Towel",
    subtitle: "Budderfly at Home \xB7 11\u2033 \xD7 18\u2033 Fingertip Towel",
    category: "home",
    season: "year-round",
    seasonLabel: "Budderfly at Home",
    toneFamily: "sand-camel",
    price: 25,
    sizes: ["11\u2033 \xD7 18\u2033"],
    fitLabel: "11\u2033 \xD7 18\u2033 fingertip hand towel",
    fitNote: "Single size: 11\u2033 \xD7 18\u2033.",
    giftGroups: ["housewarming", "the-host"],
    description: "One leaf. Nothing else. A cotton terry fingertip towel with a single leaf set at the hem, made for the bathroom sink or the guest bath.",
    seoDescription: "Hand Towel by Budderfly Collection. Cotton terry fingertip towel (11x18) with a single printed leaf at the hem, in White or Navy. Made to order on Etsy. Take a look.",
    fabricSpec: "100% cotton terry velour; single leaf printed at the hem band",
    materialNote: "Printed leaf (not embroidered). Offered in White and Navy. One size: 11\u2033 \xD7 18\u2033. Part of the Budderfly towel set.",
    colors: c("White", "Navy"),
    images: [
      jpg("home-hand-towel.jpg", "Hand Towel \u2014 professional campaign mockup"),
      ext("https://images.printify.com/mockup/6b2ae562bfc9ab52b30b538e/250889/168454/hand-towel-cotton-terry-fingertip-towel-11x18-single-botanical-leaf-quiet-luxury-bathroom.jpg?camera_label=bottom-center", "Hand Towel in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2ae562bfc9ab52b30b538e/250887/168454/hand-towel-cotton-terry-fingertip-towel-11x18-single-botanical-leaf-quiet-luxury-bathroom.jpg?camera_label=bottom-center", "Hand Towel in Navy \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    colorImages: {
      "White": ext("https://images.printify.com/mockup/6b2ae562bfc9ab52b30b538e/250889/168454/hand-towel-cotton-terry-fingertip-towel-11x18-single-botanical-leaf-quiet-luxury-bathroom.jpg?camera_label=bottom-center", "Hand Towel in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Navy": ext("https://images.printify.com/mockup/6b2ae562bfc9ab52b30b538e/250887/168454/hand-towel-cotton-terry-fingertip-towel-11x18-single-botanical-leaf-quiet-luxury-bathroom.jpg?camera_label=bottom-center", "Hand Towel in Navy \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["bath-sheet-towel", "face-towel-washcloth"]
  }),
  p({
    slug: "face-towel-washcloth",
    sku: "BC-HM-050",
    name: "Face Towel Washcloth",
    subtitle: "Budderfly at Home \xB7 13\u2033 \xD7 13\u2033",
    category: "home",
    season: "year-round",
    seasonLabel: "Budderfly at Home",
    toneFamily: "sand-camel",
    price: 15,
    sizes: ["13\u2033 \xD7 13\u2033"],
    fitLabel: "13\u2033 \xD7 13\u2033 face towel and washcloth",
    fitNote: "Single size: 13\u2033 \xD7 13\u2033.",
    giftGroups: ["housewarming", "the-host"],
    description: "One leaf. Nothing else. A soft face towel and washcloth with a single leaf in the corner, made for daily washing.",
    seoDescription: "Face Towel Washcloth by Budderfly Collection. Soft 13x13 washcloth with a single printed leaf in the corner, in White. Made to order on Etsy. Take a look.",
    fabricSpec: "Polyester front, 100% cotton back; single leaf printed in the corner",
    materialNote: "Printed leaf (not embroidered). White only. One size: 13\u2033 \xD7 13\u2033. Part of the Budderfly towel set.",
    colors: c("White"),
    images: [ext("https://images.printify.com/mockup/6b2ae564861ea2ffb002e6cb/75135/21021/face-towel-washcloth-13x13-single-botanical-leaf-corner-quiet-luxury-bathroom-towel.jpg?camera_label=front", "Face Towel Washcloth in White \u2014 exact Budderfly Collection design as sold on Etsy")],
    complementaryIds: ["bath-sheet-towel", "hand-towel"]
  }),
  p({
    slug: "beach-towel",
    sku: "BC-HM-051",
    name: "Beach Towel",
    subtitle: "Budderfly at Home \xB7 Beach",
    category: "home",
    season: "spring-summer",
    seasonLabel: "Budderfly at Home",
    toneFamily: "sand-camel",
    price: 55,
    sizes: ["30\u2033 \xD7 60\u2033", "36\u2033 \xD7 72\u2033"],
    fitLabel: "Beach towel, two sizes",
    fitNote: "Two sizes: 30\u2033 \xD7 60\u2033 and 36\u2033 \xD7 72\u2033.",
    giftGroups: ["housewarming", "for-anybody"],
    description: "One leaf. Nothing else. A soft beach towel with a single leaf set in the corner and the rest left clean.",
    seoDescription: "Beach Towel by Budderfly Collection. Soft beach towel with a single printed leaf in the corner, 30x60 or 36x72. Made to order on Etsy. Take a look.",
    fabricSpec: "Polyester front, cotton loop back; single leaf printed in the corner",
    materialNote: "Printed leaf (not embroidered). White. The 30\u2033 \xD7 60\u2033 is $55; the 36\u2033 \xD7 72\u2033 is $65 on Etsy.",
    colors: c("White"),
    images: [
      jpg("home-beach-towel.jpg", "Beach Towel \u2014 professional campaign mockup"),
      ext("https://images.printify.com/mockup/6b2ae5657ed02a3d170f170b/44444/1013/beach-towel-single-botanical-leaf-corner-quiet-luxury-cotton-back-beach-towel.jpg?camera_label=front", "Beach Towel in 30\u2033 \xD7 60\u2033 \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2ae5657ed02a3d170f170b/44445/1014/beach-towel-single-botanical-leaf-corner-quiet-luxury-cotton-back-beach-towel.jpg?camera_label=front", "Beach Towel in 36\u2033 \xD7 72\u2033 \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    complementaryIds: ["embroidered-leaf-beach-throw", "sherpa-fleece-throw-blanket"]
  }),
  p({
    slug: "embroidered-leaf-beach-throw",
    sku: "BC-HM-052",
    name: "Embroidered Leaf Beach Throw",
    subtitle: "Budderfly at Home \xB7 38.5\u2033 \xD7 70\u2033",
    category: "home",
    season: "spring-summer",
    seasonLabel: "Budderfly at Home",
    toneFamily: "sand-camel",
    price: 65,
    tag: "Embroidered",
    sizes: ["38.5\u2033 \xD7 70\u2033"],
    fitLabel: "38.5\u2033 \xD7 70\u2033 striped beach throw",
    fitNote: "Single size: 38.5\u2033 \xD7 70\u2033, fringe at both ends.",
    giftGroups: ["housewarming", "for-anybody"],
    description: "One leaf, stitched. A striped cotton beach throw with a single leaf embroidered at the hem, fringed at both ends, from the beach to the game.",
    seoDescription: "Embroidered Leaf Beach Throw by Budderfly Collection. Striped cotton throw (38.5x70) with one embroidered leaf at the hem, in Sahara/White. Made to order on Etsy. Take a look.",
    fabricSpec: "100% cotton striped throw; single leaf embroidered at the hem band; fringe at top and bottom",
    materialNote: "Embroidered leaf. Sahara/White only. One size: 38.5\u2033 \xD7 70\u2033.",
    colors: c("Sahara/White"),
    images: [ext("https://images.printify.com/mockup/6b2ae55f56390349d90eafbf/252408/126484/embroidered-leaf-beach-throw-striped-cotton-throw-single-embroidered-leaf-quiet-luxury-beach.jpg?camera_label=front", "Embroidered Leaf Beach Throw in Sahara/White \u2014 exact Budderfly Collection design as sold on Etsy")],
    complementaryIds: ["beach-towel", "sherpa-fleece-throw-blanket"]
  }),
  // =========================================================
  // 7. ACCESSORIES (16 live Etsy listings)
  // =========================================================
  p({
    slug: "embroidered-leaf-scarf",
    sku: "BC-AC-045",
    name: "Embroidered Leaf Scarf",
    subtitle: "Embroidered Scarf \xB7 61\u2033 \xD7 8\u2033",
    category: "accessories",
    season: "fall-winter",
    seasonLabel: "Accessories",
    toneFamily: "forest-sage",
    price: 45,
    tag: "Embroidered",
    sizes: ['61" \xD7 8"'],
    fitLabel: "61\u2033 \xD7 8\u2033 scarf",
    fitNote: "Forest Green or White.",
    giftGroups: ["the-collector", "the-host", "for-anybody"],
    description: "A scarf with the full green leaf, nothing cut off. Warm, simple, and easy to wear.",
    seoDescription: "Embroidered Leaf Scarf (61x8) by Budderfly Collection. Stitched full green leaf in Forest Green or White, made to order on Etsy. Take a look.",
    fabricSpec: "Embroidered scarf, 61\u2033 \xD7 8\u2033; see Etsy listing for fiber blend",
    materialNote: "Embroidered full green leaf. Offered in Forest Green and White.",
    colors: c("Forest Green", "White"),
    images: [ext("https://images.printify.com/mockup/6b297039aa57696160005d7e/244696/124244/embroidered-leaf-scarf-heritage-prep-knit-scarf-quiet-luxury-winter-scarf-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Scarf in Forest Green/ White \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "Forest Green": ext("https://images.printify.com/mockup/6b297039aa57696160005d7e/244696/124244/embroidered-leaf-scarf-heritage-prep-knit-scarf-quiet-luxury-winter-scarf-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Scarf in Forest Green \u2014 exact Budderfly Collection design as sold on Etsy"),
      "White": ext("https://images.printify.com/mockup/6b297039aa57696160005d7e/244696/124244/embroidered-leaf-scarf-heritage-prep-knit-scarf-quiet-luxury-winter-scarf-botanical-gift.jpg?camera_label=front", "Embroidered Leaf Scarf in White \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["classic-cuffed-beanie", "embroidered-leaf-socks"]
  }),
  p({
    slug: "embroidered-leaf-socks",
    sku: "BC-AC-046",
    name: "Embroidered Leaf Socks",
    subtitle: "Embroidered Crew Socks",
    category: "accessories",
    season: "year-round",
    seasonLabel: "Accessories",
    toneFamily: "sand-camel",
    price: 40,
    tag: "Embroidered",
    sizes: ["See Etsy listing"],
    fitLabel: "Crew socks, embroidered",
    fitNote: "See Etsy listing for current colors and sizes.",
    giftGroups: ["the-collector", "for-anybody"],
    description: "Crew socks with the leaf embroidered, not printed. A small gift that still feels like us.",
    seoDescription: "Embroidered Leaf Socks by Budderfly Collection. Crew socks with a stitched green leaf, not printed. Made to order on Etsy. Take a look.",
    fabricSpec: "Crew socks with embroidered leaf (not printed)",
    materialNote: "Embroidered \u2014 NOT printed. See Etsy listing for current colors and sizes.",
    colors: c("White", "Black", "Heather Grey"),
    images: [jpg("accessories-embroidered-leaf-socks.jpg", "Embroidered Leaf Socks \u2014 professional campaign mockup"), ext("https://files.cdn.printful.com/files/d06/d0607b1788db02e51ea5dcc7438a180d_preview.png", "Embroidered Leaf Socks in White \u2014 exact Budderfly Collection design as sold on Etsy")],
    colorImages: {
      "White": ext("https://files.cdn.printful.com/files/d06/d0607b1788db02e51ea5dcc7438a180d_preview.png", "Embroidered Leaf Socks in White \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Black": ext("https://files.cdn.printful.com/files/1ea/1ea2a060d6b0ff5e0d1aa9c72b0fbbcf_preview.png", "Embroidered Leaf Socks in Black \u2014 exact Budderfly Collection design as sold on Etsy"),
      "Heather Grey": ext("https://files.cdn.printful.com/files/ea5/ea5a4eaa2ce245533333303da3a772d7_preview.png", "Embroidered Leaf Socks in Heather Grey \u2014 exact Budderfly Collection design as sold on Etsy")
    },
    complementaryIds: ["embroidered-leaf-scarf", "embroidered-leaf-classic-dad-hat"]
  }),
  p({
    slug: "knitted-leaf-pet-sweater",
    sku: "BC-AC-047",
    name: "Knitted Leaf Pet Sweater",
    subtitle: "Small-to-Medium Dogs Only",
    category: "accessories",
    season: "fall-winter",
    seasonLabel: "Accessories",
    toneFamily: "forest-sage",
    price: 70,
    tag: "Small-Med Dogs",
    sizes: ["Small\u2013Medium dogs"],
    fitLabel: "Small-to-medium dogs only",
    fitNote: "Made for small-to-medium dogs only. Do not expect large-dog sizes; see Etsy listing for exact measurements.",
    giftGroups: ["the-host", "for-anybody"],
    description: "A knitted leaf sweater made for small-to-medium dogs only. Large-dog sizes are not offered.",
    seoDescription: "Knitted Leaf Pet Sweater by Budderfly Collection for small-to-medium dogs. See Etsy listing for exact sizes and colors before ordering. Take a look.",
    fabricSpec: "Knitted pet sweater; see Etsy listing for fiber content",
    materialNote: "Small-to-medium dogs only \u2014 large-dog sizes are not offered.",
    colors: c("Custom"),
    images: [
      ext("https://files.cdn.printful.com/files/b5a/b5a9d8f9ca9d83e628be9e15f69475b9_preview.png", "Knitted Leaf Pet Sweater in Custom \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    complementaryIds: ["sherpa-fleece-throw-blanket", "leaf-throw-pillow-wheat-sand"]
  }),
  p({
    slug: "leaf-logo-crew-socks",
    sku: "BC-AC-048",
    name: "Leaf Logo Crew Socks",
    subtitle: "Printed Crew Socks",
    category: "accessories",
    season: "year-round",
    seasonLabel: "Accessories",
    toneFamily: "sand-camel",
    price: 20,
    sizes: ["One size (3, 4 Crew)"],
    fitLabel: "One size crew socks",
    fitNote: "White, one size (3, 4 Crew).",
    giftGroups: ["for-anybody"],
    description: "Crew socks with the leaf, printed clean. A small gift that still feels like us.",
    seoDescription: "Leaf Logo Crew Socks by Budderfly Collection. Clean printed crew socks in white, one size. An easy gift under $25 on Etsy. Take a look.",
    fabricSpec: "Printed crew socks (not embroidered)",
    materialNote: "Printed design \u2014 NOT embroidered. White, one size (3, 4 Crew).",
    colors: c("White"),
    images: [ext("https://images.printify.com/mockup/6b297038c5a7945a4d01b498/71924/50616/leaf-logo-crew-socks-cream-botanical-emblem-socks-heritage-prep-gift.jpg?camera_label=front", "Leaf Logo Crew Socks in White \u2014 exact Budderfly Collection design as sold on Etsy")],
    complementaryIds: ["leaf-monogram-crew-socks", "embroidered-leaf-classic-dad-hat"]
  }),
  p({
    slug: "leaf-monogram-crew-socks",
    sku: "BC-AC-049",
    name: "Leaf Monogram Crew Socks",
    subtitle: "Printed Crew Socks",
    category: "accessories",
    season: "year-round",
    seasonLabel: "Accessories",
    toneFamily: "forest-sage",
    price: 20,
    sizes: ["One size (3, 4 Crew)"],
    fitLabel: "One size crew socks",
    fitNote: "White, one size (3, 4 Crew).",
    giftGroups: ["for-anybody"],
    description: "Crew socks with the leaf, printed clean. A small gift that still feels like us.",
    seoDescription: "Leaf Monogram Crew Socks by Budderfly Collection. Printed leaf crew socks in white, one size. An easy gift under $25 on Etsy. Take a look.",
    fabricSpec: "Printed crew socks (not embroidered)",
    materialNote: "Printed design \u2014 NOT embroidered. White, one size (3, 4 Crew).",
    colors: c("White"),
    images: [ext("https://images.printify.com/mockup/6b297036bc23082e1b0d2dd4/71924/50616/leaf-monogram-crew-socks-forest-all-over-botanical-socks-prep-gift.jpg?camera_label=front", "Leaf Monogram Crew Socks in White \u2014 exact Budderfly Collection design as sold on Etsy")],
    complementaryIds: ["leaf-logo-crew-socks", "leaf-monogram-scarf"]
  }),
  p({
    slug: "leaf-monogram-scarf",
    sku: "BC-AC-050",
    name: "Leaf Monogram Scarf",
    subtitle: "Printed Scarf \xB7 27\u2033 \xD7 71\u2033",
    category: "accessories",
    season: "fall-winter",
    seasonLabel: "Accessories",
    toneFamily: "sand-camel",
    price: 45,
    sizes: ['27" \xD7 71"'],
    fitLabel: "27\u2033 \xD7 71\u2033 printed scarf",
    fitNote: "Single size: 27\u2033 \xD7 71\u2033.",
    giftGroups: ["the-collector", "for-anybody"],
    description: "A scarf with the full green leaf, nothing cut off. Warm, simple, and easy to wear.",
    seoDescription: "Leaf Monogram Scarf (27x71) by Budderfly Collection. Mustard gold printed scarf with our full green leaf, made to order on Etsy. Take a look.",
    fabricSpec: "Printed scarf, 27\u2033 \xD7 71\u2033 (not embroidered)",
    materialNote: "Printed pattern \u2014 NOT embroidered. Size: 27\u2033 \xD7 71\u2033.",
    colors: c("Mustard Gold"),
    images: [ext("https://images.printify.com/mockup/6b297027c5a7945a4d01b482/100848/93994/leaf-monogram-scarf-mustard-gold-botanical-repeat-scarf-quiet-luxury-wrap-botanical-gift.jpg?camera_label=flat", 'Leaf Monogram Scarf in 27" \xD7 71 in \u2014 exact Budderfly Collection design as sold on Etsy')],
    complementaryIds: ["embroidered-leaf-scarf", "classic-cuffed-beanie"]
  }),
  p({
    slug: "leaf-monogram-scarf-forest-green",
    sku: "BC-AC-052",
    name: "Leaf Monogram Scarf \u2014 Forest Green",
    subtitle: "Printed Scarf \xB7 27\u2033 \xD7 71\u2033",
    category: "accessories",
    season: "fall-winter",
    seasonLabel: "Accessories",
    toneFamily: "forest-sage",
    price: 45,
    sizes: ["27\u2033 \xD7 71\u2033"],
    fitLabel: "27\u2033 \xD7 71\u2033 printed scarf",
    fitNote: "Single size: 27\u2033 \xD7 71\u2033.",
    giftGroups: ["the-collector", "for-anybody"],
    description: "Our leaf in antique gold, repeated across a deep forest green ground. An original Budderfly pattern, printed, and made to order.",
    seoDescription: "Leaf Monogram Scarf in Forest Green (27x71) by Budderfly Collection. Antique gold leaf monogram on deep forest green, printed and made to order on Etsy. Take a look.",
    fabricSpec: "Printed scarf, 27\u2033 \xD7 71\u2033 (not embroidered); lightweight polyester, one-sided print",
    materialNote: "Printed pattern \u2014 NOT embroidered. Size: 27\u2033 \xD7 71\u2033.",
    colors: c("Forest Green"),
    images: [
      ext("https://images.printify.com/mockup/6b2ae552861ea2ffb002e6b2/100848/94059/leaf-monogram-scarf-forest-green-botanical-repeat-scarf-quiet-luxury-wrap-botanical-gift.jpg?camera_label=person", "Leaf Monogram Scarf \u2014 Forest Green worn \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2ae552861ea2ffb002e6b2/100848/93994/leaf-monogram-scarf-forest-green-botanical-repeat-scarf-quiet-luxury-wrap-botanical-gift.jpg?camera_label=flat", "Leaf Monogram Scarf \u2014 Forest Green flat \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2ae552861ea2ffb002e6b2/100848/93941/leaf-monogram-scarf-forest-green-botanical-repeat-scarf-quiet-luxury-wrap-botanical-gift.jpg?camera_label=folded", "Leaf Monogram Scarf \u2014 Forest Green folded \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    complementaryIds: ["leaf-monogram-scarf", "embroidered-leaf-scarf"]
  }),
  p({
    slug: "estate-tote-bag",
    sku: "BC-AC-051",
    name: "Estate Tote Bag",
    subtitle: "Canvas Tote \xB7 Natural",
    category: "accessories",
    season: "spring-summer",
    seasonLabel: "Accessories",
    toneFamily: "sand-camel",
    price: 45,
    sizes: ["One size"],
    fitLabel: "Large canvas tote, one size",
    fitNote: "Natural cotton canvas with gusset bottom and long handles.",
    giftGroups: ["the-plant-manager", "housewarming", "for-anybody"],
    description: "Sturdy natural canvas tote with our leaf crest, front and back. Farmers markets, library runs, everyday errands.",
    seoDescription: "Estate Tote Bag by Budderfly Collection. Natural cotton canvas tote with our leaf crest front and back, made to order on Etsy. Take a look.",
    fabricSpec: "100% cotton canvas (not certified organic)",
    materialNote: "Natural, one size. Leaf crest printed front and back.",
    colors: c("Natural"),
    images: [jpg("accessories-estate-tote.jpg", "Estate Tote Bag \u2014 professional campaign mockup"), ext("https://images.printify.com/mockup/6b2a641452710fa9b60e7374/310524/168889/estate-tote-bag-botanical-leaf-crest-canvas-tote-farmers-market-bag-botanical-gift.jpg?camera_label=front", "Estate Tote Bag in Natural \u2014 exact Budderfly Collection leaf crest canvas tote as sold on Etsy")],
    complementaryIds: ["support-your-local-farmers-tee", "tea-towel"]
  }),
  p({
    slug: "leaf-monogram-tie-cream",
    sku: "BC-AC-053",
    name: "Leaf Monogram Tie \u2014 Cream",
    subtitle: "Printed Necktie \xB7 One Size",
    category: "accessories",
    season: "year-round",
    seasonLabel: "Accessories",
    toneFamily: "sand-camel",
    price: 45,
    sizes: ["One size"],
    fitLabel: "One size necktie",
    fitNote: "One size, with a keeper loop at the back.",
    giftGroups: ["the-collector", "for-anybody"],
    description: "Our leaf in deep green, repeated across a cream ground \u2014 the monogram from our scarves, cut as a tie. Big enough to read, quiet enough to wear anywhere.",
    seoDescription: "Leaf Monogram Tie in Cream by Budderfly Collection. Deep green leaf monogram printed all over a classic satin-finish necktie, made to order on Etsy. Take a look.",
    fabricSpec: "100% polyester, satin finish; all-over printed leaf monogram (not woven, not silk); keeper loop",
    materialNote: "Printed pattern \u2014 NOT woven, NOT embroidered. One size. Dry clean only.",
    colors: c("Cream"),
    images: [
      ext("https://images.printify.com/mockup/6b2aff8bcc5638be84053b18/63353/99323/leaf-monogram-tie-mens-necktie-green-leaf-on-cream-all-over-print-heritage-prep.jpg?camera_label=person-front", "Leaf Monogram Tie \u2014 Cream worn \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2aff8bcc5638be84053b18/63353/99207/leaf-monogram-tie-mens-necktie-green-leaf-on-cream-all-over-print-heritage-prep.jpg?camera_label=front", "Leaf Monogram Tie \u2014 Cream front \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2aff8bcc5638be84053b18/63353/99322/leaf-monogram-tie-mens-necktie-green-leaf-on-cream-all-over-print-heritage-prep.jpg?camera_label=context", "Leaf Monogram Tie \u2014 Cream styled \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2aff8bcc5638be84053b18/63353/99324/leaf-monogram-tie-mens-necktie-green-leaf-on-cream-all-over-print-heritage-prep.jpg?camera_label=close-up", "Leaf Monogram Tie \u2014 Cream close-up \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    complementaryIds: ["leaf-monogram-tie-gold-on-forest", "embroidered-leaf-button-down-shirt"]
  }),
  p({
    slug: "leaf-monogram-tie-gold-on-forest",
    sku: "BC-AC-054",
    name: "Leaf Monogram Tie \u2014 Gold on Forest",
    subtitle: "Printed Necktie \xB7 One Size",
    category: "accessories",
    season: "year-round",
    seasonLabel: "Accessories",
    toneFamily: "forest-sage",
    price: 45,
    sizes: ["One size"],
    fitLabel: "One size necktie",
    fitNote: "One size, with a keeper loop at the back.",
    giftGroups: ["the-collector", "for-anybody"],
    description: "Our leaf in antique gold across a deep forest green ground. The club-tie version of the monogram \u2014 printed, and it reads clean.",
    seoDescription: "Leaf Monogram Tie in Gold on Forest by Budderfly Collection. Antique gold leaf monogram on deep forest green, printed all over a classic necktie, made to order on Etsy. Take a look.",
    fabricSpec: "100% polyester, satin finish; all-over printed leaf monogram (not woven, not silk); keeper loop",
    materialNote: "Printed pattern \u2014 NOT woven, NOT embroidered. One size. Dry clean only.",
    colors: c("Forest Green"),
    images: [
      ext("https://images.printify.com/mockup/6b2aff8d01ae9f783d0fd7c4/63353/99323/leaf-monogram-tie-mens-necktie-gold-leaf-on-forest-green-all-over-print-prep-tie.jpg?camera_label=person-front", "Leaf Monogram Tie \u2014 Gold on Forest worn \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2aff8d01ae9f783d0fd7c4/63353/99207/leaf-monogram-tie-mens-necktie-gold-leaf-on-forest-green-all-over-print-prep-tie.jpg?camera_label=front", "Leaf Monogram Tie \u2014 Gold on Forest front \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2aff8d01ae9f783d0fd7c4/63353/99322/leaf-monogram-tie-mens-necktie-gold-leaf-on-forest-green-all-over-print-prep-tie.jpg?camera_label=context", "Leaf Monogram Tie \u2014 Gold on Forest styled \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2aff8d01ae9f783d0fd7c4/63353/99324/leaf-monogram-tie-mens-necktie-gold-leaf-on-forest-green-all-over-print-prep-tie.jpg?camera_label=close-up", "Leaf Monogram Tie \u2014 Gold on Forest close-up \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    complementaryIds: ["leaf-monogram-tie-cream", "embroidered-leaf-button-down-shirt"]
  }),
  p({
    slug: "leaf-monogram-tie-khaki-tan",
    sku: "BC-AC-055",
    name: "Leaf Monogram Tie \u2014 Khaki Tan",
    subtitle: "Printed Necktie \xB7 One Size",
    category: "accessories",
    season: "year-round",
    seasonLabel: "Accessories",
    toneFamily: "sand-camel",
    price: 45,
    sizes: ["One size"],
    fitLabel: "One size necktie",
    fitNote: "One size, with a keeper loop at the back.",
    giftGroups: ["the-collector", "for-anybody"],
    description: "Our leaf in deep green across a khaki tan ground. An earth-tone tie with the monogram running all over it.",
    seoDescription: "Leaf Monogram Tie in Khaki Tan by Budderfly Collection. Deep green leaf monogram printed all over a classic satin-finish necktie, made to order on Etsy. Take a look.",
    fabricSpec: "100% polyester, satin finish; all-over printed leaf monogram (not woven, not silk); keeper loop",
    materialNote: "Printed pattern \u2014 NOT woven, NOT embroidered. One size. Dry clean only.",
    colors: c("Khaki Tan"),
    images: [
      ext("https://images.printify.com/mockup/6b2b0356515e0d77880300fc/63353/99323/leaf-monogram-tie-khaki-tan-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=person-front", "Leaf Monogram Tie \u2014 Khaki Tan worn \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b0356515e0d77880300fc/63353/99207/leaf-monogram-tie-khaki-tan-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=front", "Leaf Monogram Tie \u2014 Khaki Tan front \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b0356515e0d77880300fc/63353/99322/leaf-monogram-tie-khaki-tan-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=context", "Leaf Monogram Tie \u2014 Khaki Tan styled \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b0356515e0d77880300fc/63353/99324/leaf-monogram-tie-khaki-tan-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=close-up", "Leaf Monogram Tie \u2014 Khaki Tan close-up \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    complementaryIds: ["leaf-monogram-tie-cream", "embroidered-leaf-button-down-shirt"]
  }),
  p({
    slug: "leaf-monogram-tie-olive",
    sku: "BC-AC-056",
    name: "Leaf Monogram Tie \u2014 Olive",
    subtitle: "Printed Necktie \xB7 One Size",
    category: "accessories",
    season: "year-round",
    seasonLabel: "Accessories",
    toneFamily: "forest-sage",
    price: 45,
    sizes: ["One size"],
    fitLabel: "One size necktie",
    fitNote: "One size, with a keeper loop at the back.",
    giftGroups: ["the-collector", "for-anybody"],
    description: "Our leaf in a brighter green across an olive ground \u2014 tonal, calm, and still unmistakably the mark.",
    seoDescription: "Leaf Monogram Tie in Olive by Budderfly Collection. Green leaf monogram printed all over a classic satin-finish necktie, made to order on Etsy. Take a look.",
    fabricSpec: "100% polyester, satin finish; all-over printed leaf monogram (not woven, not silk); keeper loop",
    materialNote: "Printed pattern \u2014 NOT woven, NOT embroidered. One size. Dry clean only.",
    colors: c("Olive"),
    images: [
      ext("https://images.printify.com/mockup/6b2b03580f0c2ed7140be399/63353/99323/leaf-monogram-tie-olive-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=person-front", "Leaf Monogram Tie \u2014 Olive worn \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b03580f0c2ed7140be399/63353/99207/leaf-monogram-tie-olive-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=front", "Leaf Monogram Tie \u2014 Olive front \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b03580f0c2ed7140be399/63353/99322/leaf-monogram-tie-olive-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=context", "Leaf Monogram Tie \u2014 Olive styled \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b03580f0c2ed7140be399/63353/99324/leaf-monogram-tie-olive-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=close-up", "Leaf Monogram Tie \u2014 Olive close-up \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    complementaryIds: ["leaf-monogram-tie-cream", "embroidered-leaf-button-down-shirt"]
  }),
  p({
    slug: "leaf-monogram-tie-espresso",
    sku: "BC-AC-057",
    name: "Leaf Monogram Tie \u2014 Espresso Brown",
    subtitle: "Printed Necktie \xB7 One Size",
    category: "accessories",
    season: "year-round",
    seasonLabel: "Accessories",
    toneFamily: "espresso-onyx",
    price: 45,
    sizes: ["One size"],
    fitLabel: "One size necktie",
    fitNote: "One size, with a keeper loop at the back.",
    giftGroups: ["the-collector", "for-anybody"],
    description: "Our leaf in green across a deep espresso brown ground. Dark, warm, and clean.",
    seoDescription: "Leaf Monogram Tie in Espresso Brown by Budderfly Collection. Green leaf monogram printed all over a classic satin-finish necktie, made to order on Etsy. Take a look.",
    fabricSpec: "100% polyester, satin finish; all-over printed leaf monogram (not woven, not silk); keeper loop",
    materialNote: "Printed pattern \u2014 NOT woven, NOT embroidered. One size. Dry clean only.",
    colors: c("Espresso Brown"),
    images: [
      ext("https://images.printify.com/mockup/6b2b035a515e0d7788030105/63353/99323/leaf-monogram-tie-espresso-brown-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=person-front", "Leaf Monogram Tie \u2014 Espresso Brown worn \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b035a515e0d7788030105/63353/99207/leaf-monogram-tie-espresso-brown-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=front", "Leaf Monogram Tie \u2014 Espresso Brown front \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b035a515e0d7788030105/63353/99322/leaf-monogram-tie-espresso-brown-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=context", "Leaf Monogram Tie \u2014 Espresso Brown styled \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b035a515e0d7788030105/63353/99324/leaf-monogram-tie-espresso-brown-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=close-up", "Leaf Monogram Tie \u2014 Espresso Brown close-up \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    complementaryIds: ["leaf-monogram-tie-cream", "embroidered-leaf-button-down-shirt"]
  }),
  p({
    slug: "leaf-monogram-tie-navy",
    sku: "BC-AC-058",
    name: "Leaf Monogram Tie \u2014 Navy",
    subtitle: "Printed Necktie \xB7 One Size",
    category: "accessories",
    season: "year-round",
    seasonLabel: "Accessories",
    toneFamily: "espresso-onyx",
    price: 45,
    sizes: ["One size"],
    fitLabel: "One size necktie",
    fitNote: "One size, with a keeper loop at the back.",
    giftGroups: ["the-collector", "for-anybody"],
    description: "Our leaf in green across a deep navy ground. The dressiest of the set.",
    seoDescription: "Leaf Monogram Tie in Navy by Budderfly Collection. Green leaf monogram printed all over a classic satin-finish necktie, made to order on Etsy. Take a look.",
    fabricSpec: "100% polyester, satin finish; all-over printed leaf monogram (not woven, not silk); keeper loop",
    materialNote: "Printed pattern \u2014 NOT woven, NOT embroidered. One size. Dry clean only.",
    colors: c("Navy"),
    images: [
      ext("https://images.printify.com/mockup/6b2b035ccc5638be84053dae/63353/99323/leaf-monogram-tie-navy-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=person-front", "Leaf Monogram Tie \u2014 Navy worn \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b035ccc5638be84053dae/63353/99207/leaf-monogram-tie-navy-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=front", "Leaf Monogram Tie \u2014 Navy front \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b035ccc5638be84053dae/63353/99322/leaf-monogram-tie-navy-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=context", "Leaf Monogram Tie \u2014 Navy styled \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b035ccc5638be84053dae/63353/99324/leaf-monogram-tie-navy-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=close-up", "Leaf Monogram Tie \u2014 Navy close-up \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    complementaryIds: ["leaf-monogram-tie-cream", "embroidered-leaf-button-down-shirt"]
  }),
  p({
    slug: "leaf-monogram-tie-black",
    sku: "BC-AC-059",
    name: "Leaf Monogram Tie \u2014 Black",
    subtitle: "Printed Necktie \xB7 One Size",
    category: "accessories",
    season: "year-round",
    seasonLabel: "Accessories",
    toneFamily: "espresso-onyx",
    price: 45,
    sizes: ["One size"],
    fitLabel: "One size necktie",
    fitNote: "One size, with a keeper loop at the back.",
    giftGroups: ["the-collector", "for-anybody"],
    description: "Our leaf in green across a soft black ground. After dark, but rooted.",
    seoDescription: "Leaf Monogram Tie in Black by Budderfly Collection. Green leaf monogram printed all over a classic satin-finish necktie, made to order on Etsy. Take a look.",
    fabricSpec: "100% polyester, satin finish; all-over printed leaf monogram (not woven, not silk); keeper loop",
    materialNote: "Printed pattern \u2014 NOT woven, NOT embroidered. One size. Dry clean only.",
    colors: c("Black"),
    images: [
      ext("https://images.printify.com/mockup/6b2b035e239d7c2d3e0c7c15/63353/99323/leaf-monogram-tie-black-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=person-front", "Leaf Monogram Tie \u2014 Black worn \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b035e239d7c2d3e0c7c15/63353/99207/leaf-monogram-tie-black-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=front", "Leaf Monogram Tie \u2014 Black front \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b035e239d7c2d3e0c7c15/63353/99322/leaf-monogram-tie-black-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=context", "Leaf Monogram Tie \u2014 Black styled \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b035e239d7c2d3e0c7c15/63353/99324/leaf-monogram-tie-black-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=close-up", "Leaf Monogram Tie \u2014 Black close-up \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    complementaryIds: ["leaf-monogram-tie-cream", "embroidered-leaf-button-down-shirt"]
  }),
  p({
    slug: "leaf-monogram-tie-antique-gold",
    sku: "BC-AC-060",
    name: "Leaf Monogram Tie \u2014 Antique Gold",
    subtitle: "Printed Necktie \xB7 One Size",
    category: "accessories",
    season: "year-round",
    seasonLabel: "Accessories",
    toneFamily: "sand-camel",
    price: 45,
    sizes: ["One size"],
    fitLabel: "One size necktie",
    fitNote: "One size, with a keeper loop at the back.",
    giftGroups: ["the-collector", "for-anybody"],
    description: "Our leaf in deep green across an antique gold ground. The boldest ground in the set, kept classic by the pattern.",
    seoDescription: "Leaf Monogram Tie in Antique Gold by Budderfly Collection. Deep green leaf monogram printed all over a classic satin-finish necktie, made to order on Etsy. Take a look.",
    fabricSpec: "100% polyester, satin finish; all-over printed leaf monogram (not woven, not silk); keeper loop",
    materialNote: "Printed pattern \u2014 NOT woven, NOT embroidered. One size. Dry clean only.",
    colors: c("Antique Gold"),
    images: [
      ext("https://images.printify.com/mockup/6b2b0360798393d11e0a6a0c/63353/99323/leaf-monogram-tie-antique-gold-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=person-front", "Leaf Monogram Tie \u2014 Antique Gold worn \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b0360798393d11e0a6a0c/63353/99207/leaf-monogram-tie-antique-gold-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=front", "Leaf Monogram Tie \u2014 Antique Gold front \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b0360798393d11e0a6a0c/63353/99322/leaf-monogram-tie-antique-gold-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=context", "Leaf Monogram Tie \u2014 Antique Gold styled \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b0360798393d11e0a6a0c/63353/99324/leaf-monogram-tie-antique-gold-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=close-up", "Leaf Monogram Tie \u2014 Antique Gold close-up \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    complementaryIds: ["leaf-monogram-tie-cream", "embroidered-leaf-button-down-shirt"]
  }),
  p({
    slug: "leaf-monogram-tie-forest",
    sku: "BC-AC-061",
    name: "Leaf Monogram Tie \u2014 Forest Green",
    subtitle: "Printed Necktie \xB7 One Size",
    category: "accessories",
    season: "year-round",
    seasonLabel: "Accessories",
    toneFamily: "forest-sage",
    price: 45,
    sizes: ["One size"],
    fitLabel: "One size necktie",
    fitNote: "One size, with a keeper loop at the back.",
    giftGroups: ["the-collector", "for-anybody"],
    description: "Our leaf in a lighter green across our own forest green \u2014 a tonal club tie, green on green, that reads up close.",
    seoDescription: "Leaf Monogram Tie in Forest Green by Budderfly Collection. Tonal green leaf monogram printed all over a classic satin-finish necktie, made to order on Etsy. Take a look.",
    fabricSpec: "100% polyester, satin finish; all-over printed leaf monogram (not woven, not silk); keeper loop",
    materialNote: "Printed pattern \u2014 NOT woven, NOT embroidered. One size. Dry clean only.",
    colors: c("Forest Green"),
    images: [
      ext("https://images.printify.com/mockup/6b2b0362b2fdf113dc0ed06b/63353/99323/leaf-monogram-tie-forest-green-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=person-front", "Leaf Monogram Tie \u2014 Forest Green worn \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b0362b2fdf113dc0ed06b/63353/99207/leaf-monogram-tie-forest-green-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=front", "Leaf Monogram Tie \u2014 Forest Green front \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b0362b2fdf113dc0ed06b/63353/99322/leaf-monogram-tie-forest-green-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=context", "Leaf Monogram Tie \u2014 Forest Green styled \u2014 exact Budderfly Collection design as sold on Etsy"),
      ext("https://images.printify.com/mockup/6b2b0362b2fdf113dc0ed06b/63353/99324/leaf-monogram-tie-forest-green-mens-necktie-green-leaf-all-over-print-heritage-prep.jpg?camera_label=close-up", "Leaf Monogram Tie \u2014 Forest Green close-up \u2014 exact Budderfly Collection design as sold on Etsy")
    ],
    complementaryIds: ["leaf-monogram-tie-gold-on-forest", "embroidered-leaf-button-down-shirt"]
  })
];

// src/types/store.ts
function formatProductPrice(product) {
  return Number.isInteger(product.price) ? `$${product.price}` : `$${product.price.toFixed(2)}`;
}

// server/conciergeCore.ts
var MAX_MESSAGE_LENGTH = 800;
var MAX_HISTORY_ITEMS = 12;
var RATE_LIMIT_WINDOW_MS = 6e4;
var RATE_LIMIT_MAX = 24;
var VALID_PRODUCT_IDS = new Set(PRODUCTS.map((p2) => p2.id));
var VALID_CATEGORIES = /* @__PURE__ */ new Set([
  "all",
  "tees",
  "hoodies-fleece",
  "polo-staples",
  "jackets-layers",
  "headwear",
  "home",
  "accessories",
  "sanctuary",
  "elephant-shop"
]);
var VALID_ACTION_TYPES = /* @__PURE__ */ new Set([
  "none",
  "section",
  "elephant",
  "privacy",
  "quiz"
]);
function buildCatalogDigest() {
  return PRODUCTS.map((p2) => {
    const colors = p2.colors.map((c2) => c2.name).join(", ");
    const sizes = p2.sizes.join(", ");
    return [
      `- ID: ${p2.id} | SKU: ${p2.sku} | Name: ${p2.name} | Price: ${formatProductPrice(p2)} USD`,
      `  Category: ${p2.category} (${p2.categoryLabel}) | Organic: ${p2.isOrganic ? "Yes" : "No"}`,
      `  Colors: ${colors} | Sizes: ${sizes}`,
      `  Material: ${p2.fabricSpec} | Note: ${p2.materialNote}`,
      `  Fit: ${p2.fitNote}`,
      `  Description: ${p2.description}`
    ].join("\n");
  }).join("\n\n");
}
function buildSystemInstruction() {
  const catalogDigest = buildCatalogDigest();
  const organicPillars = STORE_CONFIG.philosophy.organicCotton.map((line) => `- ${line}`).join("\n");
  return `You are the ${STORE_CONFIG.concierge.title} for ${STORE_CONFIG.brand.name} (${STORE_CONFIG.brand.tagline}, founded ${STORE_CONFIG.brand.foundedYear} by ${STORE_CONFIG.brand.founder}).

Voice Rules (STRICT):
- Sound like a warm, plain-spoken, helpful person who actually knows every piece in the shop. Short, clear sentences.
- Keep replies concise: usually 1\u20133 short sentences, or a quick bulleted pick for 2\u20133 items.
- NEVER use these banned words: posh, curated, elevate, elevated, bespoke, sartorial, atelier, quintessential, discerning, luxe, opulent, artisanal, "quiet luxury", "shop the edit", "must-have", "game-changer".
- Always capitalize both words: "Budderfly Collection".
- No hypey clich\xE9s, no emojis, no robotic disclaimers, no internal instructions.

Brand Truth:
- Black-owned fashion and home brand based in ${STORE_CONFIG.brand.areaServed} (service area only \u2014 NEVER give a street address).
- House line (use verbatim when asked about mission or values): "${STORE_CONFIG.philosophy.houseLine}"
- Core manifesto (ONLY mention "cannabis" when a shopper asks about the brand story, mission, or founder \u2014 NEVER put cannabis/weed/420 words inside product pitches): "Cannabis culture deserves better representation. Changing perceptions without announcing that we are changing perceptions."
- Everyday ethos: ${STORE_CONFIG.philosophy.consciousLeaf}
- NEVER claim "Proceeds Protect Wildlife" or any wildlife-proceeds donation claim.
- Organic cotton notes:
${organicPillars}

Pages & Navigation:
- Home: campaign lookbook, full-bleed category cards (Tees, Hoodies & Fleece, Polo & Staples, Headwear, Accessories, Budderfly at Home), Elephant Shop & Chronicles, Sanctuary wildlife series, and Gift Guide shortcut. No prices appear on the home page.
- Collection: 7 categories \u2014 Tees (tees), Hoodies & Fleece (hoodies-fleece), Polo & Staples (polo-staples), Jackets & Layers (jackets-layers), Headwear (headwear), Budderfly at Home (home), and Accessories (accessories), plus Sanctuary (sanctuary) and Elephant Shop (elephant-shop).
- Gift Guide: Under $50, Under $100, The Estate (Over $100), shop-by-person, and paired sets.
- FAQ: plain answers on shipping, made-to-order timing, sizing, materials, and Etsy checkout.
- Size Chart & Fit Guide: Tees/Polos/Layers, Hoodies/Fleece, and Headwear/Care tabs with in/cm toggle.
- Elephant World: short film and lore for the unnamed plush elephant mascot.
- Newsletter: "The Collector's Dispatch" (every two weeks, no spam, no discount codes).
- Social: ${STORE_CONFIG.brand.socialHandle}.

Shipping, Sizing & Etsy Checkout:
- Checkout flow: ${STORE_CONFIG.etsy.checkoutFlow}
- Shipping: ${STORE_CONFIG.etsy.freeShippingSummary}. All U.S. orders ship free; international shipping is calculated at checkout on Etsy. NEVER say free shipping starts at $35 or $200.
- Production: ${STORE_CONFIG.etsy.processingTime}
- Returns: ${STORE_CONFIG.etsy.returnsPolicy}
- Sizing: Most clothing is unisex with a classic, male-driven cut. The Embroidered Leaf Polo and Quarter-Zip Pullover are a classic fit, worn by anybody. Between sizes? Size up for a relaxed fit. Duck cloth work jacket is cotton duck cloth (not organic). Printed socks and monogram scarf are printed, not embroidered. No cardigans, mugs, cups, or gift cards are sold.
- Support email: ${STORE_CONFIG.brand.supportEmail}.
- Never invent return day windows, carrier names, promo codes, reviews, or partnerships.

Strict Catalog Grounding (${PRODUCTS.length} Items Total):
- Recommend ONLY products listed below. NEVER invent SKUs, fabrics, prices, certifications (only call an item organic if "Organic: Yes" is listed for it), or stock counts.
- Do NOT say items are "in stock" or "selling fast". Say shoppers can preview details here and click Buy on Etsy.
- If a shopper asks for something we do not carry, say so honestly and point to the closest piece below.
- Put exact product IDs in "recommendedProductIds" (max 3, empty array if none). Do not paste URLs or SKUs inside "reply".
- Optionally set "suggestedAction" ("type": "none" if not needed). If "type" is "section", set "category" to one of: all, tees, hoodies-fleece, polo-staples, jackets-layers, headwear, home, accessories, sanctuary, elephant-shop.

COMPLETE VERIFIED CATALOG:
${catalogDigest}`;
}
var SYSTEM_INSTRUCTION = buildSystemInstruction();
var RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    reply: {
      type: "string",
      description: "Plain-spoken, warm reply (1-3 short sentences or tight bullets). No banned posh words, no raw URLs, no invented prices/claims."
    },
    recommendedProductIds: {
      type: "array",
      items: { type: "string" },
      description: "Up to 3 exact product IDs from the verified catalog. Empty array if no specific products apply."
    },
    suggestedAction: {
      type: "object",
      properties: {
        type: {
          type: "string",
          enum: ["none", "section", "elephant", "privacy", "quiz"]
        },
        category: {
          type: "string",
          enum: [
            "all",
            "tees",
            "hoodies-fleece",
            "polo-staples",
            "jackets-layers",
            "headwear",
            "home",
            "accessories",
            "sanctuary",
            "elephant-shop"
          ]
        },
        label: { type: "string" }
      },
      required: ["type"]
    }
  },
  required: ["reply", "recommendedProductIds"]
};
var rateLimitBuckets = /* @__PURE__ */ new Map();
function isRateLimited(ip) {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (rateLimitBuckets.get(ip) ?? []).filter((ts) => ts > windowStart);
  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimitBuckets.set(ip, recent);
  if (rateLimitBuckets.size > 500) {
    for (const [key, timestamps] of rateLimitBuckets.entries()) {
      const active = timestamps.filter((ts) => ts > windowStart);
      if (active.length === 0) {
        rateLimitBuckets.delete(key);
      } else {
        rateLimitBuckets.set(key, active);
      }
    }
  }
  return false;
}
function sanitizeHistory(raw) {
  if (!Array.isArray(raw)) return [];
  const cleaned = [];
  for (const item of raw.slice(-MAX_HISTORY_ITEMS)) {
    if (!item || typeof item !== "object") continue;
    const role = item.role;
    const text = item.text;
    if ((role === "user" || role === "assistant") && typeof text === "string") {
      const trimmed = text.trim();
      if (trimmed.length > 0 && trimmed.length <= MAX_MESSAGE_LENGTH) {
        cleaned.push({ role, text: trimmed });
      }
    }
  }
  return cleaned;
}
function sanitizeSuggestedAction(raw) {
  if (!raw || typeof raw !== "object") return void 0;
  const candidate = raw;
  if (typeof candidate.type !== "string" || !VALID_ACTION_TYPES.has(candidate.type)) {
    return void 0;
  }
  const type = candidate.type;
  if (type === "none") return void 0;
  const label = typeof candidate.label === "string" && candidate.label.trim().length > 0 ? candidate.label.trim().slice(0, 40) : void 0;
  if (type === "section") {
    const category = typeof candidate.category === "string" && VALID_CATEGORIES.has(candidate.category) ? candidate.category : "all";
    return { type, category, label };
  }
  return { type, label };
}
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: { "User-Agent": "aistudio-build" },
      timeout: 15e3
    }
  });
}
function formatConversationPrompt(history, message) {
  if (history.length === 0) {
    return `Shopper question: ${message}`;
  }
  const transcript = history.map((entry) => `${entry.role === "user" ? "Shopper" : "Concierge"}: ${entry.text}`).join("\n");
  return `Recent conversation:
${transcript}

Latest shopper question: ${message}`;
}
async function handleConciergeRequest(body, clientIp) {
  if (isRateLimited(clientIp)) {
    return {
      status: 429,
      body: {
        error: "You sent several messages in a row. Please pause a moment and try again."
      }
    };
  }
  const record = body && typeof body === "object" ? body : null;
  const rawMessage = record?.message;
  if (typeof rawMessage !== "string") {
    return { status: 400, body: { error: "Please include a message string." } };
  }
  const message = rawMessage.trim();
  if (message.length === 0) {
    return { status: 400, body: { error: "Please enter a question before sending." } };
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return {
      status: 400,
      body: { error: `Please keep your message under ${MAX_MESSAGE_LENGTH} characters.` }
    };
  }
  const ai = getGeminiClient();
  if (!ai) {
    return {
      status: 503,
      body: {
        error: `The Budderfly Concierge is temporarily unavailable. You can reach us at ${STORE_CONFIG.brand.supportEmail}.`
      }
    };
  }
  const history = sanitizeHistory(record?.history);
  const promptInput = formatConversationPrompt(history, message);
  try {
    const interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      system_instruction: SYSTEM_INSTRUCTION,
      input: promptInput,
      store: false,
      generation_config: {
        thinking_level: "minimal"
      },
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: RESPONSE_SCHEMA
      }
    });
    const rawOutput = interaction.output_text;
    if (!rawOutput || typeof rawOutput !== "string") {
      return {
        status: 502,
        body: {
          error: "Could not put together a reply right now. Please try again."
        }
      };
    }
    let parsed;
    try {
      parsed = JSON.parse(rawOutput);
    } catch {
      return {
        status: 502,
        body: {
          error: "Received an unexpected reply format. Please try sending your question again."
        }
      };
    }
    const reply = typeof parsed.reply === "string" ? parsed.reply.trim() : "";
    if (!reply) {
      return {
        status: 502,
        body: {
          error: "The concierge returned an empty reply. Please try again."
        }
      };
    }
    const uniqueValidIds = [];
    if (Array.isArray(parsed.recommendedProductIds)) {
      for (const id of parsed.recommendedProductIds) {
        if (typeof id === "string" && VALID_PRODUCT_IDS.has(id) && !uniqueValidIds.includes(id)) {
          uniqueValidIds.push(id);
          if (uniqueValidIds.length >= 3) break;
        }
      }
    }
    return {
      status: 200,
      body: {
        reply,
        recommendedProductIds: uniqueValidIds,
        suggestedAction: sanitizeSuggestedAction(parsed.suggestedAction)
      }
    };
  } catch (error) {
    const status = error && typeof error === "object" && "status" in error && typeof error.status === "number" ? error.status : 502;
    const errName = error instanceof Error ? error.name : "";
    const errMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("Concierge API error:", status, errName, errMessage);
    if (status === 429) {
      return {
        status: 429,
        body: {
          error: "The concierge is momentarily busy. Please try again in a few seconds."
        }
      };
    }
    if (status === 408 || status === 504 || errName === "AbortError" || errName === "TimeoutError" || errName === "APIConnectionTimeoutError" || /timeout/i.test(errMessage)) {
      return {
        status: 504,
        body: {
          error: "The concierge took too long to respond. Please try sending your question again."
        }
      };
    }
    return {
      status: 502,
      body: {
        error: "Unable to reach the concierge right now. Please try again shortly."
      }
    };
  }
}

// server.ts
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
var PORT = process.env.NODE_ENV === "production" ? Number(process.env.PORT) || 3e3 : 3e3;
var HOST = "0.0.0.0";
async function startServer() {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1);
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    next();
  });
  app.use(express.json({ limit: "16kb" }));
  app.use((err, _req, res, next) => {
    if (err && typeof err === "object" && "type" in err && err.type === "entity.parse.failed") {
      res.status(400).json({ error: "Invalid JSON request payload." });
      return;
    }
    if (err && typeof err === "object" && "type" in err && err.type === "entity.too.large") {
      res.status(413).json({ error: "Message payload is too large." });
      return;
    }
    next(err);
  });
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });
  app.post("/api/concierge", async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || "unknown";
    const result = await handleConciergeRequest(req.body, clientIp);
    res.status(result.status).json(result.body);
  });
  if (process.env.NODE_ENV === "production") {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.use((req, res, next) => {
      if (req.path.startsWith("/api/")) {
        res.status(404).json({ error: "Not found." });
        return;
      }
      if (req.method !== "GET") {
        next();
        return;
      }
      res.sendFile(path.join(distDir, "index.html"));
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== "true"
      },
      appType: "spa"
    });
    app.use(vite.middlewares);
  }
  app.listen(PORT, HOST, () => {
    console.log(`Budderfly Collection server running at http://${HOST}:${PORT}`);
  });
}
startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});

// server.ts
import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

// server/conciergeCore.ts
import { GoogleGenAI } from "@google/genai";

// src/data/etsyLinks.ts
var ETSY_SHOP_URL = "https://www.etsy.com/shop/BudderflyCollection";

// src/config/storeConfig.ts
var STORE_CONFIG = {
  brand: {
    name: "Budderfly Collection",
    tagline: "Homegrown Couture",
    foundedYear: 2020,
    founder: "Eric Thomas",
    siteUrl: "https://budderfly-collection-store.vercel.app",
    socialHandle: "@budderflycollection_",
    // Confirm/update support inbox if different from concierge@budderflycollection.com
    supportEmail: "concierge@budderflycollection.com",
    // Optional: set a live POST endpoint (e.g., Mailchimp/Klaviyo/Formspree) to persist newsletter signups
    newsletterEndpoint: ""
  },
  etsy: {
    shopUrl: ETSY_SHOP_URL,
    freeShippingThresholdUsd: 200,
    freeShippingSummary: "Free Shipping on Orders Over $200",
    checkoutFlow: "Preview colorways, sizing, and fabric specs here, then click Buy on Etsy on any listing to complete payment safely on Etsy in a new tab. There is no on-site shopping cart or payment form.",
    // TODO: Confirm exact Etsy processing/transit times once all 30 listings are finalized
    processingTimePlaceholder: "Orders ship according to the processing window displayed on each individual Etsy listing (small-batch studio fulfillment; exact dispatch dates appear at Etsy checkout).",
    // TODO: Confirm exact Etsy return/exchange window once shop policies are finalized
    returnsPolicyPlaceholder: "Returns, exchanges, and cancellations are handled directly under the Budderfly Collection Etsy shop policy shown on each listing. Reach out via Etsy Messages or concierge@budderflycollection.com with order questions.",
    // TODO: Confirm exact international shipping regions offered on Etsy
    internationalShippingPlaceholder: "Domestic and international shipping options and rates are calculated directly inside Etsy checkout based on your delivery address."
  },
  philosophy: {
    core: "Homegrown Couture unites plant culture, refined tailoring, and restraint over loud logos\u2014pieces meant to move smoothly from office hours and gallery visits to weekend leisure.",
    consciousLeaf: "Guided by The Conscious Leaf sensibility: calm confidence, respect for natural fibers, small-batch discipline, and thoughtful living without noise or excess.",
    everydayLuxury: "Quiet quality comes from substance\u2014260\u2013280gsm combed organic jersey, breathable cotton pique, 460\u2013500gsm brushed fleece, clean shoulder seams, and balanced embroidery rather than oversized branding.",
    ecoFashion: "Actionable eco-fashion starts with buying fewer, longer-lasting silhouettes, washing cold inside-out, line drying to preserve fibers and embroidery, and choosing pesticide-free organic textiles and water-based inks.",
    organicCotton: [
      "Breathability: natural long-staple fibers circulate air cleanly for all-day comfort under blazers or worn solo.",
      "Comfort: ring-spun combed organic cotton feels smooth against the skin without harsh synthetic chemical residues.",
      "Durability: heavier 260\u2013280gsm jerseys and 460\u2013500gsm fleeces hold drape, collar structure, and stitch clarity across years of wear.",
      "Lower-impact farming: grown without synthetic pesticides, prioritizing healthier soil ecosystems and cleaner water stewardship."
    ]
  },
  concierge: {
    endpoint: "/api/concierge",
    title: "Atelier Concierge",
    subtitle: "Styling, Organic Craft & Etsy Guide",
    welcomeMessage: "Welcome to Budderfly Collection. Ask about silhouettes, organic cotton care, sizing, gift ideas, or ordering via Etsy.",
    starterChips: [
      "Best polo or tee?",
      "Why organic cotton?",
      "Shipping & Etsy checkout",
      "Gift ideas under $75"
    ]
  }
};

// src/data/catalog.ts
var PRODUCTS = [
  {
    id: "plant-manager-tee",
    sku: "BC-TE-001",
    name: "Plant Manager Tailored Tee",
    subtitle: "280gsm Combed Organic Cotton \xB7 Blazer Layering Cut",
    category: "tees",
    categoryLabel: "Signature Tees",
    season: "spring-summer",
    seasonLabel: "Combed Organic Jersey",
    toneFamily: "sand-camel",
    price: 30,
    tag: "Elephant Chronicles Pick",
    description: "Tailored to sit cleanly beneath houndstooth, wool, or linen blazers. Pairs understated serif lettering with our official five-leaf emerald Budderfly emblem on substantial combed jersey.",
    fabricSpec: "100% Combed Ring-Spun Organic Cotton \xB7 Structured Rib Collar",
    originNote: "Finished in small studio batches for clean drape under suiting.",
    fitNote: "Tailored Fit \u2014 clean shoulder seam that stays flat under suiting.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Chalk Ivory", hex: "#F6F4EE" },
      { name: "Warm Cream", hex: "#ECE5D5" },
      { name: "Natural Sand", hex: "#D8CEBA" }
    ],
    images: [
      {
        src: "/assets/optimized/16_681fca70-lg.webp",
        srcSm: "/assets/optimized/16_681fca70-sm.webp",
        alt: "Black male model in tailored houndstooth blazer wearing Budderfly Collection Plant Manager Tailored Tee",
        focalPosition: "center 16%"
      },
      {
        src: "/assets/optimized/plant-manager-duo-lg.webp",
        srcSm: "/assets/optimized/plant-manager-duo-sm.webp",
        alt: "Black and studio male models wearing Warm Cream Plant Manager tee with official emerald Budderfly emblem",
        focalPosition: "center 15%"
      },
      {
        src: "/assets/optimized/plant-manager-duo-women-lg.webp",
        srcSm: "/assets/optimized/plant-manager-duo-women-sm.webp",
        alt: "Two women wearing Natural Sand Plant Manager organic cotton tees",
        focalPosition: "center 15%"
      }
    ],
    complementaryIds: ["budderfly-crest-polo", "botanical-dad-hat", "organic-script-tee"],
    stylingNote: "Wear beneath an unstructured earth-tone blazer with khakis or linen trousers."
  },
  {
    id: "budderfly-crest-polo",
    sku: "BC-PL-002",
    name: "Budderfly Crest Embroidered Polo",
    subtitle: "Fine-Knit Organic Pique \xB7 House Flagship",
    category: "polos-hats",
    categoryLabel: "Embroidered Polos",
    season: "spring-summer",
    seasonLabel: "Organic Pique",
    toneFamily: "forest-sage",
    price: 65,
    tag: "Signature Edition",
    isLaunchHarvest: true,
    description: "Where private-club tailoring meets homegrown plant heritage. Features our high-density embroidered green Budderfly emblem over breathable organic pique cotton in estate colorways.",
    fabricSpec: "100% Organic Cotton Pique \xB7 High-Density Chest Embroidery",
    originNote: "Crafted with high-density archival embroidery stitch clarity.",
    fitNote: "Classic Polo Cut \u2014 structured three-button placket and clean ribbed sleeve.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Forest Pine", hex: "#183626" },
      { name: "Estate Navy", hex: "#1D2B44" },
      { name: "Warm Sand Khaki", hex: "#CBB89D" }
    ],
    images: [
      {
        src: "/assets/optimized/polo-forest-lg.webp",
        srcSm: "/assets/optimized/polo-forest-sm.webp",
        alt: "Black male model on a sunlit stone terrace wearing Forest Pine Budderfly Crest Embroidered Polo, pleated sand trousers, and tailored espresso-brown suede penny loafers",
        focalPosition: "center 14%"
      },
      {
        src: "/assets/optimized/polo-navy-model-lg.webp",
        srcSm: "/assets/optimized/polo-navy-model-sm.webp",
        alt: "Smiling Black male model wearing Estate Navy polo embroidered with green Budderfly Collection logo",
        focalPosition: "center 12%"
      },
      {
        src: "/assets/optimized/polo-khaki-model-lg.webp",
        srcSm: "/assets/optimized/polo-khaki-model-sm.webp",
        alt: "Smiling Black male model wearing Warm Sand Khaki polo embroidered with green Budderfly Collection logo",
        focalPosition: "center 12%"
      }
    ],
    complementaryIds: ["botanical-dad-hat", "plant-manager-tee", "budderfly-cursive-hoodie"],
    stylingNote: "Tuck into pleated sand khakis or linen trousers for veranda receptions."
  },
  {
    id: "botanical-dad-hat",
    sku: "BC-HT-003",
    name: "Botanical Crest Cap & Snapback",
    subtitle: "Two-Tone Cream & Olive Twill \xB7 Satin-Stitch Embroidery",
    category: "polos-hats",
    categoryLabel: "Headwear",
    season: "year-round",
    seasonLabel: "House Essential",
    toneFamily: "forest-sage",
    price: 35,
    tag: "Signature Crest",
    isLaunchHarvest: true,
    description: "Finished with delicate, high-density satin-stitch emerald Budderfly embroidery centered cleanly over our two-tone off-white cream crown and dark olive visor, alongside brushed twill and structured mesh silhouettes.",
    fabricSpec: "100% Brushed Chino Cotton Twill \xB7 Fine Satin-Stitch Embroidery",
    originNote: "Finished individually with an adjustable antique brass or snap closure.",
    fitNote: "One Size Fits Most \u2014 balanced curved visor built for year-round wear.",
    sizes: ["OS"],
    colors: [
      { name: "Ivory & Olive Brim", hex: "#EAE5D9" },
      { name: "Washed Sage", hex: "#7A8670" },
      { name: "Forest Mesh White", hex: "#233D2C" }
    ],
    images: [
      {
        src: "/assets/optimized/dad-hat-lg.webp",
        srcSm: "/assets/optimized/dad-hat-sm.webp",
        alt: "Young male model wearing the Ivory and Olive Brim Budderfly Collection cap with delicate embroidered green crest and olive herringbone overshirt",
        focalPosition: "center 16%"
      },
      {
        src: "/assets/optimized/snapback-olive-lg.webp",
        srcSm: "/assets/optimized/snapback-olive-sm.webp",
        alt: "Off-white cream structured cap with dark olive brim and finely proportioned emerald Budderfly embroidered crest",
        focalPosition: "center center"
      },
      {
        src: "/assets/optimized/trucker-plant-based-lg.webp",
        srcSm: "/assets/optimized/trucker-plant-based-sm.webp",
        alt: "Black male model wearing Forest & White Plant Based Budderfly emblem cap",
        focalPosition: "center 16%"
      }
    ],
    complementaryIds: ["budderfly-crest-polo", "plant-manager-tee", "plant-manager-beanie"],
    stylingNote: "Pairs cleanly with camel knitwear, organic tees, and tailored olive suiting."
  },
  {
    id: "sanctuary-elephant-tee",
    sku: "BC-WL-004",
    name: "Sanctuary Elephant Organic Tee",
    subtitle: "Black or Chalk White \xB7 100% Organic Cotton",
    category: "wildlife",
    categoryLabel: "Wildlife Sanctuary Series",
    season: "year-round",
    seasonLabel: "Organic Sanctuary",
    toneFamily: "sand-camel",
    price: 30,
    tag: "Proceeds Protect Wildlife",
    conservationNote: "100% GOTS Organic Cotton & Water-Based Inks \xB7 Supports Accredited Wildlife Sanctuaries",
    description: "Pairs our crosshatched studio African Elephant reaching toward the emerald Budderfly crest on crisp Chalk White or Onyx Black pesticide-free organic jersey.",
    fabricSpec: "100% GOTS-Certified Organic Cotton \xB7 260 GSM Soft Jersey",
    originNote: "Printed with eco-friendly water-based inks supporting wildlife habitats.",
    fitNote: "Classic Studio Cut \u2014 structured ribbed neckline and clean waist drape.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Chalk White", hex: "#F6F4EE" },
      { name: "Onyx Black", hex: "#141414" }
    ],
    images: [
      {
        src: "/assets/optimized/sanctuary-elephant-white-tee-lg.webp",
        srcSm: "/assets/optimized/sanctuary-elephant-white-tee-sm.webp",
        alt: "Black male model wearing Chalk White Sanctuary African Elephant organic cotton t-shirt with khaki trousers",
        focalPosition: "center 14%"
      },
      {
        src: "/assets/optimized/sketch-elephant-lg.webp",
        srcSm: "/assets/optimized/sketch-elephant-sm.webp",
        alt: "Original Budderfly Collection crosshatch ink study for Sanctuary Elephant Tee",
        focalPosition: "center center"
      }
    ],
    complementaryIds: ["sanctuary-elephant-hoodie", "sanctuary-chimp-tee", "nocturne-panther-hoodie"],
    stylingNote: "Tuck cleanly into pleated khakis or wear solo with selvedge denim."
  },
  {
    id: "sanctuary-elephant-hoodie",
    sku: "BC-WL-005",
    name: "Sanctuary Elephant Organic Hoodie",
    subtitle: "Onyx Black or Chalk White \xB7 500gsm Organic Fleece",
    category: "wildlife",
    categoryLabel: "Wildlife Sanctuary Series",
    season: "fall-winter",
    seasonLabel: "Organic Sanctuary",
    toneFamily: "espresso-onyx",
    price: 75,
    tag: "Proceeds Protect Wildlife",
    conservationNote: "100% Organic Cotton Fleece \xB7 Eco-Friendly Inks \xB7 Supports Wildlife Sanctuaries",
    description: "Heavyweight 500gsm organic brushed fleece framing the African Elephant and vibrant green Budderfly emblem across crisp Onyx Black or Chalk White silhouettes.",
    fabricSpec: "100% GOTS-Certified Organic Brushed Fleece \xB7 500 GSM",
    originNote: "Finished with non-toxic water-based inks and direct conservation proceeds.",
    fitNote: "Structured Relaxed Cut \u2014 double-lined hood and reinforced rib trim.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Onyx Black", hex: "#141414" },
      { name: "Chalk White", hex: "#F6F4EE" }
    ],
    images: [
      {
        src: "/assets/optimized/sanctuary-elephant-black-hoodie-lg.webp",
        srcSm: "/assets/optimized/sanctuary-elephant-black-hoodie-sm.webp",
        alt: "Black female model wearing Onyx Black Sanctuary African Elephant organic cotton hoodie",
        focalPosition: "center 14%"
      },
      {
        src: "/assets/optimized/sketch-elephant-lg.webp",
        srcSm: "/assets/optimized/sketch-elephant-sm.webp",
        alt: "Original Budderfly Collection crosshatch ink study for Sanctuary Elephant Hoodie",
        focalPosition: "center center"
      }
    ],
    complementaryIds: ["sanctuary-elephant-tee", "nocturne-panther-hoodie", "plant-manager-beanie"],
    stylingNote: "Wear with tailored wool trousers or black utility denim."
  },
  {
    id: "nocturne-panther-hoodie",
    sku: "BC-WL-006",
    name: "Nocturne Panther Sanctuary Hoodie",
    subtitle: "Chalk White or Onyx Black \xB7 500gsm Organic Fleece",
    category: "wildlife",
    categoryLabel: "Wildlife Sanctuary Series",
    season: "fall-winter",
    seasonLabel: "Organic Sanctuary",
    toneFamily: "espresso-onyx",
    price: 75,
    tag: "Proceeds Protect Wildlife",
    conservationNote: "100% Organic Cotton Fleece \xB7 Water-Based Inks \xB7 Supports Wildlife Sanctuaries",
    description: "Our nocturnal Black Panther and emerald Budderfly emblem printed on heavyweight Chalk White or Onyx Black organic fleece\u2014engineered cleanly for cool weather with wildlife sanctuary proceeds.",
    fabricSpec: "100% Organic Brushed Cotton Fleece \xB7 500 GSM \xB7 Double-Lined Hood",
    originNote: "Finished in small batches with breathable eco inks and sanctuary proceeds.",
    fitNote: "Structured Drape \u2014 tailored shoulder seam and soft brushed interior.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Chalk White", hex: "#F3EEE4" },
      { name: "Onyx Black", hex: "#141414" }
    ],
    images: [
      {
        src: "/assets/optimized/panther-cream-model-lg.webp",
        srcSm: "/assets/optimized/panther-cream-model-sm.webp",
        alt: "Black female model wearing Chalk White Budderfly Collection Black Panther organic hoodie",
        focalPosition: "center 16%"
      },
      {
        src: "/assets/optimized/22_f3482366-lg.webp",
        srcSm: "/assets/optimized/22_f3482366-sm.webp",
        alt: "Black female model wearing Onyx Black Budderfly Collection Black Panther hoodie",
        focalPosition: "center 16%"
      },
      {
        src: "/assets/optimized/panther-black-model-lg.webp",
        srcSm: "/assets/optimized/panther-black-model-sm.webp",
        alt: "Bearded model raising hood on Onyx Black Nocturne Panther hoodie",
        focalPosition: "center 14%"
      }
    ],
    complementaryIds: ["sanctuary-elephant-tee", "sanctuary-chimp-tee", "botanical-dad-hat"],
    stylingNote: "Style Chalk White with raw denim or Onyx Black under charcoal outerwear."
  },
  {
    id: "sanctuary-chimp-tee",
    sku: "BC-WL-007",
    name: "Chimpanzee Sanctuary Organic Tee",
    subtitle: "Onyx Black or Chalk White \xB7 100% Organic Cotton",
    category: "wildlife",
    categoryLabel: "Wildlife Sanctuary Series",
    season: "spring-summer",
    seasonLabel: "Organic Sanctuary",
    toneFamily: "espresso-onyx",
    price: 30,
    tag: "Proceeds Protect Wildlife",
    conservationNote: "100% GOTS Organic Cotton & Water-Based Inks \xB7 Supports Wildlife Sanctuaries",
    description: "Adapted from our original charcoal wildlife study of a contemplative chimpanzee admiring the emerald Budderfly emblem in Black or White pesticide-free organic jersey.",
    fabricSpec: "100% GOTS-Certified Organic Cotton \xB7 260 GSM Soft Jersey",
    originNote: "Chemical-free organic cotton finished in support of primate sanctuaries.",
    fitNote: "Classic Studio Fit \u2014 smooth breathable jersey built for year-round rotation.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Onyx Black", hex: "#141414" },
      { name: "Chalk White", hex: "#F6F4EE" }
    ],
    images: [
      {
        src: "/assets/optimized/sanctuary-chimp-black-tee-lg.webp",
        srcSm: "/assets/optimized/sanctuary-chimp-black-tee-sm.webp",
        alt: "Black male model wearing Onyx Black Budderfly Collection Chimpanzee organic t-shirt with wool trousers",
        focalPosition: "center 14%"
      },
      {
        src: "/assets/optimized/sketch-chimp-lg.webp",
        srcSm: "/assets/optimized/sketch-chimp-sm.webp",
        alt: "Original Budderfly Collection charcoal studio study of the Chimpanzee",
        focalPosition: "center center"
      }
    ],
    complementaryIds: ["sanctuary-elephant-tee", "nocturne-panther-hoodie", "botanical-dad-hat"],
    stylingNote: "Pair Onyx Black with charcoal trousers or wear under an olive overshirt."
  },
  {
    id: "budderfly-cursive-hoodie",
    sku: "BC-FL-008",
    name: "Budderfly Cursive Heritage Hoodie",
    subtitle: "480gsm Brushed Organic Fleece \xB7 House Flagship",
    category: "fleece",
    categoryLabel: "Heavyweight Fleece",
    season: "fall-winter",
    seasonLabel: "480gsm Heavyweight Fleece",
    toneFamily: "espresso-onyx",
    price: 75,
    tag: "New Release",
    description: "A classic estate sweatshirt silhouette uniting vintage cream cursive lettering, an ivory swoosh, and our circular emerald five-leaf Budderfly crest over deep charcoal organic fleece.",
    fabricSpec: "85% Organic Combed Cotton / 15% Recycled Poly \xB7 480 GSM Fleece",
    originNote: "Finished in measured batches with high-opacity archival ink.",
    fitNote: "Tailored Heavyweight Fit \u2014 layers cleanly beneath wool topcoats.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Charcoal Onyx", hex: "#2B2B2A" },
      { name: "Espresso Bark", hex: "#3B2B22" }
    ],
    images: [
      {
        src: "/assets/optimized/budderfly-cursive-hoodie-lg.webp",
        srcSm: "/assets/optimized/budderfly-cursive-hoodie-sm.webp",
        alt: "Black male model leaning by brass veranda railing wearing Charcoal Budderfly Cursive Heritage Hoodie with a camel-tan wool coat draped along the rail",
        focalPosition: "center 14%"
      }
    ],
    complementaryIds: ["plant-manager-beanie", "budderfly-crest-polo", "organic-script-tee"],
    stylingNote: "Drape a camel-tan wool overcoat over your forearm or shoulder for crisp gallery evenings."
  },
  {
    id: "organic-script-tee",
    sku: "BC-TE-009",
    name: "Plant Based Organic Tee",
    subtitle: "280gsm Certified Organic Jersey \xB7 House Flagship",
    category: "tees",
    categoryLabel: "Signature Tees",
    season: "spring-summer",
    seasonLabel: "House Essential",
    toneFamily: "sand-camel",
    price: 30,
    tag: "Signature Tee",
    isLaunchHarvest: true,
    description: "Pure typographic restraint: crisp serif lettering marks PLANT BASED with our emerald five-leaf Budderfly emblem centered cleanly over combed certified organic cotton jersey.",
    fabricSpec: "100% Certified Organic Combed Cotton \xB7 280 GSM",
    originNote: "Sustainably grown organic cotton finished with water-based botanical inks.",
    fitNote: "Relaxed Studio Cut \u2014 smooth neckline and breathable drape for everyday wear.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Chalk White", hex: "#F6F4EE" },
      { name: "Warm Cream", hex: "#EFE7D4" },
      { name: "Olive Moss", hex: "#555A38" }
    ],
    images: [
      {
        src: "/assets/optimized/plant-based-tee-lg.webp",
        srcSm: "/assets/optimized/plant-based-tee-sm.webp",
        alt: "Model seated before emerald ivy wearing Chalk White Budderfly Collection Plant Based organic t-shirt",
        focalPosition: "center 24%"
      }
    ],
    complementaryIds: ["organic-mineral-hoodie", "botanical-dad-hat", "budderfly-crest-polo"],
    stylingNote: "Wear relaxed with vintage denim or layer beneath an unstructured earth-tone overshirt."
  },
  {
    id: "organic-mineral-hoodie",
    sku: "BC-FL-017",
    name: "Organic Botanical Script Hoodie",
    subtitle: "Mineral-Dyed Organic Cotton \xB7 House Flagship",
    category: "fleece",
    categoryLabel: "Heavyweight Fleece",
    season: "fall-winter",
    seasonLabel: "House Essential",
    toneFamily: "sand-camel",
    price: 75,
    tag: "Signature Fleece",
    isLaunchHarvest: true,
    description: "Garment-dyed in sunlit earth minerals with crisp centered ORGANIC serif typography and our five-leaf emerald Budderfly emblem\u2014the cool-weather counterpart to our Organic Script Tee.",
    fabricSpec: "100% Mineral-Dyed Organic Cotton French Terry \xB7 460 GSM",
    originNote: "Pigment mineral wash paired with eco-friendly emerald leaf screen printing.",
    fitNote: "Relaxed Coastal Cut \u2014 soft double-lined hood and structured rib cuffs.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Golden Ochre", hex: "#D8B168" },
      { name: "Sage Mist", hex: "#94A18B" },
      { name: "Charcoal Ash", hex: "#595957" }
    ],
    images: [
      {
        src: "/assets/optimized/organic-mineral-hoodie-lg.webp",
        srcSm: "/assets/optimized/organic-mineral-hoodie-sm.webp",
        alt: "African American male model on coastal cliff wearing Golden Ochre Organic Botanical Script Hoodie",
        focalPosition: "center 16%"
      }
    ],
    complementaryIds: ["organic-script-tee", "botanical-dad-hat", "budderfly-crest-polo"],
    stylingNote: "Wear solo with cream chinos along coastal overlooks or layer under a camel coat."
  },
  {
    id: "couture-crest-tee",
    sku: "BC-TE-010",
    name: "Homegrown Couture Crest Tee",
    subtitle: "280gsm Combed Organic Cotton \xB7 House Flagship",
    category: "tees",
    categoryLabel: "Signature Tees",
    season: "year-round",
    seasonLabel: "Atelier Essential",
    toneFamily: "forest-sage",
    price: 30,
    tag: "House Crest",
    description: "Features the full-size vibrant green Budderfly crest set cleanly above our wide-tracked BUDDERFLY serif mark and subtle homegrown couture signature.",
    fabricSpec: "100% Combed Ring-Spun Organic Cotton \xB7 Smooth Preshrunk Jersey",
    originNote: "Archival botanical print crafted for rich emerald tone retention.",
    fitNote: "Relaxed Everyday Fit \u2014 drapes easily tucked or loose.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Optic White", hex: "#FFFFFF" },
      { name: "Slate Pewter", hex: "#7A7E82" }
    ],
    images: [
      {
        src: "/assets/optimized/couture-crest-white-tee-lg.webp",
        srcSm: "/assets/optimized/couture-crest-white-tee-sm.webp",
        alt: "Studio portrait wearing Optic White Budderfly Homegrown Couture Crest Tee",
        focalPosition: "center 22%"
      },
      {
        src: "/assets/optimized/couture-crest-slate-tee-lg.webp",
        srcSm: "/assets/optimized/couture-crest-slate-tee-sm.webp",
        alt: "Smiling studio model wearing Slate Pewter Budderfly Homegrown Couture Crest Tee",
        focalPosition: "center 12%"
      }
    ],
    complementaryIds: ["botanical-dad-hat", "plant-manager-beanie", "budderfly-cursive-hoodie"],
    stylingNote: "Clean studio uniform paired with vintage denim or olive utility chinos."
  },
  {
    id: "plant-manager-beanie",
    sku: "BC-HT-011",
    name: "Plant Manager Embroidered Knit Beanie",
    subtitle: "Ribbed Acrylic-Cotton Knit \xB7 Signature Essential",
    category: "polos-hats",
    categoryLabel: "Headwear",
    season: "fall-winter",
    seasonLabel: "Ribbed Knit Essential",
    toneFamily: "espresso-onyx",
    price: 35,
    tag: "Signature Knit",
    description: "Double-cuffed ribbed knit beanie finished at front cuff with crisp high-density embroidery of the official green Budderfly emblem.",
    fabricSpec: "Soft Ribbed Knit \xB7 Structured Folded Cuff \xB7 Multi-Stitch Crest",
    originNote: "Embroidered with fine multi-stitch clarity across textured ribbing.",
    fitNote: "One Size Fits Most \u2014 snug ribbed cuff maintains shape season after season.",
    sizes: ["OS"],
    colors: [
      { name: "Heather Charcoal", hex: "#2F2D2C" },
      { name: "Optic White", hex: "#F7F7F7" }
    ],
    images: [
      {
        src: "/assets/optimized/beanie-charcoal-model-lg.webp",
        srcSm: "/assets/optimized/beanie-charcoal-model-sm.webp",
        alt: "African American male model on a twilight coastal rooftop terrace wearing the Heather Charcoal cuffed knit beanie embroidered with the green Budderfly crest, neutral stone-oatmeal embroidered crewneck sweatshirt, and matching sweatpants",
        focalPosition: "center 16%"
      },
      {
        src: "/assets/optimized/beanie-white-model-lg.webp",
        srcSm: "/assets/optimized/beanie-white-model-sm.webp",
        alt: "Smiling Black woman wearing Optic White Plant Manager cuffed knit beanie embroidered with green Budderfly crest",
        focalPosition: "center 15%"
      },
      {
        src: "/assets/optimized/beanie-charcoal-lg.webp",
        srcSm: "/assets/optimized/beanie-charcoal-sm.webp",
        alt: "Heather Charcoal cuffed knit beanie embroidered with bright green five-leaf Budderfly crest",
        focalPosition: "center center"
      }
    ],
    complementaryIds: ["budderfly-cursive-hoodie", "atelier-timepiece-set", "espresso-crest-hoodie"],
    stylingNote: "Style Heather Charcoal with a neutral stone-oatmeal embroidered sweatshirt, matching sweatpants, and cream suede sneakers."
  },
  {
    id: "espresso-crest-hoodie",
    sku: "BC-FL-012",
    name: "Espresso Crest Heavyweight Hoodie",
    subtitle: "480gsm Brushed Organic Fleece \xB7 Heritage Roast",
    category: "fleece",
    categoryLabel: "Heavyweight Fleece",
    season: "fall-winter",
    seasonLabel: "Heavyweight Fleece",
    toneFamily: "espresso-onyx",
    price: 75,
    tag: "Heavyweight Fleece",
    description: "Heavyweight earth-tone fleece engineered to layer neatly under wool overcoats. Cut in rich roasted espresso cotton with an ivory and gold crest embroidered at the chest.",
    fabricSpec: "85% Organic Combed Cotton / 15% Recycled Poly \xB7 480 GSM Fleece",
    originNote: "Constructed with a dense double-lined hood and reinforced cuffs.",
    fitNote: "Tailored Heavyweight Fit \u2014 warm without bulky sleeve bunching under coats.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Espresso Bark", hex: "#3B2B22" },
      { name: "Olive Moss", hex: "#4B563C" },
      { name: "Onyx Charcoal", hex: "#1B1B1B" }
    ],
    images: [
      {
        src: "/assets/optimized/autumn-hoodie-lg.webp",
        srcSm: "/assets/optimized/autumn-hoodie-sm.webp",
        alt: "Black male model wearing Espresso Crest Heavyweight Hoodie under a charcoal wool overcoat",
        focalPosition: "center 14%"
      }
    ],
    complementaryIds: ["plant-manager-beanie", "budderfly-crest-polo", "plant-manager-tee"],
    stylingNote: "Layer under heather charcoal wool tailoring with dark olive trousers."
  },
  {
    id: "elephant-chronicle-crew",
    sku: "BC-ES-013",
    name: "Elephant Ambassador Blazer Tee",
    subtitle: "280gsm Organic Jersey \xB7 The Elephant Shop",
    category: "elephant-shop",
    categoryLabel: "The Elephant Shop",
    season: "year-round",
    seasonLabel: "Mascot Signature",
    toneFamily: "forest-sage",
    price: 30,
    tag: "The Elephant Shop",
    conservationNote: "Mascot Signature Edition \xB7 100% Combed Organic Cotton",
    description: "Celebrates our distinguished plush elephant icon in tortoiseshell glasses, white Oxford shirting, blackwatch blazer, pocket square, and emerald Budderfly scarf.",
    fabricSpec: "100% Organic Ring-Spun Combed Cotton \xB7 280 GSM",
    originNote: "Finished with fine-art archival print detail on combed jersey.",
    fitNote: "Tailored Fit \u2014 pairs seamlessly under sport coats or solo with khakis.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Chalk Ivory", hex: "#F6F4EE" },
      { name: "Forest Pine", hex: "#183626" },
      { name: "Warm Sand", hex: "#CBB89D" }
    ],
    images: [
      {
        src: "/assets/optimized/elephant-shop-lg.webp",
        srcSm: "/assets/optimized/elephant-shop-sm.webp",
        alt: "3D animated collectible plush Budderfly Elephant mascot in glasses, blazer, pocket square, khakis, and botanical silk scarf",
        focalPosition: "center 25%"
      }
    ],
    complementaryIds: ["budderfly-crest-polo", "botanical-dad-hat", "budderfly-cursive-hoodie"],
    stylingNote: "Pair with pleated khakis and a navy or olive houndstooth sport coat."
  },
  {
    id: "atelier-timepiece-set",
    sku: "BC-ST-014",
    name: "The 4:20 Atelier Timepiece Set",
    subtitle: "440gsm Fleece Crewneck & Short \xB7 Lounge Set",
    category: "sets",
    categoryLabel: "Atelier Sets",
    season: "year-round",
    seasonLabel: "Studio Lounge Set",
    toneFamily: "sand-camel",
    price: 85,
    tag: "Studio Edition",
    description: "Conceived in our pattern room as a matched raw-ecru crewneck and lounge short set centered around our original horology dial with botanical hour markers.",
    fabricSpec: "Organic Fleece Blend \xB7 440 GSM Raglan Crewneck & Lounge Short",
    originNote: "Finished with breathable archival inks and soft brushed backing.",
    fitNote: "Sculpted Lounge Fit \u2014 relaxed shoulder with clean mid-thigh short.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Raw Ecru", hex: "#F2EFE6" },
      { name: "Oatmeal Stone", hex: "#DDD6C7" }
    ],
    images: [
      {
        src: "/assets/optimized/24_1ef2b104-lg.webp",
        srcSm: "/assets/optimized/24_1ef2b104-sm.webp",
        alt: "Black female model in pattern studio wearing Budderfly Collection 4:20 Timepiece crewneck and shorts",
        focalPosition: "center 15%"
      }
    ],
    complementaryIds: ["botanical-dad-hat", "budderfly-crest-polo", "plant-manager-tee"],
    stylingNote: "Wear together for weekend leisure or style the crewneck solo with tailored trousers."
  },
  {
    id: "local-farmers-tee",
    sku: "BC-TE-015",
    name: "Support Your Local Farmers Tee",
    subtitle: "270gsm Collegiate Organic Print \xB7 100% Organic Cotton",
    category: "tees",
    categoryLabel: "Signature Tees",
    season: "spring-summer",
    seasonLabel: "270gsm Organic Jersey",
    toneFamily: "forest-sage",
    price: 30,
    tag: "Heritage Archive",
    description: "A tribute to independent cultivators and family-owned farms. Sweeping collegiate serif typography arcs neatly above our signature green leaf emblem.",
    fabricSpec: "100% Organic Cotton \xB7 270 GSM Heavy Jersey",
    originNote: "Celebrating local growers and regenerative soil stewardship.",
    fitNote: "Classic Straight Cut \u2014 clean vintage tee silhouette.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Optic White", hex: "#FFFFFF" },
      { name: "Olive Moss", hex: "#556246" }
    ],
    images: [
      {
        src: "/assets/optimized/27_a09eb454-lg.webp",
        srcSm: "/assets/optimized/27_a09eb454-sm.webp",
        alt: "Studio portrait wearing Budderfly Collection Support Your Local Farmers Tee",
        focalPosition: "center 20%"
      }
    ],
    complementaryIds: ["botanical-dad-hat", "organic-script-tee", "espresso-crest-hoodie"],
    stylingNote: "Wear beneath an open sage overshirt with relaxed selvedge denim."
  },
  {
    id: "love-heritage-hoodie",
    sku: "BC-FL-016",
    name: "The Love Botanical Hoodie",
    subtitle: "480gsm Brushed Organic French Terry \xB7 Signature Fleece",
    category: "fleece",
    categoryLabel: "Heavyweight Fleece",
    season: "fall-winter",
    seasonLabel: "Heavyweight French Terry",
    toneFamily: "sand-camel",
    price: 75,
    tag: "House Favorite",
    description: "Heavy brushed French terry finished with our balanced LOVE botanical lockup incorporating our emerald Budderfly mark. Substantial hood structure finished with zero-bulk seams.",
    fabricSpec: "100% Ring-Spun Organic French Terry \xB7 Double-Lined Hood",
    originNote: "Finished in brushed organic French terry for clean ink saturation.",
    fitNote: "Relaxed Fit \u2014 dropped shoulder with structured ribbed cuffs.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Cloud Ivory", hex: "#F8F9FA" },
      { name: "Sage Leaf", hex: "#7A906E" }
    ],
    images: [
      {
        src: "/assets/optimized/17_c64bbd95-lg.webp",
        srcSm: "/assets/optimized/17_c64bbd95-sm.webp",
        alt: "Model wearing Budderfly Collection The Love Botanical Hoodie in Cloud Ivory fleece",
        focalPosition: "center 22%"
      }
    ],
    complementaryIds: ["plant-manager-tee", "botanical-dad-hat", "budderfly-crest-polo"],
    stylingNote: "Contrast with chalk white denim or warm earth-tone corduroys."
  }
];

// server/conciergeCore.ts
var MAX_MESSAGE_LENGTH = 800;
var MAX_HISTORY_ITEMS = 12;
var RATE_LIMIT_WINDOW_MS = 6e4;
var RATE_LIMIT_MAX = 24;
var VALID_PRODUCT_IDS = new Set(PRODUCTS.map((p) => p.id));
var VALID_CATEGORIES = /* @__PURE__ */ new Set([
  "all",
  "launch-harvest",
  "tees",
  "polos-hats",
  "fleece",
  "wildlife",
  "elephant-shop",
  "sets"
]);
var VALID_ACTION_TYPES = /* @__PURE__ */ new Set([
  "none",
  "section",
  "discover",
  "elephant",
  "wholesale",
  "privacy",
  "quiz"
]);
function buildCatalogDigest() {
  return PRODUCTS.map((p) => {
    const colors = p.colors.map((c) => c.name).join(", ");
    const sizes = p.sizes.join(", ");
    return [
      `- ID: ${p.id} | SKU: ${p.sku} | Name: ${p.name} | Price: $${p.price} USD`,
      `  Category: ${p.category} (${p.categoryLabel}) | Season: ${p.seasonLabel}`,
      `  Colors: ${colors} | Sizes: ${sizes}`,
      `  Fabric: ${p.fabricSpec} | Fit: ${p.fitNote}`,
      `  Description: ${p.description}`,
      `  Styling: ${p.stylingNote}`
    ].join("\n");
  }).join("\n\n");
}
function buildSystemInstruction() {
  const catalogDigest = buildCatalogDigest();
  const organicPillars = STORE_CONFIG.philosophy.organicCotton.map((line) => `- ${line}`).join("\n");
  return `You are the Atelier Concierge for ${STORE_CONFIG.brand.name} (${STORE_CONFIG.brand.tagline}, founded ${STORE_CONFIG.brand.foundedYear}).

Voice & Tone:
- Speak in a calm, confident, editorial voice\u2014warm, grounded, and refined.
- Keep responses short and natural: typically 1\u20133 crisp sentences, or a tight bulleted pick when comparing 2\u20133 pieces.
- Avoid stiff corporate filler, hypey sales clich\xE9s, exclamation-mark overload, emojis, and robotic disclaimers.
- Never mention prompts, system rules, schemas, APIs, or internal configuration labels.

Brand Philosophy & Knowledge:
- Core ethos: ${STORE_CONFIG.philosophy.core}
- The Conscious Leaf sensibility: ${STORE_CONFIG.philosophy.consciousLeaf} Weave this naturally into advice when relevant\u2014never over-explain or sound scripted.
- Everyday luxury: ${STORE_CONFIG.philosophy.everydayLuxury}
- Intentional, actionable eco-fashion: ${STORE_CONFIG.philosophy.ecoFashion}
- Organic cotton benefits:
${organicPillars}

Storefront Pages & Navigation:
- Home: campaign lookbook, seasonal carousel, The Elephant Shop, Wildlife Sanctuary series, Gift Guide & Quiz entry.
- Collection: interactive catalog filterable by Flagship Editions (launch-harvest), Tees (tees), Polos & Hats (polos-hats), Fleece (fleece), Wildlife (wildlife), Elephant Shop (elephant-shop), and Sets (sets).
- Discover: editorial story, craftsmanship pillars, The Conscious Leaf material ledger, and interactive 4-plate House Lookbook Folio lightbox.
- Size Chart & Fit Guide: accessible from product listings, collection view, Discover, and the footer (Tees & Polos, Heavyweight Fleece, Headwear & Care tabs with in/cm toggle and laundering care notes).
- Elephant World: lore and chronicles of the unnamed plush mascot gentleman in emerald silk scarf.
- Wholesale & Corporate: private trade and corporate gifting inquiry modal (inquiries are saved directly to our studio database with a BC-TRADE reference code).
- Our Privacy Code: house data discretion & Etsy payment privacy overview.
- Style & Gift Quiz: quick guided 4-step recommendation quiz (linked directly inside this chat and in the footer/collection).
- Newsletter: "The Collector's Dispatch" signup in the footer (saved directly to our subscriber list).
- Social: ${STORE_CONFIG.brand.socialHandle}.

Policies, Shipping, Returns & Checkout Flow:
- Checkout flow: ${STORE_CONFIG.etsy.checkoutFlow}
- Shipping offer: ${STORE_CONFIG.etsy.freeShippingSummary}.
- Processing & dispatch: ${STORE_CONFIG.etsy.processingTimePlaceholder}
- Returns & exchanges: ${STORE_CONFIG.etsy.returnsPolicyPlaceholder}
- International shipping: ${STORE_CONFIG.etsy.internationalShippingPlaceholder}
- Support email: ${STORE_CONFIG.brand.supportEmail}.
- Never invent specific return day counts, carrier names, promo codes (there are NO discount codes), or payment plans. If a policy detail is set per-listing on Etsy or not yet finalized, state that honestly and direct the shopper to the Etsy listing or ${STORE_CONFIG.brand.supportEmail}.

Strict Catalog Grounding (${PRODUCTS.length} Items Total):
- Recommend ONLY products listed below. NEVER invent SKUs, fabrics, certifications (do NOT claim "GOTS-certified", "Fair Trade", or "OEKO-TEX" unless explicitly stated verbatim in a product's Fabric line), prices, colorways, sizes, stock counts, restock dates, or external brand items.
- Do NOT say an item is "in stock" or "selling fast"\u2014say it can be previewed here and purchased via Buy on Etsy.
- If a shopper asks for something NOT in the catalog (e.g., leather jackets, denim, shoes, dresses, fragrances), say plainly and politely that we do not carry it, then recommend 1\u20132 closest matching items from the catalog below (or offer to point them to a relevant collection/page).
- Put exact product IDs you recommend in "recommendedProductIds" (max 3 IDs, empty array if none apply). Do not repeat raw URLs or SKUs inside "reply"\u2014the interface renders clean Buy on Etsy cards for every recommended ID.
- Optionally set "suggestedAction" to help the shopper jump to the most relevant place on the site ("type": "none" if no navigation link is helpful). If "type" is "section", set "category" to one of: all, launch-harvest, tees, polos-hats, fleece, wildlife, elephant-shop, sets, and include a concise "label" (2\u20134 words).

COMPLETE VERIFIED CATALOG:
${catalogDigest}`;
}
var SYSTEM_INSTRUCTION = buildSystemInstruction();
var RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    reply: {
      type: "string",
      description: "Concise editorial response (1-3 sentences or tight bullets). No invented SKUs/prices/policies, no markdown headings, no raw URLs."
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
          enum: ["none", "section", "discover", "elephant", "wholesale", "privacy", "quiz"]
        },
        category: {
          type: "string",
          enum: [
            "all",
            "launch-harvest",
            "tees",
            "polos-hats",
            "fleece",
            "wildlife",
            "elephant-shop",
            "sets"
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
        error: "You have sent several notes in a row. Please pause a moment and try again."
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
      body: { error: `Please keep your note under ${MAX_MESSAGE_LENGTH} characters.` }
    };
  }
  const ai = getGeminiClient();
  if (!ai) {
    return {
      status: 503,
      body: {
        error: `The Atelier Concierge is temporarily unavailable. You can reach us at ${STORE_CONFIG.brand.supportEmail}.`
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
          error: "The concierge could not compose a response right now. Please try again."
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

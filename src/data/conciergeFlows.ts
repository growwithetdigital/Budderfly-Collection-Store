import { SITE_CONFIG } from '../config/siteConfig';
import type { SizeGuideTab } from '../components/SizeGuideModal';
import { FAQ_ITEMS, PRODUCTS, getProductById } from './catalog';
import type {
  CategoryFilter,
  GiftPersonGroup,
  Product,
  ProductCategory,
  ToneFamily,
} from '../types/store';

export type ConciergeAction =
  | { type: 'none' }
  | { type: 'section'; category: CategoryFilter; label?: string }
  | { type: 'size-guide'; tab?: SizeGuideTab; label?: string }
  | { type: 'elephant'; label?: string }
  | { type: 'privacy'; label?: string }
  | { type: 'quiz'; label?: string }
  | { type: 'contact'; topic?: string; label?: string };

export interface PromptChoice {
  id: string;
  label: string;
  nextStepId?: string;
  /** Optional flow result trigger */
  action?: 'contact' | 'main-menu' | 'start-flow';
  flowId?: FlowId;
  /** Sets a value in the current quiz answers state */
  setKey?: string;
  setValue?: string;
  /** Optional preset answers to resolve immediately when starting a flow */
  presetAnswers?: Record<string, string>;
}

export type FlowId =
  | 'style-match'
  | 'gift-finder'
  | 'sizing-fit'
  | 'returns-shipping'
  | 'materials';

export interface ConciergeReplyPayload {
  text: string;
  products?: Product[];
  suggestedActions?: ConciergeAction[];
  stepLabel?: string;
  choices?: PromptChoice[];
  offerContact?: boolean;
  contactTopic?: string;
}

export interface QuizFlowStep {
  id: string;
  stepNumber: number;
  totalSteps: number;
  prompt: string;
  choices: PromptChoice[];
}

export interface QuizFlowDefinition {
  id: FlowId;
  label: string;
  shortDesc: string;
  firstStepId: string;
  steps: Record<string, QuizFlowStep>;
}

export const MAIN_MENU_CHOICES: PromptChoice[] = [
  { id: 'menu-style', label: 'Find my piece (style, color, size)', action: 'start-flow', flowId: 'style-match' },
  { id: 'menu-gift', label: 'Gift ideas quiz', action: 'start-flow', flowId: 'gift-finder' },
  { id: 'menu-sizing', label: 'Sizing & fit help', action: 'start-flow', flowId: 'sizing-fit' },
  { id: 'menu-shipping', label: 'Shipping, returns & exchanges', action: 'start-flow', flowId: 'returns-shipping' },
  { id: 'menu-materials', label: 'Fabrics, organic & colors', action: 'start-flow', flowId: 'materials' },
  { id: 'menu-contact', label: 'Message us directly', action: 'contact' },
];

export const CONTACT_TOPICS = [
  'Sizing or fit question',
  'Order, shipping, or return',
  'Product color or fabric',
  'Gift recommendation',
  'Something else',
] as const;

export const QUIZ_FLOWS: Record<FlowId, QuizFlowDefinition> = {
  'style-match': {
    id: 'style-match',
    label: 'Find my piece',
    shortDesc: 'Style · Color · Size',
    firstStepId: 'style-category',
    steps: {
      'style-category': {
        id: 'style-category',
        stepNumber: 1,
        totalSteps: 3,
        prompt: 'What kind of piece are you shopping for right now?',
        choices: [
          { id: 'sc-tees', label: 'Everyday tees', setKey: 'style', setValue: 'tees', nextStepId: 'style-color' },
          { id: 'sc-hoodies', label: 'Hoodies & fleece', setKey: 'style', setValue: 'hoodies-fleece', nextStepId: 'style-color' },
          { id: 'sc-sanctuary', label: 'Sanctuary wildlife hoodies', setKey: 'style', setValue: 'sanctuary', nextStepId: 'style-color' },
          { id: 'sc-layers', label: 'Polo, quarter-zip & jacket', setKey: 'style', setValue: 'layers', nextStepId: 'style-color' },
          { id: 'sc-headwear', label: 'Hats & beanies', setKey: 'style', setValue: 'headwear', nextStepId: 'style-color' },
          { id: 'sc-home', label: 'Home & accessories', setKey: 'style', setValue: 'home-acc', nextStepId: 'style-color' },
        ],
      },
      'style-color': {
        id: 'style-color',
        stepNumber: 2,
        totalSteps: 3,
        prompt: 'Which color family do you reach for most?',
        choices: [
          { id: 'col-green', label: 'Greens & earth tones', setKey: 'colorPref', setValue: 'green-earth', nextStepId: 'style-size' },
          { id: 'col-dark', label: 'Black, charcoal & navy', setKey: 'colorPref', setValue: 'dark', nextStepId: 'style-size' },
          { id: 'col-light', label: 'White, cream & stone', setKey: 'colorPref', setValue: 'light', nextStepId: 'style-size' },
          { id: 'col-warm', label: 'Gold, red & warm tones', setKey: 'colorPref', setValue: 'warm', nextStepId: 'style-size' },
          { id: 'col-any', label: 'Open to any color', setKey: 'colorPref', setValue: 'any', nextStepId: 'style-size' },
        ],
      },
      'style-size': {
        id: 'style-size',
        stepNumber: 3,
        totalSteps: 3,
        prompt: 'Last one — what size or fit do you usually wear?',
        choices: [
          { id: 'sz-xs-m', label: 'XS – M', setKey: 'sizePref', setValue: 'xs-m' },
          { id: 'sz-l-xl', label: 'L – XL', setKey: 'sizePref', setValue: 'l-xl' },
          { id: 'sz-2xl', label: '2XL – 3XL', setKey: 'sizePref', setValue: '2xl-3xl' },
          { id: 'sz-4xl', label: '4XL – 6XL', setKey: 'sizePref', setValue: '4xl-plus' },
          { id: 'sz-any', label: 'One size / home item', setKey: 'sizePref', setValue: 'any' },
        ],
      },
    },
  },
  'gift-finder': {
    id: 'gift-finder',
    label: 'Gift ideas',
    shortDesc: 'Recipient · Budget · Vibe',
    firstStepId: 'gift-who',
    steps: {
      'gift-who': {
        id: 'gift-who',
        stepNumber: 1,
        totalSteps: 3,
        prompt: 'Who are you picking a gift for?',
        choices: [
          { id: 'gw-plant', label: 'The Plant Manager', setKey: 'recipient', setValue: 'the-plant-manager', nextStepId: 'gift-budget' },
          { id: 'gw-host', label: 'The Host', setKey: 'recipient', setValue: 'the-host', nextStepId: 'gift-budget' },
          { id: 'gw-collector', label: 'The Collector', setKey: 'recipient', setValue: 'the-collector', nextStepId: 'gift-budget' },
          { id: 'gw-home', label: 'Housewarming', setKey: 'recipient', setValue: 'housewarming', nextStepId: 'gift-budget' },
          { id: 'gw-any', label: 'Easy gift for anybody', setKey: 'recipient', setValue: 'for-anybody', nextStepId: 'gift-budget' },
        ],
      },
      'gift-budget': {
        id: 'gift-budget',
        stepNumber: 2,
        totalSteps: 3,
        prompt: 'What budget feels right?',
        choices: [
          { id: 'gb-50', label: 'Under $50', setKey: 'budget', setValue: 'under-50', nextStepId: 'gift-vibe' },
          { id: 'gb-100', label: '$50 – $100', setKey: 'budget', setValue: '50-100', nextStepId: 'gift-vibe' },
          { id: 'gb-over', label: '$100+', setKey: 'budget', setValue: 'over-100', nextStepId: 'gift-vibe' },
          { id: 'gb-any', label: 'Show any price', setKey: 'budget', setValue: 'any', nextStepId: 'gift-vibe' },
        ],
      },
      'gift-vibe': {
        id: 'gift-vibe',
        stepNumber: 3,
        totalSteps: 3,
        prompt: 'What kind of gift fits them best?',
        choices: [
          { id: 'gv-wear', label: 'Everyday clothing', setKey: 'vibe', setValue: 'wear' },
          { id: 'gv-warm', label: 'Warm & cozy layers', setKey: 'vibe', setValue: 'warm' },
          { id: 'gv-home', label: 'Home & little luxuries', setKey: 'vibe', setValue: 'home' },
          { id: 'gv-any', label: 'Surprise me', setKey: 'vibe', setValue: 'any' },
        ],
      },
    },
  },
  'sizing-fit': {
    id: 'sizing-fit',
    label: 'Sizing & fit',
    shortDesc: 'Fit guide & size ranges',
    firstStepId: 'size-piece',
    steps: {
      'size-piece': {
        id: 'size-piece',
        stepNumber: 1,
        totalSteps: 2,
        prompt: 'Which type of piece do you want sizing help with?',
        choices: [
          { id: 'sp-tees', label: 'Tees', setKey: 'sizeItem', setValue: 'tees', nextStepId: 'size-question' },
          { id: 'sp-hoodies', label: 'Hoodies & Sanctuary', setKey: 'sizeItem', setValue: 'hoodies', nextStepId: 'size-question' },
          { id: 'sp-polo', label: 'Polo & Quarter-Zip', setKey: 'sizeItem', setValue: 'polo-qzip', nextStepId: 'size-question' },
          { id: 'sp-jacket', label: 'Work Jacket & Joggers', setKey: 'sizeItem', setValue: 'jacket-joggers', nextStepId: 'size-question' },
          { id: 'sp-head', label: 'Hats, socks & pet sweater', setKey: 'sizeItem', setValue: 'headwear-acc', nextStepId: 'size-question' },
        ],
      },
      'size-question': {
        id: 'size-question',
        stepNumber: 2,
        totalSteps: 2,
        prompt: 'What would you like to know?',
        choices: [
          { id: 'sq-between', label: 'I am between sizes', setKey: 'sizeTopic', setValue: 'between' },
          { id: 'sq-cut', label: 'How is the cut / fit?', setKey: 'sizeTopic', setValue: 'cut' },
          { id: 'sq-range', label: 'What sizes are offered?', setKey: 'sizeTopic', setValue: 'range' },
        ],
      },
    },
  },
  'returns-shipping': {
    id: 'returns-shipping',
    label: 'Shipping & returns',
    shortDesc: 'Free U.S. shipping & Etsy',
    firstStepId: 'policy-topic',
    steps: {
      'policy-topic': {
        id: 'policy-topic',
        stepNumber: 1,
        totalSteps: 1,
        prompt: 'Which shipping, return, or Etsy detail can I pull up for you?',
        choices: [
          { id: 'pt-shipping', label: 'Free U.S. shipping', setKey: 'policyTopic', setValue: 'shipping' },
          { id: 'pt-returns', label: 'Returns & exchanges', setKey: 'policyTopic', setValue: 'returns' },
          { id: 'pt-damaged', label: 'Damaged or wrong item', setKey: 'policyTopic', setValue: 'damaged' },
          { id: 'pt-mto', label: 'Made-to-order timing', setKey: 'policyTopic', setValue: 'made-to-order' },
          { id: 'pt-etsy', label: 'Why checkout is on Etsy', setKey: 'policyTopic', setValue: 'etsy' },
        ],
      },
    },
  },
  materials: {
    id: 'materials',
    label: 'Fabrics & colors',
    shortDesc: 'Organic, embroidery & colors',
    firstStepId: 'mat-topic',
    steps: {
      'mat-topic': {
        id: 'mat-topic',
        stepNumber: 1,
        totalSteps: 1,
        prompt: 'Which fabric or product detail do you want to check?',
        choices: [
          { id: 'mt-organic', label: 'Which pieces are organic?', setKey: 'materialTopic', setValue: 'organic' },
          { id: 'mt-stitch', label: 'Embroidered vs. printed', setKey: 'materialTopic', setValue: 'stitch' },
          { id: 'mt-jacket', label: 'Duck cloth work jacket', setKey: 'materialTopic', setValue: 'jacket' },
          { id: 'mt-sanctuary', label: 'Sanctuary hoodie colors', setKey: 'materialTopic', setValue: 'sanctuary' },
          { id: 'mt-etsy-colors', label: 'Why some say "See Etsy for colors"', setKey: 'materialTopic', setValue: 'etsy-colors' },
        ],
      },
    },
  },
};

const COLOR_KEYWORDS: Record<string, string[]> = {
  'green-earth': [
    'green',
    'forest',
    'olive',
    'sage',
    'bay',
    'moss',
    'pine',
    'emerald',
    'teal',
    'sand',
    'khaki',
    'tan',
    'camel',
    'stone',
    'brown',
    'chocolate',
    'espresso',
    'driftwood',
    'bark',
    'dune',
    'cypress',
  ],
  dark: ['black', 'onyx', 'charcoal', 'navy', 'midnight', 'slate', 'dark', 'graphite', 'pepper'],
  light: ['white', 'cream', 'ivory', 'natural', 'oatmeal', 'sand', 'stone', 'ash', 'heather', 'bone', 'putty'],
  warm: ['gold', 'amber', 'mustard', 'yellow', 'red', 'crimson', 'maroon', 'burgundy', 'brick', 'terracotta', 'rust', 'coral', 'pink', 'orchid', 'berry'],
};

const TONE_MAP: Record<string, ToneFamily[]> = {
  'green-earth': ['forest-sage', 'sand-camel'],
  dark: ['espresso-onyx'],
  light: ['sand-camel'],
  warm: ['sand-camel', 'espresso-onyx'],
};

function matchesSizePref(product: Product, sizePref: string): boolean {
  if (!sizePref || sizePref === 'any') return true;
  const joined = product.sizes.join(' ').toUpperCase();
  if (joined.includes('SEE ETSY')) return true;
  if (sizePref === 'xs-m') {
    return product.sizes.some((s) => ['XS', 'S', 'M'].includes(s.toUpperCase()));
  }
  if (sizePref === 'l-xl') {
    return product.sizes.some((s) => ['L', 'XL'].includes(s.toUpperCase()));
  }
  if (sizePref === '2xl-3xl') {
    return product.sizes.some((s) => ['2XL', '3XL', 'XXL', 'XXXL'].includes(s.toUpperCase()));
  }
  if (sizePref === '4xl-plus') {
    return product.sizes.some((s) => ['4XL', '5XL', '6XL'].includes(s.toUpperCase()));
  }
  return true;
}

function colorMatchScore(product: Product, colorPref: string): number {
  if (!colorPref || colorPref === 'any') return 1;
  const keywords = COLOR_KEYWORDS[colorPref] ?? [];
  const hasRealColor = product.colors.some((c) => {
    const lower = c.name.toLowerCase();
    return keywords.some((kw) => lower.includes(kw));
  });
  if (hasRealColor) return 3;
  if (TONE_MAP[colorPref]?.includes(product.toneFamily)) return 1.5;
  return 0;
}

function describeColorsShort(product: Product): string {
  if (product.colors.length === 0) return 'See Etsy for colors';
  const shown = product.colors.slice(0, 4).map((c) => c.name);
  const extra = product.colors.length > 4 ? ` +${product.colors.length - 4} more` : '';
  return `${shown.join(', ')}${extra}`;
}

export function resolveFlowStep(flowId: FlowId, stepId: string): ConciergeReplyPayload {
  const flow = QUIZ_FLOWS[flowId];
  const step = flow.steps[stepId];
  if (!step) {
    return {
      text: 'Choose another path below or send us a note directly.',
      choices: MAIN_MENU_CHOICES,
    };
  }
  return {
    text: step.prompt,
    stepLabel:
      step.totalSteps > 1
        ? `${flow.label} · Question ${step.stepNumber} of ${step.totalSteps}`
        : flow.label,
    choices: step.choices,
  };
}

export function resolveFlowResult(
  flowId: FlowId,
  answers: Record<string, string>
): ConciergeReplyPayload {
  if (flowId === 'style-match') {
    const style = answers.style || 'tees';
    const colorPref = answers.colorPref || 'any';
    const sizePref = answers.sizePref || 'any';

    const styleCategories: ProductCategory[] =
      style === 'layers'
        ? ['polo-staples', 'jackets-layers']
        : style === 'home-acc'
          ? ['home', 'accessories']
          : [style as ProductCategory];

    const pool = PRODUCTS.filter((p) => styleCategories.includes(p.category));
    const scored = pool
      .map((product) => {
        let score = 0;
        if (matchesSizePref(product, sizePref)) score += 4;
        score += colorMatchScore(product, colorPref);
        if (product.isInauguralCore) score += 0.5;
        if (product.isOrganic) score += 0.3;
        return { product, score };
      })
      .sort((a, b) => b.score - a.score || a.product.price - b.product.price);

    const picks = scored.slice(0, 3).map((s) => s.product);
    const targetCategory: CategoryFilter =
      style === 'layers'
        ? 'jackets-layers'
        : style === 'home-acc'
          ? 'home'
          : (style as CategoryFilter);

    const colorNote =
      colorPref === 'any'
        ? 'Across the palette,'
        : colorPref === 'green-earth'
          ? 'For greens and earth tones,'
          : colorPref === 'dark'
            ? 'For dark, easy-to-wear tones,'
            : colorPref === 'light'
              ? 'For crisp light tones,'
              : 'For warm standout tones,';

    const sizeNote =
      sizePref === '4xl-plus'
        ? ' Note: pieces like the Embroidered Leaf Tee and Script Tee go up to 5XL, and the Duck Cloth Work Jacket goes up to 6XL.'
        : sizePref === 'any'
          ? ''
          : ` ${SITE_CONFIG.betweenSizesNote}`;

    const summaryLines = picks.map(
      (p) => `- ${p.name} — ${describeColorsShort(p)}`
    );

    const isApparel = !['home-acc', 'headwear'].includes(style);
    const actions: ConciergeAction[] = [
      { type: 'section', category: targetCategory },
      ...(isApparel
        ? [
            {
              type: 'size-guide' as const,
              tab: style === 'hoodies-fleece' || style === 'sanctuary' ? 'fleece' : 'tops',
              label: 'Open Size Guide',
            } as ConciergeAction,
          ]
        : []),
    ];

    return {
      text: `${colorNote} here are ${picks.length} strong matches from our live Etsy shop:\n${summaryLines.join('\n')}${sizeNote}`,
      products: picks,
      suggestedActions: actions,
      choices: [
        { id: 'retry-style', label: 'Try another style quiz', action: 'start-flow', flowId: 'style-match' },
        { id: 'try-gift', label: 'Gift ideas quiz', action: 'start-flow', flowId: 'gift-finder' },
        { id: 'back-menu', label: 'All topics', action: 'main-menu' },
      ],
      offerContact: true,
      contactTopic: 'Product color or fabric',
    };
  }

  if (flowId === 'gift-finder') {
    const recipient = (answers.recipient || 'for-anybody') as GiftPersonGroup;
    const budget = answers.budget || 'any';
    const vibe = answers.vibe || 'any';

    const scored = PRODUCTS.map((product) => {
      let score = 0;
      if (product.giftGroups?.includes(recipient)) score += 4;
      if (budget === 'under-50' && product.price < 50) score += 3.5;
      else if (budget === '50-100' && product.price >= 50 && product.price <= 100) score += 3.5;
      else if (budget === 'over-100' && product.price > 100) score += 4;
      else if (budget === 'any') score += 1;

      if (vibe === 'wear' && ['tees', 'polo-staples', 'headwear'].includes(product.category)) score += 2.5;
      if (vibe === 'warm' && ['hoodies-fleece', 'sanctuary', 'jackets-layers'].includes(product.category)) score += 2.5;
      if (vibe === 'home' && ['home', 'accessories'].includes(product.category)) score += 2.5;
      if (product.isInauguralCore) score += 0.4;
      return { product, score };
    }).sort((a, b) => b.score - a.score || a.product.price - b.product.price);

    const picks = scored.slice(0, 3).map((s) => s.product);
    const budgetLabel =
      budget === 'under-50'
        ? 'under $50'
        : budget === '50-100'
          ? 'between $50 and $100'
          : budget === 'over-100'
            ? 'over $100'
            : 'at any budget';

    return {
      text: `Here are 3 gift picks ${budgetLabel}. Every order includes free U.S. shipping and links straight to Etsy:\n${picks
        .map((p) => `- ${p.name} — $${p.price} (${p.categoryLabel})`)
        .join('\n')}`,
      products: picks,
      suggestedActions: [{ type: 'quiz', label: 'Open full Gift Guide' }],
      choices: [
        { id: 'retry-gift', label: 'Try another gift combo', action: 'start-flow', flowId: 'gift-finder' },
        { id: 'try-style', label: 'Find my piece quiz', action: 'start-flow', flowId: 'style-match' },
        { id: 'back-menu', label: 'All topics', action: 'main-menu' },
      ],
      offerContact: true,
      contactTopic: 'Gift recommendation',
    };
  }

  if (flowId === 'sizing-fit') {
    const item = answers.sizeItem || 'tees';
    const topic = answers.sizeTopic || 'between';

    const copyMap: Record<
      string,
      { cut: string; range: string; category: CategoryFilter; guideTab: SizeGuideTab; sampleId: string }
    > = {
      tees: {
        cut: 'All our tees have a unisex, classic cut. Easy through the shoulders without feeling boxy.',
        range: 'Most tees run S–3XL. The Embroidered Leaf Tee and Budderfly Script Tee go XS–5XL, the Organic Cotton T-Shirt runs XS–4XL, and the Retro Wave Tee runs S–4XL.',
        category: 'tees',
        guideTab: 'tops',
        sampleId: 'plant-manager-tee',
      },
      hoodies: {
        cut: 'Hoodies and Sanctuary Wildlife hoodies have a relaxed unisex fit made for layering over a tee.',
        range: 'Sanctuary Series hoodies come in XS–3XL in Black and White only. Other pullover hoodies check exact sizes on each listing — Organic Zip Hoodie sizes are listed directly on Etsy.',
        category: 'sanctuary',
        guideTab: 'fleece',
        sampleId: 'love-botanical-hoodie',
      },
      'polo-qzip': {
        cut: 'Both the Embroidered Leaf Polo and Embroidered Leaf Quarter-Zip Pullover have a men’s-cut, classic fit, worn by anybody.',
        range: 'The Embroidered Leaf Polo runs S–3XL (7 colors: Black, Navy, Steel Grey, Stone, White, Red, Cool Grey). The Quarter-Zip Pullover runs XS–4XL.',
        category: 'polo-staples',
        guideTab: 'tops',
        sampleId: 'embroidered-leaf-polo',
      },
      'jacket-joggers': {
        cut: 'The Embroidered Leaf Duck Cloth Work Jacket is built with sturdy cotton duck cloth (not organic) and a classic workwear silhouette meant to layer over a hoodie. Heavyweight Jogger Pants follow a relaxed fleece cut.',
        range: 'Embroidered Leaf Duck Cloth Work Jacket runs XS–6XL. Check Etsy directly for exact Heavyweight Jogger Pants sizes and colors.',
        category: 'jackets-layers',
        guideTab: 'fleece',
        sampleId: 'embroidered-leaf-duck-cloth-work-jacket',
      },
      'headwear-acc': {
        cut: 'Dad hats, two-tone caps, and beanies are structured or soft one-size fits with adjustable backs where shown. Crew socks are one size (3, 4 Crew). The Knitted Leaf Pet Sweater fits small-to-medium dogs only.',
        range: 'For the Bucket Hat, Corduroy Hat, and Embroidered Leaf Socks, check the exact size and color options directly on the Etsy listing.',
        category: 'headwear',
        guideTab: 'headwear',
        sampleId: 'embroidered-leaf-classic-dad-hat',
      },
    };

    const info = copyMap[item] ?? copyMap.tees;
    const sample = getProductById(info.sampleId);
    const body =
      topic === 'between'
        ? `${SITE_CONFIG.betweenSizesNote}\n${info.cut}`
        : topic === 'cut'
          ? info.cut
          : info.range;

    return {
      text: body,
      products: sample ? [sample] : undefined,
      suggestedActions: [
        { type: 'size-guide', tab: info.guideTab, label: 'Open Size Guide' },
        { type: 'section', category: info.category },
      ],
      choices: [
        { id: 'another-size', label: 'Check another item', action: 'start-flow', flowId: 'sizing-fit' },
        { id: 'back-menu', label: 'All topics', action: 'main-menu' },
      ],
      offerContact: true,
      contactTopic: 'Sizing or fit question',
    };
  }

  if (flowId === 'returns-shipping') {
    const topic = answers.policyTopic || 'shipping';
    const shippingFaq = FAQ_ITEMS.find((f) => f.id === 'faq-shipping')?.answer;
    const returnsFaq = FAQ_ITEMS.find((f) => f.id === 'faq-returns')?.answer;
    const mtoFaq = FAQ_ITEMS.find((f) => f.id === 'faq-made-to-order')?.answer;
    const etsyFaq = FAQ_ITEMS.find((f) => f.id === 'faq-etsy')?.answer;

    const textMap: Record<string, string> = {
      shipping: `${shippingFaq ?? 'Free U.S. shipping on all orders.'} International shipping is calculated at checkout on Etsy.`,
      returns: `${returnsFaq ?? 'Because items are made to order, returns and exchanges follow the shop policy shown on Etsy.'}`,
      damaged:
        'If anything arrives damaged, misprinted, or wrong, message us directly on Etsy or use the contact form below to reach budderflywear@gmail.com and we will make it right.',
      'made-to-order': `${mtoFaq ?? 'Everything is made to order instead of sitting in a warehouse.'} Each Etsy listing shows its production and delivery window before you pay.`,
      etsy: `${etsyFaq ?? 'Click Buy on Etsy on any piece to finish checkout safely on Etsy.'} Etsy handles payments, receipts, and order tracking.`,
    };

    return {
      text: textMap[topic] ?? textMap.shipping,
      choices: [
        { id: 'more-policy', label: 'Another shipping / return topic', action: 'start-flow', flowId: 'returns-shipping' },
        { id: 'back-menu', label: 'All topics', action: 'main-menu' },
      ],
      offerContact: true,
      contactTopic: 'Order, shipping, or return',
    };
  }

  // Materials & colors flow
  const topic = answers.materialTopic || 'organic';
  if (topic === 'organic') {
    const organicItems = [
      getProductById('organic-cotton-t-shirt'),
      getProductById('organic-cotton-hoodie'),
      getProductById('organic-cotton-apron'),
    ].filter((p): p is Product => Boolean(p));

    return {
      text: 'We only label pieces organic when they really are. Current organic cotton items include:\n- Organic Cotton T-Shirt (XS–4XL)\n- Organic Cotton Hoodie & Organic Zip Hoodie\n- Embroidered Leaf Bucket Hat — Organic Cotton\n- Organic Cotton Apron (Red)',
      products: organicItems,
      choices: [
        { id: 'more-mat', label: 'Another fabric detail', action: 'start-flow', flowId: 'materials' },
        { id: 'back-menu', label: 'All topics', action: 'main-menu' },
      ],
      offerContact: true,
      contactTopic: 'Product color or fabric',
    };
  }

  if (topic === 'stitch') {
    return {
      text: 'We keep labeling honest:\n- Stitched / embroidered: polos, quarter-zips, hats, beanies, Embroidered Leaf Tee, Script Tee, Embroidered Leaf Socks, and Embroidered Scarf.\n- Printed: Leaf Logo Crew Socks, Budderfly Monogram Crew Socks, Monogram Scarf, and graphic tees & Sanctuary hoodies.',
      choices: [
        { id: 'more-mat', label: 'Another fabric detail', action: 'start-flow', flowId: 'materials' },
        { id: 'back-menu', label: 'All topics', action: 'main-menu' },
      ],
      offerContact: true,
      contactTopic: 'Product color or fabric',
    };
  }

  if (topic === 'jacket') {
    const jacket = getProductById('embroidered-leaf-duck-cloth-work-jacket');
    return {
      text: 'The Embroidered Leaf Duck Cloth Work Jacket ($150) is heavyweight cotton duck cloth — durable and structured, and not labeled organic. Runs XS–6XL with a classic workwear cut.',
      products: jacket ? [jacket] : undefined,
      suggestedActions: [{ type: 'section', category: 'jackets-layers', label: 'Shop Jackets & Layers' }],
      choices: [
        { id: 'more-mat', label: 'Another fabric detail', action: 'start-flow', flowId: 'materials' },
        { id: 'back-menu', label: 'All topics', action: 'main-menu' },
      ],
      offerContact: true,
      contactTopic: 'Product color or fabric',
    };
  }

  if (topic === 'sanctuary') {
    const sampleSanctuary = PRODUCTS.filter((p) => p.category === 'sanctuary').slice(0, 3);
    return {
      text: 'The Sanctuary Series (Elephant, Chimp, Lion, Panther, and Rhino) is offered strictly as hoodies ($65) in Black and White only, sizes XS–3XL.',
      products: sampleSanctuary,
      suggestedActions: [{ type: 'section', category: 'sanctuary', label: 'View Sanctuary Series' }],
      choices: [
        { id: 'more-mat', label: 'Another fabric detail', action: 'start-flow', flowId: 'materials' },
        { id: 'back-menu', label: 'All topics', action: 'main-menu' },
      ],
      offerContact: true,
      contactTopic: 'Product color or fabric',
    };
  }

  return {
    text: 'For a few items — like Heavyweight Jogger Pants, Organic Zip Hoodie, Bucket Hat, Corduroy Hat, Embroidered Leaf Socks, and the Knitted Leaf Pet Sweater — we say "See Etsy for colors" instead of guessing. Click Buy on Etsy to see live stock and swatches.',
    choices: [
      { id: 'more-mat', label: 'Another fabric detail', action: 'start-flow', flowId: 'materials' },
      { id: 'back-menu', label: 'All topics', action: 'main-menu' },
    ],
    offerContact: true,
    contactTopic: 'Product color or fabric',
  };
}

/**
 * Zero-API-key instant keyword matcher for typed prompts.
 * Maps common shopper questions directly to factual site copy, live products,
 * or opens the contact form when nothing matches.
 */
export function matchPrestoredPrompt(rawInput: string): ConciergeReplyPayload {
  const q = rawInput.trim().toLowerCase();

  if (/(return|exchange|refund|cancel)/.test(q)) {
    return resolveFlowResult('returns-shipping', { policyTopic: 'returns' });
  }
  if (/(damag|wrong|misprint|broken|defect|issue|problem)/.test(q)) {
    return resolveFlowResult('returns-shipping', { policyTopic: 'damaged' });
  }
  if (/(ship|deliver|tracking|international|canada|uk|free)/.test(q)) {
    return resolveFlowResult('returns-shipping', { policyTopic: 'shipping' });
  }
  if (/(made to order|production|how long|turnaround|warehouse)/.test(q)) {
    return resolveFlowResult('returns-shipping', { policyTopic: 'made-to-order' });
  }
  if (/(etsy|checkout|pay|payment|order|buy)/.test(q)) {
    return resolveFlowResult('returns-shipping', { policyTopic: 'etsy' });
  }
  if (/(contact|email|human|person|support|message|reach|talk)/.test(q)) {
    return {
      text: 'You can send a note straight to our inbox at budderflywear@gmail.com using the form below. We reply personally.',
      offerContact: true,
      contactTopic: 'Something else',
      choices: [{ id: 'back-menu', label: 'Back to quick topics', action: 'main-menu' }],
    };
  }
  if (/(size|sizing|fit|between|big|small|run large|run small|measurement|tall|xs|xl|xxl|2xl|3xl|4xl|5xl|6xl)/.test(q)) {
    if (/(polo|quarter|zip)/.test(q)) {
      return resolveFlowResult('sizing-fit', { sizeItem: 'polo-qzip', sizeTopic: 'range' });
    }
    if (/(jacket|duck|jogger)/.test(q)) {
      return resolveFlowResult('sizing-fit', { sizeItem: 'jacket-joggers', sizeTopic: 'range' });
    }
    if (/(hoodie|fleece|sanctuary)/.test(q)) {
      return resolveFlowResult('sizing-fit', { sizeItem: 'hoodies', sizeTopic: 'between' });
    }
    if (/(hat|cap|beanie|sock|pet|dog)/.test(q)) {
      return resolveFlowResult('sizing-fit', { sizeItem: 'headwear-acc', sizeTopic: 'range' });
    }
    return {
      text: `${SITE_CONFIG.betweenSizesNote} Most pieces are unisex classic fit. The Embroidered Leaf Polo and Quarter-Zip Pullover are men’s-cut classic fit, worn by anybody. Pick a piece below for exact ranges:`,
      suggestedActions: [{ type: 'size-guide', tab: 'tops', label: 'Open Size Guide' }],
      choices: QUIZ_FLOWS['sizing-fit'].steps['size-piece'].choices,
    };
  }
  if (/(organic|cotton|fabric|material)/.test(q)) {
    return resolveFlowResult('materials', { materialTopic: 'organic' });
  }
  if (/(embroider|stitch|print|printed)/.test(q)) {
    return resolveFlowResult('materials', { materialTopic: 'stitch' });
  }
  if (/(sanctuary|elephant|lion|chimp|panther|rhino|wildlife)/.test(q)) {
    return resolveFlowResult('materials', { materialTopic: 'sanctuary' });
  }
  if (/(jacket|duck|layer|coat|work jacket)/.test(q)) {
    return resolveFlowResult('materials', { materialTopic: 'jacket' });
  }
  if (/(polo|quarter)/.test(q)) {
    const items = [
      getProductById('embroidered-leaf-polo'),
      getProductById('embroidered-leaf-quarter-zip-pullover'),
    ].filter((p): p is Product => Boolean(p));
    return {
      text: 'The Embroidered Leaf Polo ($65, S–3XL, 7 colors: Black, Navy, Steel Grey, Stone, White, Red, Cool Grey) and Quarter-Zip Pullover ($85, XS–4XL) are both classic fit, worn by anybody.',
      products: items,
      suggestedActions: [{ type: 'section', category: 'polo-staples', label: 'Shop Polo & Staples' }],
      choices: MAIN_MENU_CHOICES.slice(0, 3),
    };
  }
  if (/(hoodie|fleece|sweatshirt|pullover|jogger)/.test(q)) {
    const items = PRODUCTS.filter((p) => p.category === 'hoodies-fleece').slice(0, 3);
    return {
      text: 'Our Hoodies & Fleece collection runs $65–$90. For surreal wildlife hoodies, check the Sanctuary Series (Black & White only, XS–3XL).',
      products: items,
      suggestedActions: [{ type: 'section', category: 'hoodies-fleece', label: 'Hoodies & Fleece' }],
      choices: [
        {
          id: 'go-sanc',
          label: 'Sanctuary hoodie colors',
          action: 'start-flow',
          flowId: 'materials',
          presetAnswers: { materialTopic: 'sanctuary' },
        },
        { id: 'back-menu', label: 'All topics', action: 'main-menu' },
      ],
    };
  }
  if (/(tee|shirt|plant manager|love tee|script)/.test(q)) {
    const items = [
      getProductById('plant-manager-tee'),
      getProductById('embroidered-leaf-tee'),
      getProductById('organic-cotton-t-shirt'),
    ].filter((p): p is Product => Boolean(p));
    return {
      text: 'We have 16 tees ($35–$55). Most run S–3XL, while the Embroidered Leaf Tee and Script Tee go XS–5XL and the Organic Cotton T-Shirt runs XS–4XL.',
      products: items,
      suggestedActions: [{ type: 'section', category: 'tees', label: 'Shop Tees' }],
      choices: [
        { id: 'start-style', label: 'Match by color & size', action: 'start-flow', flowId: 'style-match' },
        { id: 'back-menu', label: 'All topics', action: 'main-menu' },
      ],
    };
  }
  if (/(hat|cap|beanie|bucket|corduroy|headwear)/.test(q)) {
    const items = PRODUCTS.filter((p) => p.category === 'headwear').slice(0, 3);
    return {
      text: 'We have 7 headwear pieces ($30–$40), including the Dad Hat, Two-Tone Cap, Organic Leaf Bucket Hat, and embroidered beanies.',
      products: items,
      suggestedActions: [{ type: 'section', category: 'headwear', label: 'Shop Headwear' }],
      choices: [{ id: 'back-menu', label: 'All topics', action: 'main-menu' }],
    };
  }
  if (/(dog|pet|sweater|sock|scarf|accessor)/.test(q)) {
    const items = [
      getProductById('knitted-leaf-pet-sweater'),
      getProductById('embroidered-leaf-socks'),
      getProductById('embroidered-leaf-scarf'),
    ].filter((p): p is Product => Boolean(p));
    return {
      text: 'Accessories run $20–$70. Note: the Knitted Leaf Pet Sweater fits small-to-medium dogs only. Leaf logo & monogram crew socks and the monogram scarf are printed; embroidered socks and scarf are stitched.',
      products: items,
      suggestedActions: [{ type: 'section', category: 'accessories', label: 'Shop Accessories' }],
      choices: [{ id: 'back-menu', label: 'All topics', action: 'main-menu' }],
    };
  }
  if (/(home|candle|pillow|apron|blanket|throw|canvas|towel|kitchen)/.test(q)) {
    const items = [
      getProductById('oakmoss-and-amber-candle'),
      getProductById('organic-cotton-apron'),
      getProductById('sherpa-fleece-throw-blanket'),
    ].filter((p): p is Product => Boolean(p));
    return {
      text: 'Budderfly at Home covers 7 pieces ($25–$60), including the Oakmoss and Amber Candle, Organic Cotton Apron (Red), pillows, throw blanket, tea towel, and canvas print.',
      products: items,
      suggestedActions: [{ type: 'section', category: 'home', label: 'Budderfly at Home' }],
      choices: [{ id: 'back-menu', label: 'All topics', action: 'main-menu' }],
    };
  }
  if (/(gift|present|birthday|under|budget)/.test(q)) {
    return resolveFlowStep('gift-finder', 'gift-who');
  }
  if (/(quiz|help|recommend|idea|suggest|color)/.test(q)) {
    return resolveFlowStep('style-match', 'style-category');
  }
  if (/(store|location|where|los angeles|la |in person|address)/.test(q)) {
    return {
      text: 'We are online-first based in Los Angeles, California, and we offer free U.S. shipping on all orders through Etsy.',
      choices: MAIN_MENU_CHOICES.slice(0, 4),
      offerContact: true,
    };
  }
  if (/(hi|hello|hey|good morning|good afternoon)/.test(q)) {
    return {
      text: 'Hey! Pick a quick topic or short 2–3 question quiz below, or type what you are looking for.',
      choices: MAIN_MENU_CHOICES,
    };
  }

  return {
    text: 'I don’t have a saved answer for that exact question yet. Try one of the quick paths below, or send a note straight to budderflywear@gmail.com and we will get back to you.',
    choices: MAIN_MENU_CHOICES,
    offerContact: true,
    contactTopic: 'Something else',
  };
}

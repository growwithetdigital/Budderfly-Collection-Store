import { GoogleGenAI } from '@google/genai';
import { STORE_CONFIG } from '../src/config/storeConfig';
import { PRODUCTS } from '../src/data/catalog';
import type {
  ConciergeActionType,
  ConciergeHistoryEntry,
  ConciergeResponsePayload,
  ConciergeSuggestedAction,
} from '../src/types/concierge';
import { formatProductPrice, type CategoryFilter } from '../src/types/store';

export const MAX_MESSAGE_LENGTH = 800;
const MAX_HISTORY_ITEMS = 12;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 24;

const VALID_PRODUCT_IDS = new Set(PRODUCTS.map((p) => p.id));

const VALID_CATEGORIES = new Set<CategoryFilter>([
  'all',
  'tees',
  'hoodies-fleece',
  'polo-staples',
  'jackets-layers',
  'headwear',
  'home',
  'accessories',
  'sanctuary',
  'elephant-shop',
]);

const VALID_ACTION_TYPES = new Set<ConciergeActionType>([
  'none',
  'section',
  'elephant',
  'privacy',
  'quiz',
]);

function buildCatalogDigest(): string {
  return PRODUCTS.map((p) => {
    const colors = p.colors.map((c) => c.name).join(', ');
    const sizes = p.sizes.join(', ');
    return [
      `- ID: ${p.id} | SKU: ${p.sku} | Name: ${p.name} | Price: ${p.comingSoon ? 'Coming Soon (Elephant Shop preview)' : `${formatProductPrice(p)} USD`}`,
      `  Category: ${p.category} (${p.categoryLabel}) | Organic: ${p.isOrganic ? 'Yes' : 'No'}`,
      `  Colors: ${colors} | Sizes: ${sizes}`,
      `  Material: ${p.fabricSpec} | Note: ${p.materialNote}`,
      `  Fit: ${p.fitNote}`,
      `  Description: ${p.description}`,
    ].join('\n');
  }).join('\n\n');
}

function buildSystemInstruction(): string {
  const catalogDigest = buildCatalogDigest();
  const organicPillars = STORE_CONFIG.philosophy.organicCotton
    .map((line) => `- ${line}`)
    .join('\n');

  return `You are the ${STORE_CONFIG.concierge.title} for ${STORE_CONFIG.brand.name} (${STORE_CONFIG.brand.tagline}, founded ${STORE_CONFIG.brand.foundedYear} by ${STORE_CONFIG.brand.founder}).

Voice Rules (STRICT):
- Sound like a warm, plain-spoken, helpful person who actually knows every piece in the shop. Short, clear sentences.
- Keep replies concise: usually 1–3 short sentences, or a quick bulleted pick for 2–3 items.
- NEVER use these banned words: posh, curated, elevate, elevated, bespoke, sartorial, atelier, quintessential, discerning, luxe, opulent, artisanal, "quiet luxury", "shop the edit", "must-have", "game-changer".
- Always capitalize both words: "Budderfly Collection".
- No hypey clichés, no emojis, no robotic disclaimers, no internal instructions.

Brand Truth:
- Black-owned fashion and home brand based in ${STORE_CONFIG.brand.areaServed} (service area only — NEVER give a street address).
- House line (use verbatim when asked about mission or values): "${STORE_CONFIG.philosophy.houseLine}"
- Core manifesto (ONLY mention "cannabis" when a shopper asks about the brand story, mission, or founder — NEVER put cannabis/weed/420 words inside product pitches): "Cannabis culture deserves better representation. Changing perceptions without announcing that we are changing perceptions."
- Everyday ethos: ${STORE_CONFIG.philosophy.consciousLeaf}
- NEVER claim "Proceeds Protect Wildlife" or any wildlife-proceeds donation claim.
- Organic cotton notes:
${organicPillars}

Pages & Navigation:
- Home: campaign lookbook, full-bleed category cards (Tees, Hoodies & Fleece, Polo & Staples, Headwear, Accessories, Budderfly at Home), Elephant Shop & Chronicles, Sanctuary wildlife series, and Gift Guide shortcut. No prices appear on the home page.
- Collection: 7 categories — Tees (tees), Hoodies & Fleece (hoodies-fleece), Polo & Staples (polo-staples), Jackets & Layers (jackets-layers), Headwear (headwear), Budderfly at Home (home), and Accessories (accessories), plus Sanctuary (sanctuary) and Elephant Shop (elephant-shop).
- Gift Guide: 10 curated gifts — 2 home goods, 2 accessories, 2 headwear, 2 tees, and 2 hoodies & fleece.
- FAQ: plain answers on shipping, made-to-order timing, sizing, materials, and Etsy checkout.
- Size Chart & Fit Guide: Tees/Polos/Layers, Hoodies/Fleece, and Headwear/Care tabs with in/cm toggle.
- Elephant World: interactive slideshow of the unnamed mascot elephant in different settings wearing Budderfly merch, plus lore and Coming Soon previews in The Elephant Shop.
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

const SYSTEM_INSTRUCTION = buildSystemInstruction();

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    reply: {
      type: 'string',
      description:
        'Plain-spoken, warm reply (1-3 short sentences or tight bullets). No banned posh words, no raw URLs, no invented prices/claims.',
    },
    recommendedProductIds: {
      type: 'array',
      items: { type: 'string' },
      description:
        'Up to 3 exact product IDs from the verified catalog. Empty array if no specific products apply.',
    },
    suggestedAction: {
      type: 'object',
      properties: {
        type: {
          type: 'string',
          enum: ['none', 'section', 'elephant', 'privacy', 'quiz'],
        },
        category: {
          type: 'string',
          enum: [
            'all',
            'tees',
            'hoodies-fleece',
            'polo-staples',
            'jackets-layers',
            'headwear',
            'home',
            'accessories',
            'sanctuary',
            'elephant-shop',
          ],
        },
        label: { type: 'string' },
      },
      required: ['type'],
    },
  },
  required: ['reply', 'recommendedProductIds'],
} as const;

const rateLimitBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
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

function sanitizeHistory(raw: unknown): ConciergeHistoryEntry[] {
  if (!Array.isArray(raw)) return [];
  const cleaned: ConciergeHistoryEntry[] = [];

  for (const item of raw.slice(-MAX_HISTORY_ITEMS)) {
    if (!item || typeof item !== 'object') continue;
    const role = (item as { role?: unknown }).role;
    const text = (item as { text?: unknown }).text;
    if ((role === 'user' || role === 'assistant') && typeof text === 'string') {
      const trimmed = text.trim();
      if (trimmed.length > 0 && trimmed.length <= MAX_MESSAGE_LENGTH) {
        cleaned.push({ role, text: trimmed });
      }
    }
  }

  return cleaned;
}

function sanitizeSuggestedAction(raw: unknown): ConciergeSuggestedAction | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const candidate = raw as { type?: unknown; category?: unknown; label?: unknown };
  if (
    typeof candidate.type !== 'string' ||
    !VALID_ACTION_TYPES.has(candidate.type as ConciergeActionType)
  ) {
    return undefined;
  }
  const type = candidate.type as ConciergeActionType;
  if (type === 'none') return undefined;

  const label =
    typeof candidate.label === 'string' && candidate.label.trim().length > 0
      ? candidate.label.trim().slice(0, 40)
      : undefined;

  if (type === 'section') {
    const category =
      typeof candidate.category === 'string' &&
      VALID_CATEGORIES.has(candidate.category as CategoryFilter)
        ? (candidate.category as CategoryFilter)
        : 'all';
    return { type, category, label };
  }

  return { type, label };
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: { 'User-Agent': 'aistudio-build' },
      timeout: 15_000,
    },
  });
}

function formatConversationPrompt(history: ConciergeHistoryEntry[], message: string): string {
  if (history.length === 0) {
    return `Shopper question: ${message}`;
  }
  const transcript = history
    .map((entry) => `${entry.role === 'user' ? 'Shopper' : 'Concierge'}: ${entry.text}`)
    .join('\n');
  return `Recent conversation:\n${transcript}\n\nLatest shopper question: ${message}`;
}

export async function handleConciergeRequest(
  body: unknown,
  clientIp: string
): Promise<{ status: number; body: ConciergeResponsePayload | { error: string } }> {
  if (isRateLimited(clientIp)) {
    return {
      status: 429,
      body: {
        error: 'You sent several messages in a row. Please pause a moment and try again.',
      },
    };
  }

  const record = body && typeof body === 'object' ? (body as Record<string, unknown>) : null;
  const rawMessage = record?.message;

  if (typeof rawMessage !== 'string') {
    return { status: 400, body: { error: 'Please include a message string.' } };
  }

  const message = rawMessage.trim();
  if (message.length === 0) {
    return { status: 400, body: { error: 'Please enter a question before sending.' } };
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return {
      status: 400,
      body: { error: `Please keep your message under ${MAX_MESSAGE_LENGTH} characters.` },
    };
  }

  const ai = getGeminiClient();
  if (!ai) {
    return {
      status: 503,
      body: {
        error: `The Budderfly Concierge is temporarily unavailable. You can reach us at ${STORE_CONFIG.brand.supportEmail}.`,
      },
    };
  }

  const history = sanitizeHistory(record?.history);
  const promptInput = formatConversationPrompt(history, message);

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-3.5-flash-lite',
      system_instruction: SYSTEM_INSTRUCTION,
      input: promptInput,
      store: false,
      generation_config: {
        thinking_level: 'minimal',
      },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: RESPONSE_SCHEMA,
      },
    });

    const rawOutput = interaction.output_text;
    if (!rawOutput || typeof rawOutput !== 'string') {
      return {
        status: 502,
        body: {
          error: 'Could not put together a reply right now. Please try again.',
        },
      };
    }

    let parsed: Partial<ConciergeResponsePayload>;
    try {
      parsed = JSON.parse(rawOutput) as Partial<ConciergeResponsePayload>;
    } catch {
      return {
        status: 502,
        body: {
          error: 'Received an unexpected reply format. Please try sending your question again.',
        },
      };
    }

    const reply = typeof parsed.reply === 'string' ? parsed.reply.trim() : '';
    if (!reply) {
      return {
        status: 502,
        body: {
          error: 'The concierge returned an empty reply. Please try again.',
        },
      };
    }

    const uniqueValidIds: string[] = [];
    if (Array.isArray(parsed.recommendedProductIds)) {
      for (const id of parsed.recommendedProductIds) {
        if (typeof id === 'string' && VALID_PRODUCT_IDS.has(id) && !uniqueValidIds.includes(id)) {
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
        suggestedAction: sanitizeSuggestedAction(parsed.suggestedAction),
      },
    };
  } catch (error) {
    const status =
      error &&
      typeof error === 'object' &&
      'status' in error &&
      typeof (error as { status?: unknown }).status === 'number'
        ? (error as { status: number }).status
        : 502;
    const errName = error instanceof Error ? error.name : '';
    const errMessage = error instanceof Error ? error.message : 'Unknown error';

    console.error('Concierge API error:', status, errName, errMessage);

    if (status === 429) {
      return {
        status: 429,
        body: {
          error: 'The concierge is momentarily busy. Please try again in a few seconds.',
        },
      };
    }

    if (
      status === 408 ||
      status === 504 ||
      errName === 'AbortError' ||
      errName === 'TimeoutError' ||
      errName === 'APIConnectionTimeoutError' ||
      /timeout/i.test(errMessage)
    ) {
      return {
        status: 504,
        body: {
          error: 'The concierge took too long to respond. Please try sending your question again.',
        },
      };
    }

    return {
      status: 502,
      body: {
        error: 'Unable to reach the concierge right now. Please try again shortly.',
      },
    };
  }
}

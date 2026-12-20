import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';
import express, { NextFunction, Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { STORE_CONFIG } from './src/config/storeConfig';
import { PRODUCTS } from './src/data/catalog';
import type {
  ConciergeActionType,
  ConciergeHistoryEntry,
  ConciergeResponsePayload,
  ConciergeSuggestedAction,
} from './src/types/concierge';
import type { CategoryFilter } from './src/types/store';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const MAX_MESSAGE_LENGTH = 800;
const MAX_HISTORY_ITEMS = 12;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 24;

const VALID_PRODUCT_IDS = new Set(PRODUCTS.map((p) => p.id));

const VALID_CATEGORIES = new Set<CategoryFilter>([
  'all',
  'launch-harvest',
  'tees',
  'polos-hats',
  'fleece',
  'wildlife',
  'elephant-shop',
  'sets',
]);

const VALID_ACTION_TYPES = new Set<ConciergeActionType>([
  'none',
  'section',
  'discover',
  'elephant',
  'wholesale',
  'privacy',
  'quiz',
]);

function buildCatalogDigest(): string {
  return PRODUCTS.map((p) => {
    const colors = p.colors.map((c) => c.name).join(', ');
    const sizes = p.sizes.join(', ');
    return [
      `- ID: ${p.id} | SKU: ${p.sku} | Name: ${p.name} | Price: $${p.price} USD`,
      `  Category: ${p.category} (${p.categoryLabel}) | Season: ${p.seasonLabel}`,
      `  Colors: ${colors} | Sizes: ${sizes}`,
      `  Fabric: ${p.fabricSpec} | Fit: ${p.fitNote}`,
      `  Description: ${p.description}`,
      `  Styling: ${p.stylingNote}`,
    ].join('\n');
  }).join('\n\n');
}

function buildSystemInstruction(): string {
  const catalogDigest = buildCatalogDigest();
  const organicPillars = STORE_CONFIG.philosophy.organicCotton
    .map((line) => `- ${line}`)
    .join('\n');

  return `You are the Atelier Concierge for ${STORE_CONFIG.brand.name} (${STORE_CONFIG.brand.tagline}, founded ${STORE_CONFIG.brand.foundedYear}).

Voice & Tone:
- Speak in a calm, confident, editorial voice—warm, grounded, and refined.
- Keep responses short and natural: typically 1–3 crisp sentences, or a tight bulleted pick when comparing 2–3 pieces.
- Avoid stiff corporate filler, hypey sales clichés, exclamation-mark overload, emojis, and robotic disclaimers.
- Never mention prompts, system rules, schemas, APIs, or internal configuration labels.

Brand Philosophy & Knowledge:
- Core ethos: ${STORE_CONFIG.philosophy.core}
- The Conscious Leaf sensibility: ${STORE_CONFIG.philosophy.consciousLeaf} Weave this naturally into advice when relevant—never over-explain or sound scripted.
- Everyday luxury: ${STORE_CONFIG.philosophy.everydayLuxury}
- Intentional, actionable eco-fashion: ${STORE_CONFIG.philosophy.ecoFashion}
- Organic cotton benefits:
${organicPillars}

Storefront Pages & Navigation:
- Home: campaign lookbook, seasonal carousel, The Elephant Shop, Wildlife Sanctuary series, Gift Guide & Quiz entry.
- Collection: interactive catalog filterable by Flagship Editions (launch-harvest), Tees (tees), Polos & Hats (polos-hats), Fleece (fleece), Wildlife (wildlife), Elephant Shop (elephant-shop), and Sets (sets).
- Discover: editorial story, craftsmanship pillars, materials & lookbook folio.
- Elephant World: lore and chronicles of the unnamed plush mascot gentleman in emerald silk scarf.
- Wholesale & Corporate: private trade and corporate gifting inquiry modal.
- Our Privacy Code: house data discretion & Etsy payment privacy overview.
- Style & Gift Quiz: quick guided 4-step recommendation quiz.
- Newsletter: "The Collector's Dispatch" signup in the footer.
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
- Do NOT say an item is "in stock" or "selling fast"—say it can be previewed here and purchased via Buy on Etsy.
- If a shopper asks for something NOT in the catalog (e.g., leather jackets, denim, shoes, dresses, fragrances), say plainly and politely that we do not carry it, then recommend 1–2 closest matching items from the catalog below (or offer to point them to a relevant collection/page).
- Put exact product IDs you recommend in "recommendedProductIds" (max 3 IDs, empty array if none apply). Do not repeat raw URLs or SKUs inside "reply"—the interface renders clean Buy on Etsy cards for every recommended ID.
- Optionally set "suggestedAction" to help the shopper jump to the most relevant place on the site ("type": "none" if no navigation link is helpful). If "type" is "section", set "category" to one of: all, launch-harvest, tees, polos-hats, fleece, wildlife, elephant-shop, sets, and include a concise "label" (2–4 words).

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
        'Concise editorial response (1-3 sentences or tight bullets). No invented SKUs/prices/policies, no markdown headings, no raw URLs.',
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
          enum: ['none', 'section', 'discover', 'elephant', 'wholesale', 'privacy', 'quiz'],
        },
        category: {
          type: 'string',
          enum: [
            'all',
            'launch-harvest',
            'tees',
            'polos-hats',
            'fleece',
            'wildlife',
            'elephant-shop',
            'sets',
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
  if (typeof candidate.type !== 'string' || !VALID_ACTION_TYPES.has(candidate.type as ConciergeActionType)) {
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
      typeof candidate.category === 'string' && VALID_CATEGORIES.has(candidate.category as CategoryFilter)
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

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '16kb' }));

  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err && typeof err === 'object' && 'type' in err && (err as { type?: string }).type === 'entity.parse.failed') {
      res.status(400).json({ error: 'Invalid JSON request payload.' });
      return;
    }
    if (err && typeof err === 'object' && 'type' in err && (err as { type?: string }).type === 'entity.too.large') {
      res.status(413).json({ error: 'Message payload is too large.' });
      return;
    }
    next(err);
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/concierge', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'You have sent several notes in a row. Please pause a moment and try again.',
      });
      return;
    }

    const rawMessage = req.body?.message;
    if (typeof rawMessage !== 'string') {
      res.status(400).json({ error: 'Please include a message string.' });
      return;
    }

    const message = rawMessage.trim();
    if (message.length === 0) {
      res.status(400).json({ error: 'Please enter a question before sending.' });
      return;
    }
    if (message.length > MAX_MESSAGE_LENGTH) {
      res.status(400).json({
        error: `Please keep your note under ${MAX_MESSAGE_LENGTH} characters.`,
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: `The Atelier Concierge is temporarily unavailable. You can reach us at ${STORE_CONFIG.brand.supportEmail}.`,
      });
      return;
    }

    const history = sanitizeHistory(req.body?.history);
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
        res.status(502).json({
          error: 'The concierge could not compose a response right now. Please try again.',
        });
        return;
      }

      let parsed: Partial<ConciergeResponsePayload>;
      try {
        parsed = JSON.parse(rawOutput) as Partial<ConciergeResponsePayload>;
      } catch {
        // If structured JSON ever fails to parse cleanly, treat as an upstream formatting issue
        res.status(502).json({
          error: 'Received an unexpected reply format. Please try sending your question again.',
        });
        return;
      }

      const reply = typeof parsed.reply === 'string' ? parsed.reply.trim() : '';
      if (!reply) {
        res.status(502).json({
          error: 'The concierge returned an empty reply. Please try again.',
        });
        return;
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

      const payload: ConciergeResponsePayload = {
        reply,
        recommendedProductIds: uniqueValidIds,
        suggestedAction: sanitizeSuggestedAction(parsed.suggestedAction),
      };

      res.json(payload);
    } catch (error) {
      const status =
        error && typeof error === 'object' && 'status' in error && typeof (error as { status?: unknown }).status === 'number'
          ? (error as { status: number }).status
          : 502;
      const errName = error instanceof Error ? error.name : '';
      const errMessage = error instanceof Error ? error.message : 'Unknown error';

      console.error('Concierge API error:', status, errName, errMessage);

      if (status === 429) {
        res.status(429).json({
          error: 'The concierge is momentarily busy. Please try again in a few seconds.',
        });
        return;
      }

      if (
        status === 408 ||
        status === 504 ||
        errName === 'AbortError' ||
        errName === 'TimeoutError' ||
        errName === 'APIConnectionTimeoutError' ||
        /timeout/i.test(errMessage)
      ) {
        res.status(504).json({
          error: 'The concierge took too long to respond. Please try sending your question again.',
        });
        return;
      }

      res.status(502).json({
        error: 'Unable to reach the concierge right now. Please try again shortly.',
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((req, res, next) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'Not found.' });
        return;
      }
      if (req.method !== 'GET') {
        next();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, HOST, () => {
    console.log(`Budderfly Collection server running at http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

import { ArrowUpRight, ExternalLink, MessageSquare, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { STORE_CONFIG } from '../config/storeConfig';
import { getProductById } from '../data/catalog';
import { getProductEtsyUrl } from '../data/etsyLinks';
import type {
  ConciergeHistoryEntry,
  ConciergeResponsePayload,
  ConciergeSuggestedAction,
} from '../types/concierge';
import { formatProductPrice, type CategoryFilter, type Product } from '../types/store';
import { trackEtsyClick } from '../utils/analytics';
import { BotanicalMark } from './BotanicalMark';
import { ResilientImage } from './ResilientImage';

interface ConciergeMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  products?: Product[];
  suggestedAction?: ConciergeSuggestedAction;
}

interface ConciergeWidgetProps {
  hidden?: boolean;
  onSelectProduct: (product: Product) => void;
  onOpenSection: (category: CategoryFilter) => void;
  onOpenDiscover: () => void;
  onOpenElephantWorld: () => void;
  onOpenPartnership: () => void;
  onOpenPrivacy: () => void;
  onOpenQuiz: () => void;
}

const WELCOME_MESSAGE: ConciergeMessage = {
  id: 'welcome',
  role: 'assistant',
  text: STORE_CONFIG.concierge.welcomeMessage,
};

function defaultActionLabel(action: ConciergeSuggestedAction): string {
  switch (action.type) {
    case 'section': {
      const names: Record<CategoryFilter, string> = {
        all: 'Browse Collection',
        tees: 'Shop Tees',
        'hoodies-fleece': 'Hoodies & Fleece',
        'polo-knitwear': 'Polo & Knitwear',
        headwear: 'Shop Headwear',
        jackets: 'Shop Jackets',
        home: 'Budderfly at Home',
        accessories: 'Shop Accessories',
      };
      return action.category ? names[action.category] : 'Browse Collection';
    }
    case 'discover':
      return 'Read Discover';
    case 'elephant':
      return 'Enter Elephant World';
    case 'wholesale':
      return 'Wholesale & Corporate';
    case 'privacy':
      return 'Our Privacy Code';
    case 'quiz':
      return 'Open Gift Quiz';
    default:
      return 'Explore';
  }
}

function renderFormattedReply(text: string) {
  const lines = text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length === 0) return null;

  const isBullet = (line: string) => /^[-•*]\s+/.test(line);
  const blocks: Array<{ type: 'p' | 'ul'; items: string[] }> = [];

  for (const line of lines) {
    if (isBullet(line)) {
      const content = line.replace(/^[-•*]\s+/, '').trim();
      const prev = blocks[blocks.length - 1];
      if (prev && prev.type === 'ul') {
        prev.items.push(content);
      } else {
        blocks.push({ type: 'ul', items: [content] });
      }
    } else {
      blocks.push({ type: 'p', items: [line] });
    }
  }

  return (
    <div className="space-y-2 text-[13px] leading-[1.58] text-[#1A1A1A]">
      {blocks.map((block, idx) =>
        block.type === 'ul' ? (
          <ul key={idx} className="space-y-1 pl-4">
            {block.items.map((item, itemIdx) => (
              <li
                key={itemIdx}
                className="relative before:absolute before:top-[0.55em] before:-left-3 before:h-1 before:w-1 before:rounded-full before:bg-[#C5A567]"
              >
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <p key={idx}>{block.items[0]}</p>
        )
      )}
    </div>
  );
}

export function ConciergeWidget({
  hidden = false,
  onSelectProduct,
  onOpenSection,
  onOpenDiscover,
  onOpenElephantWorld,
  onOpenPartnership,
  onOpenPrivacy,
  onOpenQuiz,
}: ConciergeWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ConciergeMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const msgCounterRef = useRef(0);

  const scrollToBottom = useCallback(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, []);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [isOpen, messages, isLoading, errorMsg, scrollToBottom]);

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 180);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    window.setTimeout(() => launcherRef.current?.focus(), 0);
  }, []);

  const handleReset = useCallback(() => {
    abortRef.current?.abort();
    setMessages([WELCOME_MESSAGE]);
    setInput('');
    setErrorMsg(null);
    setLastFailedPrompt(null);
    setIsLoading(false);
    inputRef.current?.focus();
  }, []);

  const handleSuggestedAction = useCallback(
    (action: ConciergeSuggestedAction) => {
      setIsOpen(false);
      switch (action.type) {
        case 'section':
          onOpenSection(action.category ?? 'all');
          break;
        case 'discover':
          onOpenDiscover();
          break;
        case 'elephant':
          onOpenElephantWorld();
          break;
        case 'wholesale':
          onOpenPartnership();
          break;
        case 'privacy':
          onOpenPrivacy();
          break;
        case 'quiz':
          onOpenQuiz();
          break;
        default:
          break;
      }
    },
    [
      onOpenSection,
      onOpenDiscover,
      onOpenElephantWorld,
      onOpenPartnership,
      onOpenPrivacy,
      onOpenQuiz,
    ]
  );

  const sendMessage = useCallback(
    async (rawText: string, appendUserBubble = true) => {
      const trimmed = rawText.trim();
      if (!trimmed || isLoading) return;

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      let didTimeout = false;
      const timeoutId = window.setTimeout(() => {
        didTimeout = true;
        controller.abort();
      }, 20_000);

      const history: ConciergeHistoryEntry[] = messages
        .filter((m) => m.id !== 'welcome')
        .slice(-10)
        .map((m) => ({ role: m.role, text: m.text }));

      if (appendUserBubble) {
        msgCounterRef.current += 1;
        setMessages((prev) => [
          ...prev,
          { id: `u-${msgCounterRef.current}`, role: 'user', text: trimmed },
        ]);
      }

      setInput('');
      setErrorMsg(null);
      setLastFailedPrompt(null);
      setIsLoading(true);

      try {
        const res = await fetch(STORE_CONFIG.concierge.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: trimmed, history }),
          signal: controller.signal,
        });

        const data = (await res.json().catch(() => null)) as
          | (ConciergeResponsePayload & { error?: string })
          | null;

        if (!res.ok) {
          throw new Error(
            data?.error || 'Unable to reach the concierge right now. Please try again shortly.'
          );
        }

        if (!data || typeof data.reply !== 'string' || !data.reply.trim()) {
          throw new Error('Received an empty response. Please try again.');
        }

        const matchedProducts = (data.recommendedProductIds ?? [])
          .map((id) => getProductById(id))
          .filter((p): p is Product => Boolean(p))
          .slice(0, 3);

        msgCounterRef.current += 1;
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${msgCounterRef.current}`,
            role: 'assistant',
            text: data.reply,
            products: matchedProducts.length > 0 ? matchedProducts : undefined,
            suggestedAction:
              data.suggestedAction && data.suggestedAction.type !== 'none'
                ? data.suggestedAction
                : undefined,
          },
        ]);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          if (didTimeout) {
            setErrorMsg('The concierge took too long to respond. Please try again.');
            setLastFailedPrompt(trimmed);
          }
          return;
        }
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'Unable to reach the concierge right now. Please try again.'
        );
        setLastFailedPrompt(trimmed);
      } finally {
        window.clearTimeout(timeoutId);
        if (abortRef.current === controller) {
          abortRef.current = null;
          setIsLoading(false);
        }
      }
    },
    [isLoading, messages]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input, true);
  };

  if (hidden) return null;

  const showStarterChips = messages.length === 1 && !isLoading;

  return (
    <div className="pointer-events-none fixed right-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-end sm:right-6 sm:bottom-6">
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.section
            key="concierge-panel"
            role="dialog"
            aria-modal="false"
            aria-label={`${STORE_CONFIG.brand.name} ${STORE_CONFIG.concierge.title}`}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto flex h-[min(560px,calc(100dvh-5.5rem))] w-[calc(100vw-1.5rem)] max-w-[392px] flex-col overflow-hidden rounded-sm border border-[#102017]/20 bg-[#FAF8F4] text-[#141414] shadow-[0_20px_50px_-12px_rgba(16,32,23,0.35)] sm:w-[392px]"
          >
            {/* Header */}
            <header className="flex shrink-0 items-center justify-between border-b border-[#C5A567]/30 bg-[#102017] px-4 py-3.5 text-white sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <BotanicalMark className="h-5 w-4 shrink-0" />
                <div className="min-w-0">
                  <h2 className="truncate font-serif text-[19px] leading-tight font-light tracking-[0.01em] text-white">
                    {STORE_CONFIG.concierge.title}
                  </h2>
                  <p className="truncate text-[10px] font-medium tracking-[0.16em] text-[#C5A567] uppercase">
                    {STORE_CONFIG.concierge.subtitle}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                {messages.length > 1 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Start new conversation"
                    title="New conversation"
                    className="cursor-pointer rounded-full p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A567]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close Budderfly Concierge"
                  className="cursor-pointer rounded-full p-1.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A567]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            {/* Messages */}
            <div
              className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4 sm:px-5"
              role="log"
              aria-live="polite"
              aria-label="Concierge conversation"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={
                      msg.role === 'user'
                        ? 'max-w-[85%] rounded-sm bg-[#102017] px-3.5 py-2.5 text-[13px] leading-[1.52] text-[#FAF8F4]'
                        : 'max-w-[94%] rounded-sm border border-[#102017]/10 bg-white px-3.5 py-3 shadow-[0_1px_2px_rgba(16,32,23,0.04)]'
                    }
                  >
                    {msg.role === 'user' ? msg.text : renderFormattedReply(msg.text)}
                  </div>

                  {/* Grounded Product Recommendations */}
                  {msg.products && msg.products.length > 0 && (
                    <div className="mt-2 w-[94%] space-y-2">
                      {msg.products.map((product) => {
                        const cover = product.images[0];
                        return (
                          <div
                            key={product.id}
                            className="flex items-stretch gap-3 rounded-sm border border-[#102017]/12 bg-white p-2 transition-colors hover:border-[#C5A567]/70"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setIsOpen(false);
                                onSelectProduct(product);
                              }}
                              className="relative h-[68px] w-[54px] shrink-0 cursor-pointer overflow-hidden bg-[#EFEDE8] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#102017]"
                              aria-label={`Preview ${product.name}`}
                            >
                              {cover && (
                                <ResilientImage
                                  src={cover.srcSm || cover.src}
                                  alt={cover.alt}
                                  decorative
                                  sizes="54px"
                                  focalPosition={cover.focalPosition || 'center center'}
                                  className="h-full w-full"
                                />
                              )}
                            </button>
                            <div className="flex min-w-0 flex-1 flex-col justify-between">
                              <button
                                type="button"
                                onClick={() => {
                                  setIsOpen(false);
                                  onSelectProduct(product);
                                }}
                                className="cursor-pointer text-left focus-visible:outline-none focus-visible:underline"
                              >
                                <p className="truncate font-serif text-[14px] leading-snug text-[#141414]">
                                  {product.name}
                                </p>
                                <p className="text-[11px] text-[#5B5B56]">
                                  {formatProductPrice(product)} · {product.categoryLabel}
                                </p>
                              </button>
                              <div className="mt-1.5 flex items-center gap-2">
                                <a
                                  href={getProductEtsyUrl(product)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => trackEtsyClick(product.slug, product.price)}
                                  className="inline-flex items-center gap-1 border border-[#C5A567]/70 bg-[#102017] px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] text-[#F5EFE2] uppercase transition-colors hover:bg-[#193324] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A567]"
                                >
                                  Buy on Etsy
                                  <ExternalLink className="h-2.5 w-2.5 text-[#C5A567]" />
                                </a>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsOpen(false);
                                    onSelectProduct(product);
                                  }}
                                  className="cursor-pointer text-[10px] font-medium tracking-[0.1em] text-[#102017]/80 uppercase underline-offset-4 hover:underline focus-visible:outline-none focus-visible:underline"
                                >
                                  Details
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Contextual Site Navigation */}
                  {msg.suggestedAction && msg.suggestedAction.type !== 'none' && (
                    <button
                      type="button"
                      onClick={() => handleSuggestedAction(msg.suggestedAction!)}
                      className="mt-2 inline-flex cursor-pointer items-center gap-1 border-b border-[#C5A567] pb-0.5 text-[11px] font-medium tracking-[0.1em] text-[#102017] uppercase transition-colors hover:text-[#1F4A33] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A567]"
                    >
                      {msg.suggestedAction.label || defaultActionLabel(msg.suggestedAction)}
                      <ArrowUpRight className="h-3 w-3 text-[#B69350]" />
                    </button>
                  )}
                </div>
              ))}

              {/* Starter Chips + Direct Gift Quiz Shortcut */}
              {showStarterChips && (
                <div className="space-y-2.5 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {STORE_CONFIG.concierge.starterChips.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => void sendMessage(chip, true)}
                        className="cursor-pointer border border-[#102017]/18 bg-white px-2.5 py-1.5 text-[11.5px] leading-none text-[#1C2A22] transition-colors hover:border-[#C5A567] hover:bg-[#102017] hover:text-[#FAF8F4] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#102017]"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onOpenQuiz();
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 border-b border-[#C5A567]/80 pb-0.5 text-[10.5px] font-medium tracking-[0.12em] text-[#102017] uppercase transition-colors hover:border-[#102017] hover:text-[#1F4A33] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A567]"
                  >
                    <Sparkles className="h-3 w-3 text-[#B69350]" aria-hidden="true" />
                    <span>Take the 4-Step Style &amp; Gift Quiz</span>
                    <ArrowUpRight className="h-3 w-3 text-[#B69350]" aria-hidden="true" />
                  </button>
                </div>
              )}

              {/* Typing Indicator */}
              {isLoading && (
                <div
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#102017]/10 bg-white px-3.5 py-3"
                  role="status"
                  aria-label="Concierge is typing"
                >
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C5A567]" />
                  <span
                    className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C5A567]"
                    style={{ animationDelay: '160ms' }}
                  />
                  <span
                    className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C5A567]"
                    style={{ animationDelay: '320ms' }}
                  />
                </div>
              )}

              {/* Honest Error State */}
              {errorMsg && !isLoading && (
                <div
                  role="alert"
                  className="rounded-sm border border-[#8B3A2B]/25 bg-[#FDF5F3] px-3.5 py-2.5 text-[12px] leading-relaxed text-[#6E2C20]"
                >
                  <p>{errorMsg}</p>
                  {lastFailedPrompt && (
                    <button
                      type="button"
                      onClick={() => void sendMessage(lastFailedPrompt, false)}
                      className="mt-1.5 cursor-pointer text-[11px] font-semibold tracking-[0.08em] text-[#102017] uppercase underline underline-offset-4 hover:text-[#1F4A33]"
                    >
                      Retry
                    </button>
                  )}
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="shrink-0 border-t border-[#102017]/12 bg-white px-3 py-3 sm:px-4"
            >
              <div className="flex items-center gap-2 border border-[#102017]/20 bg-[#FAF8F4] px-3 py-1.5 focus-within:border-[#102017]">
                <label htmlFor="concierge-input" className="sr-only">
                  Ask the Budderfly Concierge
                </label>
                <input
                  ref={inputRef}
                  id="concierge-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about fit, organic cotton, or Etsy…"
                  maxLength={800}
                  autoComplete="off"
                  disabled={isLoading}
                  className="min-w-0 flex-1 bg-transparent py-1 text-[13px] text-[#141414] placeholder:text-[#7A7A72] focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={isLoading || input.trim().length === 0}
                  aria-label="Send message"
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-sm bg-[#102017] text-[#FAF8F4] transition-colors hover:bg-[#1A3526] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A567]"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mt-1.5 flex items-center justify-center gap-2 text-[10px] tracking-[0.04em] text-[#7A7A72]">
                <span className="truncate">{STORE_CONFIG.etsy.freeShippingSummary}</span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenQuiz();
                  }}
                  className="shrink-0 cursor-pointer font-medium text-[#102017]/80 underline underline-offset-2 transition-colors hover:text-[#1F4A33]"
                >
                  Gift Quiz
                </button>
              </div>
            </form>
          </motion.section>
        ) : (
          <motion.button
            key="concierge-launcher"
            ref={launcherRef}
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label={`Open ${STORE_CONFIG.concierge.title}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto group flex h-13 w-13 cursor-pointer items-center justify-center rounded-full border border-[#C5A567]/75 bg-[#102017] text-[#FAF8F4] shadow-[0_10px_28px_-6px_rgba(16,32,23,0.45)] transition-colors duration-200 hover:border-[#C5A567] hover:bg-[#173022] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A567] focus-visible:ring-offset-2"
          >
            <MessageSquare className="h-5 w-5 text-[#FAF8F4] transition-transform duration-200 group-hover:scale-105" strokeWidth={1.6} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

import { ArrowRight, ExternalLink, RotateCcw, Send, X } from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { PRODUCTS } from '../data/catalog';
import { getProductEtsyUrl } from '../data/etsyLinks';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { formatProductPrice, Product, ToneFamily } from '../types/store';
import { trackEtsyClick } from '../utils/analytics';
import { BotanicalMark } from './BotanicalMark';
import { ResilientImage } from './ResilientImage';

interface StyleQuizChatbotProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

type RecipientChoice = 'self' | 'gift' | 'group';
type FeelChoice = 'light' | 'warm' | 'home';
type BudgetChoice = 'under-50' | '50-100' | 'over-100';

interface QuizAnswers {
  recipient?: RecipientChoice;
  feel?: FeelChoice;
  tone?: ToneFamily;
  budget?: BudgetChoice;
}

interface ChatMessage {
  id: string;
  sender: 'advisor' | 'client';
  text: string;
  recommendations?: Product[];
}

function scoreProduct(product: Product, answers: QuizAnswers): number {
  let score = 0;

  if (answers.feel === 'home') {
    if (product.category === 'home') score += 6;
    else if (product.category === 'accessories') score += 2;
  } else if (answers.feel === 'light') {
    if (product.category === 'tees' || product.category === 'headwear' || product.category === 'polo-knitwear') {
      score += 4;
    }
    if (product.season === 'spring-summer' || product.season === 'year-round') score += 2;
  } else if (answers.feel === 'warm') {
    if (product.category === 'hoodies-fleece' || product.category === 'jackets' || product.category === 'polo-knitwear') {
      score += 5;
    }
    if (product.season === 'fall-winter') score += 2;
  }

  if (answers.tone && product.toneFamily === answers.tone) {
    score += 3;
  }

  if (answers.budget === 'under-50' && product.price < 50) score += 6;
  else if (answers.budget === '50-100' && product.price >= 50 && product.price <= 100) score += 6;
  else if (answers.budget === 'over-100' && product.price > 100) score += 6;

  if (answers.recipient === 'gift' && product.giftGroups && product.giftGroups.length > 0) {
    score += 2;
  }
  if (answers.recipient === 'group' && (product.isInauguralCore || product.category === 'home')) {
    score += 2;
  }

  return score;
}

function answerGeneralQuestion(input: string): { text: string; recommendations?: Product[] } {
  const q = input.toLowerCase();

  if (q.includes('ship') || q.includes('delivery') || q.includes('free') || q.includes('etsy')) {
    return {
      text: `${SITE_CONFIG.shippingSummary} ${SITE_CONFIG.trustBlock}`,
    };
  }

  if (q.includes('gift') || q.includes('present') || q.includes('group') || q.includes('host')) {
    const giftPicks = PRODUCTS.filter((p) =>
      ['embroidered-leaf-dad-hat', 'ceramic-mug', 'oakmoss-amber-candle'].includes(p.id)
    );
    return {
      text: 'Easy gifts under $50 with no size stress: the Embroidered Leaf Dad Hat ($39.99), Oakmoss & Amber Candle ($44.99), or Ceramic Mug ($22.99). Orders $200 and up ship free in the U.S.',
      recommendations: giftPicks,
    };
  }

  if (q.includes('polo') || q.includes('knit') || q.includes('sweater') || q.includes('quarter')) {
    const poloPicks = PRODUCTS.filter((p) =>
      ['embroidered-leaf-polo', 'embroidered-leaf-quarter-zip', 'knitted-leaf-sweater'].includes(p.id)
    );
    return {
      text: 'Our polos and quarter-zips have a classic fit. The knitwear pieces are a soft 55/45 cotton-poly blend (not wool), with one small leaf mark.',
      recommendations: poloPicks,
    };
  }

  if (q.includes('jacket') || q.includes('sherpa') || q.includes('duck')) {
    const jacketPicks = PRODUCTS.filter((p) =>
      ['duck-cloth-work-jacket', 'sherpa-jacket', 'sherpa-vest'].includes(p.id)
    );
    return {
      text: 'Three outerwear layers in our Jackets lineup — the Duck Cloth Work Jacket, Sherpa Jacket, and Sherpa Vest. Classic fit, made to order.',
      recommendations: jacketPicks,
    };
  }

  if (q.includes('home') || q.includes('pillow') || q.includes('candle') || q.includes('mug') || q.includes('apron')) {
    const homePicks = PRODUCTS.filter((p) =>
      ['lumbar-pillow-wheat', 'sherpa-throw-blanket', 'organic-apron'].includes(p.id)
    );
    return {
      text: 'Budderfly at Home covers pillows, a sherpa throw, candles, kitchen towels, aprons, mugs, coasters, and wall art.',
      recommendations: homePicks,
    };
  }

  if (q.includes('hoodie') || q.includes('fleece') || q.includes('beanie')) {
    const coldPicks = PRODUCTS.filter((p) =>
      ['organic-hoodie-leaf-cuff', 'organic-cotton-mineral-dye-hoodie', 'espresso-crest-hoodie'].includes(p.id)
    );
    return {
      text: 'We carry classic cotton-poly fleece hoodies alongside our Organic Leaf Cuff and Mineral Dye organic options. Between sizes? Size up for a relaxed fit.',
      recommendations: coldPicks,
    };
  }

  if (q.includes('organic')) {
    const organicPicks = PRODUCTS.filter((p) => p.isOrganic).slice(0, 3);
    return {
      text: 'We clearly mark which pieces are organic right on every listing — including the Organic Leaf Tee, Organic Hoodie, Organic Dad Hat, Organic Bucket Hat, and Organic Apron.',
      recommendations: organicPicks,
    };
  }

  if (q.includes('size') || q.includes('fit')) {
    return {
      text: 'Unisex, classic male-driven cut across tees, hoodies, and outerwear. Between sizes? Size up for a relaxed fit. Note: the Organic Leaf Beanie runs small.',
    };
  }

  return {
    text: 'Ask me about gifts by budget, sizing, organic pieces, home goods, or Etsy shipping — or tap through the 4 quick questions above.',
  };
}

export function StyleQuizChatbot({
  isOpen,
  onClose,
  onSelectProduct,
}: StyleQuizChatbotProps) {
  const [step, setStep] = useState<number>(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'advisor',
      text: 'Answer four quick questions and I will pull three Budderfly Collection pieces that fit. Or just type a question below.',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, step, isOpen]);

  const topPicks = useMemo(() => {
    if (step < 4) return [];
    return [...PRODUCTS]
      .sort((a, b) => scoreProduct(b, answers) - scoreProduct(a, answers))
      .slice(0, 3);
  }, [step, answers]);

  if (!isOpen) return null;

  const handleSelectOption = (
    patch: Partial<QuizAnswers>,
    clientLabel: string,
    nextStep: number
  ) => {
    const updated = { ...answers, ...patch };
    setAnswers(updated);

    const newMsgs: ChatMessage[] = [
      ...messages,
      { id: `client-${Date.now()}`, sender: 'client', text: clientLabel },
    ];

    if (nextStep === 4) {
      const topMatches = [...PRODUCTS]
        .sort((a, b) => scoreProduct(b, updated) - scoreProduct(a, updated))
        .slice(0, 3);

      newMsgs.push({
        id: `advisor-${Date.now() + 1}`,
        sender: 'advisor',
        text: `Here are three picks from the catalog. Click any piece for full fabric and fit details, or head straight to Etsy (${SITE_CONFIG.shippingSummary}).`,
        recommendations: topMatches,
      });
    }

    setMessages(newMsgs);
    setStep(nextStep);
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setStep(0);
    setMessages([
      {
        id: `reset-${Date.now()}`,
        sender: 'advisor',
        text: 'Let us try again. Who are you shopping for?',
      },
    ]);
  };

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed) return;

    const reply = answerGeneralQuestion(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `c-${Date.now()}`, sender: 'client', text: trimmed },
      {
        id: `a-${Date.now() + 1}`,
        sender: 'advisor',
        text: reply.text,
        recommendations: reply.recommendations,
      },
    ]);
    setInputText('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Budderfly Collection Style & Gift Quiz"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="flex h-full w-full max-w-[460px] flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-black/10 bg-[#102017] px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <BotanicalMark className="h-4 w-4 text-[#C5A567]" />
            <div>
              <h2 className="font-serif text-xl font-light tracking-[0.02em] text-white">
                Style &amp; Gift Quiz
              </h2>
              <p className="text-[10px] tracking-[0.16em] text-[#C5A567] uppercase">
                Budderfly Collection
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleResetQuiz}
              aria-label="Restart Style & Gift Quiz"
              title="Restart quiz"
              className="flex h-9 w-9 cursor-pointer items-center justify-center text-white/70 transition-colors hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Style & Gift Quiz"
              className="flex h-9 w-9 cursor-pointer items-center justify-center text-white/70 transition-colors hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto bg-[#FAF9F6] px-5 py-6">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'client' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[90%] border px-4 py-3 text-xs leading-relaxed ${
                  msg.sender === 'client'
                    ? 'border-[#102017] bg-[#102017] text-white'
                    : 'border-black/10 bg-white text-[#141414]'
                }`}
              >
                {msg.text}
              </div>

              {msg.recommendations && msg.recommendations.length > 0 && (
                <div className="mt-3 w-full space-y-2.5">
                  {msg.recommendations.map((rec) => {
                    const etsyUrl = getProductEtsyUrl(rec);
                    return (
                      <div
                        key={rec.id}
                        className="flex items-center gap-3 border border-black/10 bg-white p-2.5"
                      >
                        <button
                          type="button"
                          onClick={() => onSelectProduct(rec)}
                          className="h-20 w-15 shrink-0 cursor-pointer overflow-hidden bg-[#EFECE5]"
                        >
                          <ResilientImage
                            src={rec.images[0].srcSm}
                            sizes="64px"
                            alt={rec.images[0].alt}
                            focalPosition={rec.images[0].focalPosition}
                          />
                        </button>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] tracking-[0.14em] text-[#9A7B3E] uppercase">
                            {rec.categoryLabel}
                          </p>
                          <button
                            type="button"
                            onClick={() => onSelectProduct(rec)}
                            className="mt-0.5 block cursor-pointer truncate text-left font-serif text-base font-medium text-[#141414] hover:text-[#102017]"
                          >
                            {rec.name}
                          </button>
                          <p className="text-[11px] text-[#141414]/65 tabular-nums">
                            {formatProductPrice(rec)} · {rec.colors[0].name}
                          </p>
                        </div>
                        <a
                          href={etsyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackEtsyClick(rec.slug, rec.price)}
                          className="inline-flex shrink-0 items-center gap-1 border border-[#C5A567]/75 bg-[#102017] px-3 py-2 text-[10px] font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#1B3527]"
                        >
                          <span>Buy on Etsy</span>
                          <ExternalLink className="h-2.5 w-2.5 text-[#E9D19C]" aria-hidden="true" />
                        </a>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}

          {step === 0 && (
            <div className="border border-black/10 bg-white p-4">
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#9A7B3E] uppercase">
                Question 01 / 04
              </p>
              <p className="mt-1 font-serif text-lg text-[#141414]">
                Who are you shopping for?
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => handleSelectOption({ recipient: 'self' }, 'Myself', 1)}
                  className="flex cursor-pointer items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span>Myself</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectOption({ recipient: 'gift' }, 'A gift for someone', 1)}
                  className="flex cursor-pointer items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span>A Gift for Someone</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectOption({ recipient: 'group' }, 'A team or group gift', 1)}
                  className="flex cursor-pointer items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span>A Team or Group Gift</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="border border-black/10 bg-white p-4">
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#9A7B3E] uppercase">
                Question 02 / 04
              </p>
              <p className="mt-1 font-serif text-lg text-[#141414]">
                What kind of piece sounds right?
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleSelectOption({ feel: 'light' }, 'Tees, polos, or hats', 2)
                  }
                  className="flex cursor-pointer items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span>Everyday Tees, Polos &amp; Hats</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSelectOption({ feel: 'warm' }, 'Hoodies, knits, or jackets', 2)
                  }
                  className="flex cursor-pointer items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span>Warm Hoodies, Knits &amp; Jackets</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSelectOption({ feel: 'home' }, 'Something for the home', 2)
                  }
                  className="flex cursor-pointer items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span>Something for the Home</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="border border-black/10 bg-white p-4">
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#9A7B3E] uppercase">
                Question 03 / 04
              </p>
              <p className="mt-1 font-serif text-lg text-[#141414]">
                Which color family do you lean toward?
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => handleSelectOption({ tone: 'forest-sage' }, 'Forest & Sage', 3)}
                  className="flex cursor-pointer items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="h-3.5 w-3.5 border border-black/20 bg-[#183626]" />
                    <span>Forest Green &amp; Sage</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectOption({ tone: 'sand-camel' }, 'Sand & Cream', 3)}
                  className="flex cursor-pointer items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="h-3.5 w-3.5 border border-black/20 bg-[#CBB89D]" />
                    <span>Warm Sand &amp; Cream</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectOption({ tone: 'espresso-onyx' }, 'Espresso & Black', 3)}
                  className="flex cursor-pointer items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="h-3.5 w-3.5 border border-black/20 bg-[#3B2B22]" />
                    <span>Espresso, Charcoal &amp; Black</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="border border-black/10 bg-white p-4">
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#9A7B3E] uppercase">
                Question 04 / 04
              </p>
              <p className="mt-1 font-serif text-lg text-[#141414]">
                What budget feels right?
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => handleSelectOption({ budget: 'under-50' }, 'Under $50', 4)}
                  className="flex cursor-pointer items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span>Under $50 (Tees, Hats, Candles &amp; Mugs)</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectOption({ budget: '50-100' }, '$50–$100', 4)}
                  className="flex cursor-pointer items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span>$50–$100 (Polos, Hoodies, Sweaters &amp; Throws)</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectOption({ budget: 'over-100' }, 'Over $100', 4)}
                  className="flex cursor-pointer items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span>Over $100 (Jackets &amp; Cardigans)</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
              </div>
            </div>
          )}

          {step >= 4 && topPicks.length > 0 && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={handleResetQuiz}
                className="inline-flex cursor-pointer items-center gap-1.5 border-b border-[#141414]/45 pb-0.5 text-[10px] font-medium tracking-[0.16em] text-[#141414] uppercase transition-colors hover:border-[#102017] hover:text-[#102017]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Start Over</span>
              </button>
            </div>
          )}

          <div ref={endRef} />
        </div>

        <form
          onSubmit={handleSendMessage}
          className="border-t border-black/10 bg-white px-5 py-4"
        >
          <div className="flex items-center gap-2">
            <label htmlFor="advisor-question" className="sr-only">
              Ask about sizing, gifts, or Etsy shipping
            </label>
            <input
              id="advisor-question"
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask about sizing, organic pieces, or shipping..."
              className="min-h-[42px] flex-1 border border-black/20 bg-[#FAF9F6] px-3.5 text-xs text-[#141414] placeholder:text-[#141414]/45 focus:border-[#102017] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-[42px] w-[42px] shrink-0 cursor-pointer items-center justify-center bg-[#102017] text-white transition-colors hover:bg-[#1B3527]"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

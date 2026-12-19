import { ArrowRight, ExternalLink, RotateCcw, Send, X } from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import { getProductEtsyUrl } from '../data/etsyLinks';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { Product, ToneFamily } from '../types/store';
import { BotanicalMark } from './BotanicalMark';
import { ResilientImage } from './ResilientImage';

interface StyleQuizChatbotProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

type RecipientChoice = 'self' | 'gift' | 'corporate';
type SeasonChoice = 'spring-summer' | 'fall-winter' | 'year-round';
type TierChoice = 'tee-hat' | 'polo' | 'hoodie' | 'set';

interface QuizAnswers {
  recipient?: RecipientChoice;
  season?: SeasonChoice;
  tone?: ToneFamily;
  tier?: TierChoice;
}

interface ChatMessage {
  id: string;
  sender: 'advisor' | 'client';
  text: string;
  recommendations?: Product[];
}

function scoreProduct(product: Product, answers: QuizAnswers): number {
  let score = 0;

  if (answers.season) {
    if (product.season === answers.season) score += 4;
    else if (product.season === 'year-round') score += 2;
  }

  if (answers.tone && product.toneFamily === answers.tone) {
    score += 3;
  }

  if (answers.tier === 'tee-hat' && (product.price === 30 || product.price === 35)) {
    score += 5;
  } else if (answers.tier === 'polo' && product.price === 65) {
    score += 6;
  } else if (answers.tier === 'hoodie' && product.price === 75) {
    score += 5;
  } else if (answers.tier === 'set' && product.price === 85) {
    score += 6;
  }

  if (answers.recipient === 'gift' && product.id === 'botanical-dad-hat') {
    score += 2;
  }
  if (answers.recipient === 'corporate' && (product.id === 'budderfly-crest-polo' || product.id === 'plant-manager-tee')) {
    score += 3;
  }

  return score;
}

function answerGeneralQuestion(input: string): { text: string; recommendations?: Product[] } {
  const q = input.toLowerCase();

  if (q.includes('ship') || q.includes('delivery') || q.includes('free') || q.includes('etsy')) {
    return {
      text: 'All purchases are fulfilled seamlessly through our official Budderfly Collection Etsy store—with Free Shipping on Orders Over $200 automatically applied on qualifying orders.',
    };
  }

  if (q.includes('gift') || q.includes('present') || q.includes('corporate') || q.includes('bulk')) {
    const giftPicks = PRODUCTS.filter((p) =>
      ['botanical-dad-hat', 'budderfly-crest-polo', 'plant-manager-tee'].includes(p.id)
    );
    return {
      text: 'For effortless gifting, the Botanical Crest Embroidered Cap ($35, One Size) needs no size guesswork, while the Budderfly Crest Embroidered Polo ($65) and Plant Manager Tee ($30) elevate corporate or milestone presents. You can add a personal gift note directly when ordering on Etsy.',
      recommendations: giftPicks,
    };
  }

  if (q.includes('polo') || q.includes('hat') || q.includes('cap')) {
    const warmPicks = PRODUCTS.filter((p) =>
      ['budderfly-crest-polo', 'botanical-dad-hat', 'plant-manager-tee'].includes(p.id)
    );
    return {
      text: 'Explore our Signature Collection Forest Pine Embroidered Polo ($65), Ivory & Olive Embroidered Cap ($35), and 280gsm Plant Manager Tee ($30) for tailored breathable poise.',
      recommendations: warmPicks,
    };
  }

  if (q.includes('hoodie') || q.includes('fleece') || q.includes('beanie')) {
    const coldPicks = PRODUCTS.filter((p) =>
      ['budderfly-cursive-hoodie', 'organic-mineral-hoodie', 'espresso-crest-hoodie', 'nocturne-panther-hoodie', 'plant-manager-beanie'].includes(p.id)
    );
    return {
      text: 'Explore our 460–500gsm heavyweight organic fleece hoodies ($75) and cuffed knit beanies ($35), tailored to layer cleanly beneath wool overcoats without excess bulk.',
      recommendations: coldPicks.slice(0, 3),
    };
  }

  if (
    q.includes('wildlife') ||
    q.includes('conservation') ||
    q.includes('preservation') ||
    q.includes('sanctuary') ||
    q.includes('elephant') ||
    q.includes('panther') ||
    q.includes('chimp')
  ) {
    const wildlifePicks = PRODUCTS.filter((p) =>
      ['sanctuary-elephant-tee', 'nocturne-panther-hoodie', 'sanctuary-chimp-tee', 'sanctuary-elephant-hoodie'].includes(p.id)
    );
    return {
      text: 'Our Wildlife Sanctuary garments come in Black and Chalk White organic cotton tees ($30) and 500gsm fleece hoodies ($75), crafted with water-based inks to protect endangered habitats.',
      recommendations: wildlifePicks.slice(0, 3),
    };
  }

  if (q.includes('size') || q.includes('fit')) {
    return {
      text: 'Our tees ($30) and embroidered polos ($65) feature a clean tailored shoulder from XS to XL, our heavyweight hoodies ($75) offer a structured relaxed drape, and our embroidered caps ($35) are adjustable One Size Fits Most.',
    };
  }

  return {
    text: 'I can recommend pieces by silhouette, earth tone, wildlife sanctuary edition, or gift budget—or answer questions about sizing, organic textiles, and Etsy Free Shipping on Orders Over $200.',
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
      text: 'Welcome to the Budderfly Collection Style & Gift Advisor. Answer four brief prompts below—or ask a question directly—for curated earth-tone wardrobe and gifting pairings.',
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

  const curatedPicks = useMemo(() => {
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

      const contextTag =
        updated.recipient === 'gift'
          ? 'thoughtful gifting'
          : updated.recipient === 'corporate'
            ? 'executive & client gifting'
            : 'your personal rotation';

      newMsgs.push({
        id: `advisor-${Date.now() + 1}`,
        sender: 'advisor',
        text: `Here are three tailored Budderfly Collection recommendations selected for ${contextTag}. Preview any piece or open its Etsy listing to order (Free Shipping on Orders Over $200).`,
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
        text: 'Let us begin a fresh selection. Choose your occasion below to uncover the right pieces.',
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
      aria-label="Budderfly Collection Style & Gift Quiz Concierge"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="flex h-full w-full max-w-[460px] flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-black/10 bg-[#102017] px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <BotanicalMark className="h-4 w-4 text-[#C5A567]" />
            <div>
              <h2 className="font-serif text-xl font-light tracking-[0.02em] text-white">
                Style &amp; Gift Advisor
              </h2>
              <p className="text-[10px] tracking-[0.16em] text-[#C5A567] uppercase">
                Budderfly Collection Concierge
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleResetQuiz}
              aria-label="Restart Style & Gift Quiz"
              title="Restart quiz"
              className="flex h-9 w-9 items-center justify-center text-white/70 transition-colors hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Style & Gift Advisor"
              className="flex h-9 w-9 items-center justify-center text-white/70 transition-colors hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Conversation & Recommendations */}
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
                    const defaultSize = rec.sizes.includes('M') ? 'M' : rec.sizes[0];
                    const etsyUrl = getProductEtsyUrl(rec);
                    return (
                      <div
                        key={rec.id}
                        className="flex items-center gap-3 border border-black/10 bg-white p-2.5"
                      >
                        <button
                          type="button"
                          onClick={() => onSelectProduct(rec)}
                          className="h-20 w-15 shrink-0 overflow-hidden bg-[#EFECE5]"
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
                            {rec.seasonLabel}
                          </p>
                          <button
                            type="button"
                            onClick={() => onSelectProduct(rec)}
                            className="mt-0.5 block truncate text-left font-serif text-base font-medium text-[#141414] hover:text-[#102017]"
                          >
                            {rec.name}
                          </button>
                          <p className="text-[11px] text-[#141414]/65 tabular-nums">
                            ${rec.price.toFixed(2)} · {rec.colors[0].name} · Size {defaultSize}
                          </p>
                        </div>
                        <a
                          href={etsyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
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

          {/* Interactive 4-Step Quiz Prompts */}
          {step === 0 && (
            <div className="border border-black/10 bg-white p-4">
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#9A7B3E] uppercase">
                Question 01 / 04 · Occasion
              </p>
              <p className="mt-1 font-serif text-lg text-[#141414]">
                Who are we dressing today?
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleSelectOption({ recipient: 'self' }, 'Curating my personal wardrobe', 1)
                  }
                  className="flex items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span>My Personal Wardrobe</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSelectOption({ recipient: 'gift' }, 'A thoughtful personal gift', 1)
                  }
                  className="flex items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span>A Thoughtful Personal Gift</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSelectOption(
                      { recipient: 'corporate' },
                      'Client or executive gifting',
                      1
                    )
                  }
                  className="flex items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span>Client or Corporate Gifting</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="border border-black/10 bg-white p-4">
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#9A7B3E] uppercase">
                Question 02 / 04 · Fabric Weight &amp; Styling
              </p>
              <p className="mt-1 font-serif text-lg text-[#141414]">
                Which textile weight do you prefer?
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleSelectOption(
                      { season: 'spring-summer' },
                      'Breathable organic cotton polos, tees & embroidered caps',
                      2
                    )
                  }
                  className="flex items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span>Breathable Jersey &amp; Pique (Polos, Tees &amp; Caps)</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSelectOption(
                      { season: 'fall-winter' },
                      'Heavyweight brushed organic fleece hoodies & knits',
                      2
                    )
                  }
                  className="flex items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span>Heavyweight Fleece (460–500gsm Brushed Hoodies)</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSelectOption(
                      { season: 'year-round' },
                      'Office hours & everyday blazer layering',
                      2
                    )
                  }
                  className="flex items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span>Everyday Office &amp; Gallery Layering</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="border border-black/10 bg-white p-4">
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#9A7B3E] uppercase">
                Question 03 / 04 · Color Palette
              </p>
              <p className="mt-1 font-serif text-lg text-[#141414]">
                Select an earth-tone family:
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleSelectOption({ tone: 'forest-sage' }, 'Forest Pine & Washed Sage', 3)
                  }
                  className="flex items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="h-3.5 w-3.5 border border-black/20 bg-[#183626]" />
                    <span>Forest Pine &amp; Washed Sage</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSelectOption({ tone: 'sand-camel' }, 'Warm Sand & Chalk Ivory', 3)
                  }
                  className="flex items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="h-3.5 w-3.5 border border-black/20 bg-[#CBB89D]" />
                    <span>Warm Sand &amp; Chalk Ivory</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSelectOption(
                      { tone: 'espresso-onyx' },
                      'Espresso Bark & Onyx Charcoal',
                      3
                    )
                  }
                  className="flex items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="h-3.5 w-3.5 border border-black/20 bg-[#3B2B22]" />
                    <span>Espresso Bark &amp; Onyx Charcoal</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="border border-black/10 bg-white p-4">
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#9A7B3E] uppercase">
                Question 04 / 04 · Silhouette &amp; Price Tier
              </p>
              <p className="mt-1 font-serif text-lg text-[#141414]">
                Which price tier fits your selection?
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleSelectOption(
                      { tier: 'tee-hat' },
                      'Tailored Tees ($30) & Embroidered Dad Hats ($35)',
                      4
                    )
                  }
                  className="flex items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span>Tailored Tees ($30) &amp; Embroidered Dad Hats ($35)</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSelectOption(
                      { tier: 'polo' },
                      'Embroidered Pique Polo ($65)',
                      4
                    )
                  }
                  className="flex items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span>Embroidered Pique Polos ($65)</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSelectOption(
                      { tier: 'hoodie' },
                      'Heavyweight Fleece Hoodies ($75)',
                      4
                    )
                  }
                  className="flex items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span>Heavyweight Fleece Hoodies ($75)</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSelectOption({ tier: 'set' }, 'Matched Atelier Lounge Set ($85)', 4)
                  }
                  className="flex items-center justify-between border border-black/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#141414] transition-colors hover:border-[#102017] hover:bg-[#F7F6F2]"
                >
                  <span>Matched Atelier Lounge Set ($85)</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9A7B3E]" />
                </button>
              </div>
            </div>
          )}

          {step >= 4 && curatedPicks.length > 0 && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={handleResetQuiz}
                className="inline-flex items-center gap-1.5 border-b border-[#141414]/45 pb-0.5 text-[10px] font-medium tracking-[0.16em] text-[#141414] uppercase transition-colors hover:border-[#102017] hover:text-[#102017]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Retake Style &amp; Gift Quiz</span>
              </button>
            </div>
          )}

          <div ref={endRef} />
        </div>

        {/* Free-Text Question Input */}
        <form
          onSubmit={handleSendMessage}
          className="border-t border-black/10 bg-white px-5 py-4"
        >
          <div className="flex items-center gap-2">
            <label htmlFor="advisor-question" className="sr-only">
              Ask about sizing, gifting, or Etsy shipping
            </label>
            <input
              id="advisor-question"
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask about sizing, gifting, fabrics, or Etsy shipping..."
              className="min-h-[42px] flex-1 border border-black/20 bg-[#FAF9F6] px-3.5 text-xs text-[#141414] placeholder:text-[#141414]/45 focus:border-[#102017] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-[42px] w-[42px] shrink-0 items-center justify-center bg-[#102017] text-white transition-colors hover:bg-[#1B3527]"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

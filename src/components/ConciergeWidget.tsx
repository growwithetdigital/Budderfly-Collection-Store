import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageSquare,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { STORE_CONFIG } from '../config/storeConfig';
import {
  CONTACT_TOPICS,
  MAIN_MENU_CHOICES,
  QUIZ_FLOWS,
  matchPrestoredPrompt,
  resolveFlowResult,
  resolveFlowStep,
  type ConciergeAction,
  type ConciergeReplyPayload,
  type FlowId,
  type PromptChoice,
} from '../data/conciergeFlows';
import { getProductEtsyUrl } from '../data/etsyLinks';
import { formatProductPrice, type CategoryFilter, type Product } from '../types/store';
import { trackEtsyClick } from '../utils/analytics';
import { BotanicalMark } from './BotanicalMark';
import { ResilientImage } from './ResilientImage';
import type { SizeGuideTab } from './SizeGuideModal';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  stepLabel?: string;
  products?: Product[];
  suggestedActions?: ConciergeAction[];
  choices?: PromptChoice[];
  offerContact?: boolean;
  contactTopic?: string;
}

interface ConciergeWidgetProps {
  hidden?: boolean;
  onSelectProduct: (product: Product) => void;
  onOpenSection: (category: CategoryFilter) => void;
  onOpenSizeGuide: (tab?: SizeGuideTab) => void;
  onOpenElephantWorld: () => void;
  onOpenPrivacy: () => void;
  onOpenQuiz: () => void;
}

const CONTACT_EMAIL = STORE_CONFIG.concierge.contactEmail;

function createWelcomeMessage(): ChatMessage {
  return {
    id: 'welcome',
    role: 'assistant',
    text: STORE_CONFIG.concierge.welcomeMessage,
    choices: MAIN_MENU_CHOICES,
  };
}

function defaultActionLabel(action: ConciergeAction): string {
  switch (action.type) {
    case 'section': {
      const names: Record<CategoryFilter, string> = {
        all: 'Browse Collection',
        tees: 'Shop Tees',
        'hoodies-fleece': 'Hoodies & Fleece',
        'polo-staples': 'Polo & Staples',
        'jackets-layers': 'Jackets & Layers',
        headwear: 'Shop Headwear',
        home: 'Budderfly at Home',
        accessories: 'Shop Accessories',
        sanctuary: 'Sanctuary Series',
        'elephant-shop': 'The Elephant Shop',
      };
      return action.label || names[action.category];
    }
    case 'size-guide':
      return action.label || 'Open Size Guide';
    case 'elephant':
      return action.label || 'Enter Elephant World';
    case 'privacy':
      return action.label || 'Our Privacy Code';
    case 'quiz':
      return action.label || 'Open Gift Quiz';
    case 'contact':
      return action.label || 'Contact us';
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
    <div className="space-y-2 text-[13px] leading-[1.55] text-[#1A1A1A]">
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

function safeCopyText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    return navigator.clipboard
      .writeText(text)
      .then(() => true)
      .catch(() => false);
  }
  return Promise.resolve(false);
}

export function ConciergeWidget({
  hidden = false,
  onSelectProduct,
  onOpenSection,
  onOpenSizeGuide,
  onOpenElephantWorld,
  onOpenPrivacy,
  onOpenQuiz,
}: ConciergeWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createWelcomeMessage()]);
  const [input, setInput] = useState('');
  const [activeFlow, setActiveFlow] = useState<FlowId | null>(null);
  const [flowAnswers, setFlowAnswers] = useState<Record<string, string>>({});

  // Inline contact form state
  const [viewMode, setViewMode] = useState<'chat' | 'contact'>('chat');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState<string>(CONTACT_TOPICS[0]);
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [copiedState, setCopiedState] = useState<'none' | 'message' | 'email'>('none');

  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const msgCounterRef = useRef(0);

  const scrollToBottom = useCallback(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, []);

  useEffect(() => {
    if (isOpen && viewMode === 'chat') {
      scrollToBottom();
    }
  }, [isOpen, viewMode, messages, scrollToBottom]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    window.setTimeout(() => launcherRef.current?.focus(), 0);
  }, []);

  const appendAssistantReply = useCallback((reply: ConciergeReplyPayload) => {
    msgCounterRef.current += 1;
    setMessages((prev) => [
      ...prev,
      {
        id: `a-${msgCounterRef.current}`,
        role: 'assistant',
        text: reply.text,
        stepLabel: reply.stepLabel,
        products: reply.products && reply.products.length > 0 ? reply.products : undefined,
        suggestedActions:
          reply.suggestedActions && reply.suggestedActions.length > 0
            ? reply.suggestedActions
            : undefined,
        choices: reply.choices,
        offerContact: reply.offerContact,
        contactTopic: reply.contactTopic,
      },
    ]);
  }, []);

  const appendUserBubble = useCallback((text: string) => {
    msgCounterRef.current += 1;
    setMessages((prev) => [
      ...prev,
      { id: `u-${msgCounterRef.current}`, role: 'user', text },
    ]);
  }, []);

  const handleReset = useCallback(() => {
    setMessages([createWelcomeMessage()]);
    setActiveFlow(null);
    setFlowAnswers({});
    setInput('');
    setViewMode('chat');
    setContactSubmitted(false);
    setContactError(null);
    inputRef.current?.focus();
  }, []);

  const openContactForm = useCallback((topic?: string, prefillMessage?: string) => {
    if (topic && CONTACT_TOPICS.includes(topic as (typeof CONTACT_TOPICS)[number])) {
      setContactTopic(topic);
    }
    if (prefillMessage && !contactMessage.trim()) {
      setContactMessage(prefillMessage);
    }
    setContactError(null);
    setContactSubmitted(false);
    setCopiedState('none');
    setViewMode('contact');
  }, [contactMessage]);

  const handleSuggestedAction = useCallback(
    (action: ConciergeAction) => {
      if (action.type === 'contact') {
        openContactForm(action.topic);
        return;
      }
      setIsOpen(false);
      switch (action.type) {
        case 'section':
          onOpenSection(action.category);
          break;
        case 'size-guide':
          onOpenSizeGuide(action.tab ?? 'tops');
          break;
        case 'elephant':
          onOpenElephantWorld();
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
    [openContactForm, onOpenSection, onOpenSizeGuide, onOpenElephantWorld, onOpenPrivacy, onOpenQuiz]
  );

  const handleChoiceClick = useCallback(
    (choice: PromptChoice) => {
      if (choice.action === 'contact') {
        openContactForm();
        return;
      }

      if (choice.action === 'main-menu') {
        appendUserBubble(choice.label);
        setActiveFlow(null);
        setFlowAnswers({});
        appendAssistantReply({
          text: 'Sure — what would you like help with next?',
          choices: MAIN_MENU_CHOICES,
        });
        return;
      }

      if (choice.action === 'start-flow' && choice.flowId) {
        appendUserBubble(choice.label);
        if (choice.presetAnswers) {
          setActiveFlow(null);
          setFlowAnswers({});
          appendAssistantReply(resolveFlowResult(choice.flowId, choice.presetAnswers));
          return;
        }
        const flow = QUIZ_FLOWS[choice.flowId];
        setActiveFlow(choice.flowId);
        setFlowAnswers({});
        appendAssistantReply(resolveFlowStep(choice.flowId, flow.firstStepId));
        return;
      }

      // Inside an active quiz flow
      appendUserBubble(choice.label);
      const nextAnswers = { ...flowAnswers };
      if (choice.setKey && choice.setValue !== undefined) {
        nextAnswers[choice.setKey] = choice.setValue;
      }
      setFlowAnswers(nextAnswers);

      if (activeFlow && choice.nextStepId) {
        appendAssistantReply(resolveFlowStep(activeFlow, choice.nextStepId));
      } else if (activeFlow) {
        const result = resolveFlowResult(activeFlow, nextAnswers);
        setActiveFlow(null);
        setFlowAnswers({});
        appendAssistantReply(result);
      } else {
        appendAssistantReply({
          text: 'Pick any quick topic below to get started.',
          choices: MAIN_MENU_CHOICES,
        });
      }
    },
    [activeFlow, appendAssistantReply, appendUserBubble, flowAnswers, openContactForm]
  );

  const handleTypedSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput('');
    setActiveFlow(null);
    setFlowAnswers({});
    appendUserBubble(trimmed);
    const reply = matchPrestoredPrompt(trimmed);
    appendAssistantReply(reply);
  };

  const buildMailtoHref = () => {
    const subject = `[Budderfly Collection] ${contactTopic}${contactName.trim() ? ` — ${contactName.trim()}` : ''}`;
    const bodyLines = [
      `Name: ${contactName.trim() || 'Shopper'}`,
      `Reply-to email: ${contactEmail.trim() || 'Not provided'}`,
      `Topic: ${contactTopic}`,
      '',
      contactMessage.trim(),
    ];
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailTrimmed = contactEmail.trim();
    const messageTrimmed = contactMessage.trim();

    if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      setContactError('Please enter a valid email address so we can reply.');
      return;
    }
    if (messageTrimmed.length < 6) {
      setContactError('Please write a short message before sending.');
      return;
    }
    setContactError(null);
    setContactSubmitted(true);
  };

  const handleCopyFullMessage = async () => {
    const text = [
      `To: ${CONTACT_EMAIL}`,
      `Subject: [Budderfly Collection] ${contactTopic}`,
      `From: ${contactName.trim() || 'Shopper'} (${contactEmail.trim() || 'no email'})`,
      '',
      contactMessage.trim(),
    ].join('\n');
    const ok = await safeCopyText(text);
    if (ok) {
      setCopiedState('message');
      window.setTimeout(() => setCopiedState('none'), 2500);
    }
  };

  const handleCopyEmail = async () => {
    const ok = await safeCopyText(CONTACT_EMAIL);
    if (ok) {
      setCopiedState('email');
      window.setTimeout(() => setCopiedState('none'), 2500);
    }
  };

  if (hidden) return null;

  const lastMessageId = messages[messages.length - 1]?.id;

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
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto flex h-[min(580px,calc(100dvh-5rem))] w-[calc(100vw-1.5rem)] max-w-[400px] flex-col overflow-hidden rounded-sm border border-[#102017]/20 bg-[#FAF8F4] text-[#141414] shadow-[0_20px_50px_-12px_rgba(16,32,23,0.35)] sm:w-[400px]"
          >
            {/* Header */}
            <header className="flex shrink-0 items-center justify-between border-b border-[#C5A567]/30 bg-[#102017] px-4 py-3.5 text-white sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <BotanicalMark className="h-5 w-4 shrink-0" />
                <div className="min-w-0">
                  <h2 className="truncate font-serif text-[19px] leading-tight font-light tracking-[0.01em] text-white">
                    {viewMode === 'contact' ? 'Contact Us' : STORE_CONFIG.concierge.title}
                  </h2>
                  <p className="truncate text-[10px] font-medium tracking-[0.15em] text-[#C5A567] uppercase">
                    {viewMode === 'contact'
                      ? CONTACT_EMAIL
                      : STORE_CONFIG.concierge.subtitle}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                {viewMode === 'contact' ? (
                  <button
                    type="button"
                    onClick={() => setViewMode('chat')}
                    aria-label="Back to guided chat"
                    title="Back to chat"
                    className="cursor-pointer rounded-full p-1.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A567]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                ) : (
                  messages.length > 1 && (
                    <button
                      type="button"
                      onClick={handleReset}
                      aria-label="Start over"
                      title="Start over"
                      className="cursor-pointer rounded-full p-1.5 text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A567]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  )
                )}
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close Budderfly Guide"
                  className="cursor-pointer rounded-full p-1.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A567]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            {viewMode === 'contact' ? (
              <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5">
                <button
                  type="button"
                  onClick={() => setViewMode('chat')}
                  className="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-medium tracking-[0.1em] text-[#102017]/80 uppercase underline-offset-4 hover:underline"
                >
                  <ArrowLeft className="h-3 w-3" />
                  Back to quick answers
                </button>

                {contactSubmitted ? (
                  <div className="space-y-4 rounded-sm border border-[#102017]/15 bg-white p-4">
                    <div className="flex items-start gap-2.5">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4A33]" />
                      <div className="space-y-1">
                        <p className="font-serif text-[17px] leading-snug text-[#141414]">
                          Your message is ready to send
                        </p>
                        <p className="text-[12.5px] leading-relaxed text-[#4E4E48]">
                          Click below to open your email app addressed to{' '}
                          <span className="font-medium text-[#102017]">{CONTACT_EMAIL}</span>, or copy
                          the message to paste into Gmail or any webmail.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-sm border border-[#102017]/10 bg-[#FAF8F4] p-3 text-[12px] leading-relaxed text-[#2C2C28]">
                      <p className="font-medium text-[#102017]">{contactTopic}</p>
                      <p className="mt-1 whitespace-pre-wrap">{contactMessage.trim()}</p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex w-full items-center justify-center gap-2 border border-[#C5A567]/80 bg-[#102017] px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] text-[#FAF8F4] uppercase transition-colors hover:bg-[#193324]"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#C5A567]" />
                        Open Email to Send
                      </a>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => void handleCopyFullMessage()}
                          className="inline-flex cursor-pointer items-center justify-center gap-1.5 border border-[#102017]/20 bg-white px-3 py-2 text-[10.5px] font-medium tracking-[0.08em] text-[#102017] uppercase transition-colors hover:border-[#C5A567]"
                        >
                          {copiedState === 'message' ? (
                            <>
                              <Check className="h-3 w-3 text-[#1F4A33]" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              Copy message
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleCopyEmail()}
                          className="inline-flex cursor-pointer items-center justify-center gap-1.5 border border-[#102017]/20 bg-white px-3 py-2 text-[10.5px] font-medium tracking-[0.08em] text-[#102017] uppercase transition-colors hover:border-[#C5A567]"
                        >
                          {copiedState === 'email' ? (
                            <>
                              <Check className="h-3 w-3 text-[#1F4A33]" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              Copy email
                            </>
                          )}
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setContactSubmitted(false);
                          setContactMessage('');
                          setViewMode('chat');
                        }}
                        className="mt-1 cursor-pointer text-center text-[11px] font-medium text-[#5B5B56] underline underline-offset-4 hover:text-[#102017]"
                      >
                        Done — return to chat
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-3" noValidate>
                    <p className="text-[12.5px] leading-relaxed text-[#4E4E48]">
                      Didn’t find your answer? Fill this out and we’ll prepare a message straight to{' '}
                      <span className="font-medium text-[#102017]">{CONTACT_EMAIL}</span>.
                    </p>

                    <div>
                      <label
                        htmlFor="guide-contact-name"
                        className="mb-1 block text-[10.5px] font-medium tracking-[0.12em] text-[#102017] uppercase"
                      >
                        Name
                      </label>
                      <input
                        id="guide-contact-name"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your name"
                        className="w-full border border-[#102017]/20 bg-white px-3 py-2 text-[13px] text-[#141414] placeholder:text-[#8A8A82] focus:border-[#102017] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="guide-contact-email"
                        className="mb-1 block text-[10.5px] font-medium tracking-[0.12em] text-[#102017] uppercase"
                      >
                        Your Email *
                      </label>
                      <input
                        id="guide-contact-email"
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full border border-[#102017]/20 bg-white px-3 py-2 text-[13px] text-[#141414] placeholder:text-[#8A8A82] focus:border-[#102017] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="guide-contact-topic"
                        className="mb-1 block text-[10.5px] font-medium tracking-[0.12em] text-[#102017] uppercase"
                      >
                        Topic
                      </label>
                      <select
                        id="guide-contact-topic"
                        value={contactTopic}
                        onChange={(e) => setContactTopic(e.target.value)}
                        className="w-full border border-[#102017]/20 bg-white px-3 py-2 text-[13px] text-[#141414] focus:border-[#102017] focus:outline-none"
                      >
                        {CONTACT_TOPICS.map((topic) => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="guide-contact-message"
                        className="mb-1 block text-[10.5px] font-medium tracking-[0.12em] text-[#102017] uppercase"
                      >
                        Message *
                      </label>
                      <textarea
                        id="guide-contact-message"
                        rows={4}
                        required
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="Tell us the item, size, color, or question you have..."
                        className="w-full resize-none border border-[#102017]/20 bg-white px-3 py-2 text-[13px] leading-relaxed text-[#141414] placeholder:text-[#8A8A82] focus:border-[#102017] focus:outline-none"
                      />
                    </div>

                    {contactError && (
                      <p
                        role="alert"
                        className="text-[12px] text-[#8B3A2B]"
                      >
                        {contactError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-[#C5A567]/80 bg-[#102017] px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] text-[#FAF8F4] uppercase transition-colors hover:bg-[#193324] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A567]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#C5A567]" />
                      Prepare Email to Budderfly
                    </button>
                  </form>
                )}
              </div>
            ) : (
              <>
                {/* Conversation Log */}
                <div
                  className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4 sm:px-5"
                  role="log"
                  aria-live="polite"
                  aria-label="Guided help conversation"
                >
                  {messages.map((msg) => {
                    const isLatest = msg.id === lastMessageId;
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                      >
                        {msg.role === 'assistant' && msg.stepLabel && (
                          <span className="mb-1 text-[10px] font-medium tracking-[0.14em] text-[#6E6A5F] uppercase">
                            {msg.stepLabel}
                          </span>
                        )}

                        <div
                          className={
                            msg.role === 'user'
                              ? 'max-w-[85%] rounded-sm bg-[#102017] px-3.5 py-2 text-[13px] leading-[1.48] text-[#FAF8F4]'
                              : 'max-w-[95%] rounded-sm border border-[#102017]/10 bg-white px-3.5 py-3 shadow-[0_1px_2px_rgba(16,32,23,0.04)]'
                          }
                        >
                          {msg.role === 'user' ? msg.text : renderFormattedReply(msg.text)}
                        </div>

                        {/* Live Product Cards */}
                        {msg.products && msg.products.length > 0 && (
                          <div className="mt-2 w-[95%] space-y-2">
                            {msg.products.map((product) => {
                              const cover = product.images[0];
                              const colorLabel =
                                product.colors.length > 0
                                  ? `${product.colors.length} color${product.colors.length === 1 ? '' : 's'}`
                                  : 'See Etsy for colors';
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
                                      <p className="truncate text-[11px] text-[#5B5B56]">
                                        {formatProductPrice(product)} · {colorLabel}
                                      </p>
                                    </button>
                                    <div className="mt-1.5 flex items-center gap-2.5">
                                      <a
                                        href={getProductEtsyUrl(product)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => trackEtsyClick(product.slug, product.price)}
                                        className="inline-flex items-center gap-1 border border-[#C5A567]/70 bg-[#102017] px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] text-[#F5EFE2] uppercase transition-colors hover:bg-[#193324]"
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
                                        className="cursor-pointer text-[10px] font-medium tracking-[0.1em] text-[#102017]/80 uppercase underline-offset-4 hover:underline"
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

                        {/* Contextual Site Shortcuts */}
                        {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
                            {msg.suggestedActions.map((action, idx) => (
                              <button
                                key={`${msg.id}-act-${idx}`}
                                type="button"
                                onClick={() => handleSuggestedAction(action)}
                                className="inline-flex cursor-pointer items-center gap-1 border-b border-[#C5A567] pb-0.5 text-[10.5px] font-medium tracking-[0.1em] text-[#102017] uppercase transition-colors hover:text-[#1F4A33]"
                              >
                                {defaultActionLabel(action)}
                                <ArrowUpRight className="h-3 w-3 text-[#B69350]" />
                              </button>
                            ))}
                          </div>
                        )}

                        {/* Active Guided Prompt Choices */}
                        {isLatest && msg.role === 'assistant' && msg.choices && msg.choices.length > 0 && (
                          <div className="mt-2.5 flex w-[95%] flex-wrap gap-1.5">
                            {msg.choices.map((choice) => (
                              <button
                                key={choice.id}
                                type="button"
                                onClick={() => handleChoiceClick(choice)}
                                className="cursor-pointer border border-[#102017]/20 bg-white px-2.5 py-1.5 text-left text-[11.5px] leading-snug text-[#1C2A22] transition-colors hover:border-[#C5A567] hover:bg-[#102017] hover:text-[#FAF8F4] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#102017]"
                              >
                                {choice.label}
                              </button>
                            ))}
                          </div>
                        )}

                        {/* Direct Contact Trigger when offered */}
                        {isLatest && msg.role === 'assistant' && msg.offerContact && (
                          <button
                            type="button"
                            onClick={() => openContactForm(msg.contactTopic)}
                            className="mt-2 inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-medium text-[#102017]/85 underline decoration-[#C5A567] underline-offset-4 transition-colors hover:text-[#1F4A33]"
                          >
                            <Mail className="h-3 w-3 text-[#B69350]" />
                            Didn’t find your answer? Email us
                          </button>
                        )}
                      </div>
                    );
                  })}
                  <div ref={endRef} />
                </div>

                {/* Instant Keyword Composer */}
                <form
                  onSubmit={handleTypedSubmit}
                  className="shrink-0 border-t border-[#102017]/12 bg-white px-3 py-3 sm:px-4"
                >
                  <div className="flex items-center gap-2 border border-[#102017]/20 bg-[#FAF8F4] px-3 py-1.5 focus-within:border-[#102017]">
                    <label htmlFor="guide-input" className="sr-only">
                      Type a keyword like sizing, returns, shipping, or organic
                    </label>
                    <input
                      ref={inputRef}
                      id="guide-input"
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Type a topic (returns, sizing, hoodies…)"
                      maxLength={300}
                      autoComplete="off"
                      className="min-w-0 flex-1 bg-transparent py-1 text-[13px] text-[#141414] placeholder:text-[#7A7A72] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={input.trim().length === 0}
                      aria-label="Send question"
                      className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-sm bg-[#102017] text-[#FAF8F4] transition-colors hover:bg-[#1A3526] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A567]"
                    >
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] tracking-[0.04em] text-[#7A7A72]">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="cursor-pointer font-medium text-[#102017]/75 hover:text-[#102017] hover:underline"
                    >
                      All topics
                    </button>
                    <button
                      type="button"
                      onClick={() => openContactForm()}
                      className="cursor-pointer font-medium text-[#102017]/80 underline underline-offset-2 transition-colors hover:text-[#1F4A33]"
                    >
                      Contact us
                    </button>
                  </div>
                </form>
              </>
            )}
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
            <MessageSquare
              className="h-5 w-5 text-[#FAF8F4] transition-transform duration-200 group-hover:scale-105"
              strokeWidth={1.6}
            />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

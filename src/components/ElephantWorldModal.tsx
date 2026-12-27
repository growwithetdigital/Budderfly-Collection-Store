import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { ELEPHANT_MASCOT_WORLD, FOUNDER_PROFILE } from '../data/catalog';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { BotanicalMark } from './BotanicalMark';
import { ResilientImage } from './ResilientImage';

interface ElephantWorldModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenProductById: (productId: string) => void;
  onOpenElephantShop: () => void;
}

export function ElephantWorldModal({
  isOpen,
  onClose,
  onOpenProductById,
  onOpenElephantShop,
}: ElephantWorldModalProps) {
  const scenes = ELEPHANT_MASCOT_WORLD.filmScenes;
  const prefersReducedMotion = useReducedMotion();
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !isPlaying || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % scenes.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isOpen, isPlaying, prefersReducedMotion, scenes.length]);

  if (!isOpen) return null;

  const activeScene = scenes[sceneIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-0 backdrop-blur-xs sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="The Budderfly Elephant Chronicles Slideshow & Studio Journal"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-h-[100dvh] w-full max-w-[1220px] overflow-y-auto bg-[#0D1A12] text-white shadow-2xl sm:max-h-[94vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Cinema Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/12 bg-[#0D1A12]/95 px-5 py-4 backdrop-blur-md sm:px-9">
          <div className="flex items-center gap-3">
            <BotanicalMark className="h-4 w-4 text-[#7AD680]" />
            <div>
              <p className="text-[10px] font-medium tracking-[0.2em] text-[#C5A567] uppercase">
                Mascot Lore &amp; Origin · Unnamed House Icon
              </p>
              <h2 className="font-serif text-xl font-light italic text-white sm:text-2xl">
                Budderfly Elephant Chronicles
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close The Budderfly Elephant World"
            className="flex h-9 w-9 items-center justify-center border border-white/20 text-white/80 transition-colors hover:border-white hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Interactive Animated Short Film Theater */}
        <div className="border-b border-white/12 bg-black">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScene.id}
                initial={{ opacity: 0.2, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.2 }}
                transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full will-change-transform"
              >
                <img
                  src={activeScene.imageSm}
                  srcSet={`${activeScene.imageSm} 640w, ${activeScene.image} 1200w`}
                  sizes="(max-width: 1220px) 100vw, 1220px"
                  alt={activeScene.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[center_28%]"
                />
              </motion.div>
            </AnimatePresence>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/25"
            />

            {/* Official Budderfly Collection Crest Companion Lockup */}
            <div className="pointer-events-none absolute top-4 right-4 flex items-center gap-2 border border-white/25 bg-black/55 px-3 py-1.5 backdrop-blur-xs sm:top-6 sm:right-8">
              <BotanicalMark className="h-5 w-5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]" />
              <span className="hidden text-[10px] font-medium tracking-[0.16em] text-white uppercase sm:inline">
                Budderfly Collection
              </span>
            </div>

            {/* Slideshow Controls Top-Left */}
            <div className="absolute top-4 left-4 flex items-center gap-2 sm:top-6 sm:left-8">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                className="inline-flex cursor-pointer items-center gap-2 border border-white/30 bg-black/55 px-3.5 py-2 text-[10px] font-medium tracking-[0.16em] text-white uppercase backdrop-blur-xs transition-colors hover:border-white"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3" aria-hidden="true" />
                    <span>Auto-Play</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSceneIndex((prev) => (prev - 1 + scenes.length) % scenes.length);
                  setIsPlaying(false);
                }}
                aria-label="Previous slide"
                className="flex h-8 w-8 cursor-pointer items-center justify-center border border-white/30 bg-black/55 text-white backdrop-blur-xs transition-colors hover:border-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setSceneIndex((prev) => (prev + 1) % scenes.length);
                  setIsPlaying(false);
                }}
                aria-label="Next slide"
                className="flex h-8 w-8 cursor-pointer items-center justify-center border border-white/30 bg-black/55 text-white backdrop-blur-xs transition-colors hover:border-white"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="ml-1 text-[10px] tracking-[0.16em] text-white/80 uppercase tabular-nums">
                {String(sceneIndex + 1).padStart(2, '0')} / {String(scenes.length).padStart(2, '0')}
              </span>
            </div>

            {/* Bottom Caption Overlay & Featured Outfit Trigger */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-9">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-[#C5A567] uppercase">
                    {activeScene.act}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-light text-white sm:text-4xl">
                    {activeScene.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/85 sm:text-sm">
                    {activeScene.narration}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenProductById(activeScene.productId);
                    }}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 border border-white bg-white px-5 py-2 text-[10px] font-semibold tracking-[0.16em] text-[#102017] uppercase transition-colors hover:bg-[#EFECE5]"
                  >
                    <span>{'ctaLabel' in activeScene && activeScene.ctaLabel ? activeScene.ctaLabel : 'Shop This Look'}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenElephantShop();
                    }}
                    className="cursor-pointer border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.16em] text-white uppercase hover:opacity-75"
                  >
                    Open Elephant Shop
                  </button>
                </div>
              </div>

              {/* Slideshow Selector Strip */}
              <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {scenes.map((scene, idx) => {
                  const active = idx === sceneIndex;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => {
                        setSceneIndex(idx);
                        setIsPlaying(false);
                      }}
                      className={`cursor-pointer border-t-2 pt-2 text-left transition-colors ${
                        active
                          ? 'border-[#C5A567] text-white'
                          : 'border-white/25 text-white/60 hover:border-white/60 hover:text-white/90'
                      }`}
                    >
                      <span className="block truncate text-[10px] font-medium tracking-[0.12em] uppercase">
                        0{idx + 1}. {scene.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Mascot Origin & Unnamed Legend + House Blogs */}
        <div className="bg-[#FAF8F4] px-5 py-12 text-[#141414] sm:px-10 sm:py-16">
          {/* Origin Prologue */}
          <div className="mb-12 border border-[#102017]/15 bg-[#102017] p-6 text-white sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C5A567] uppercase">
                  {ELEPHANT_MASCOT_WORLD.originLegend.eyebrow}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-light italic text-white sm:text-4xl">
                  {ELEPHANT_MASCOT_WORLD.originLegend.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/80">
                  {ELEPHANT_MASCOT_WORLD.originLegend.epitaph}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 border-t border-white/15 pt-6 sm:grid-cols-2 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                {ELEPHANT_MASCOT_WORLD.originLegend.aphorisms.map((line, i) => (
                  <div
                    key={line}
                    className="border border-white/12 bg-white/5 p-4"
                  >
                    <span className="text-[10px] font-semibold tracking-[0.18em] text-[#C5A567] uppercase">
                      Lore 0{i + 1}
                    </span>
                    <p className="mt-2 font-serif text-lg leading-snug font-light text-white/92">
                      &ldquo;{line}&rdquo;
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-b border-black/10 pb-8">
            <p className="text-[10px] font-medium tracking-[0.22em] text-[#9A7B3E] uppercase">
              From the Unnamed Gentleman&apos;s Library
            </p>
            <h3 className="mt-2 font-serif text-3xl font-light text-[#141414] sm:text-4xl">
              Field Notes &amp; Lore
            </h3>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {ELEPHANT_MASCOT_WORLD.journalPosts.map((post) => (
              <article
                key={post.id}
                className="flex flex-col justify-between border-t border-black/20 bg-white p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[10px] font-medium tracking-[0.16em] text-[#9A7B3E] uppercase">
                    <span>{post.category}</span>
                    <span className="text-[#141414]/50">{post.readTime}</span>
                  </div>
                  <h4 className="mt-3 font-serif text-2xl leading-snug font-normal text-[#141414]">
                    {post.title}
                  </h4>
                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#141414]/78">
                    {post.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Owner & Founder Dispatch inside Elephant's World */}
          <div className="mt-10 grid grid-cols-1 items-center gap-8 bg-[#102017] p-6 text-white sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <div className="mx-auto aspect-[3/4] max-w-[200px] overflow-hidden border border-[#C5A567]/35 bg-[#0A140F] lg:mx-0">
                <ResilientImage
                  src={FOUNDER_PROFILE.image.src}
                  srcSm={FOUNDER_PROFILE.image.srcSm}
                  sizes="200px"
                  alt={FOUNDER_PROFILE.image.alt}
                  focalPosition={FOUNDER_PROFILE.image.focalPosition}
                  title={FOUNDER_PROFILE.name}
                />
              </div>
            </div>
            <div className="lg:col-span-9">
              <p className="text-[10px] font-medium tracking-[0.2em] text-[#C5A567] uppercase">
                Founder&apos;s Note · Eric Thomas
              </p>
              <blockquote className="mt-3 font-serif text-2xl leading-snug font-light italic text-white sm:text-3xl">
                &ldquo;{FOUNDER_PROFILE.quote}&rdquo;
              </blockquote>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
                <p className="text-xs tracking-[0.15em] text-[#C5A567] uppercase">
                  {FOUNDER_PROFILE.name} · {FOUNDER_PROFILE.role} · Budderfly Collection
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenElephantShop();
                  }}
                  className="border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase hover:opacity-75"
                >
                  Shop Elephant Collection
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

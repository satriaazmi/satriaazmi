'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { Camera, X } from 'lucide-react';
import type { MomentItem } from '@/lib/moments-data';
import { cn } from '@/lib/utils';

interface MomentsContactSheetProps {
  moments: MomentItem[];
}

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8]';
const FLUID_EASE = [0.16, 1, 0.3, 1] as const;
const MODAL_SPRING = { type: 'spring', stiffness: 360, damping: 32, mass: 0.85 } as const;

const TONE_STYLES: Record<MomentItem['tone'], { bg: string; badge: string; accent: string }> = {
  blue: {
    bg: 'bg-[#e8f0fe]',
    badge: 'text-[#1967d2] border-[#c5dafc] bg-white',
    accent: 'text-[#1967d2]',
  },
  red: {
    bg: 'bg-[#fce8e6]',
    badge: 'text-[#b3261e] border-[#f6aea9] bg-white',
    accent: 'text-[#b3261e]',
  },
  slate: {
    bg: 'bg-[#edf2f7]',
    badge: 'text-[#111318] border-[#cbd5e1] bg-white',
    accent: 'text-[#111318]',
  },
};

export function MomentsContactSheet({ moments }: MomentsContactSheetProps) {
  const [selected, setSelected] = useState<MomentItem | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Subtle column parallax depth while scrolling past the contact sheet
  const driftUp = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const driftDown = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  useEffect(() => {
    if (!selected) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 20);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      prevFocusRef.current?.focus();
    };
  }, [selected]);

  return (
    <section
      ref={sectionRef}
      id="moments"
      aria-labelledby="moments-heading"
      className="bg-[#f8fafc] text-[#111318]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-24 lg:px-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: FLUID_EASE }}
          className="mb-10 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <h2
              id="moments-heading"
              className="font-display text-[2rem] leading-[1.04] font-black tracking-[-0.035em] text-[#111318] sm:text-[2.75rem]"
            >
              Beyond the Dataset
            </h2>
            <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#525866] sm:text-[15px]">
              Field moments across internships, competitions, statistical consulting, and campus organizations at Universitas Diponegoro.
            </p>
          </div>
          <span className="font-mono text-xs text-[#525866]">
            Contact sheet · FIG. 01 - {String(moments.length).padStart(2, '0')}
          </span>
        </motion.div>

        {/* 6 Tilted Polaroid Contact Sheet Prints with staggered entrance + gentle column parallax */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {moments.map((item, idx) => {
            const tone = TONE_STYLES[item.tone];
            const parallaxY = idx % 2 === 0 ? driftUp : driftDown;
            return (
              <motion.div
                key={item.id}
                style={reduceMotion ? undefined : { y: parallaxY }}
                initial={reduceMotion ? false : { opacity: 0, y: 34, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.65,
                  delay: (idx % 3) * 0.08,
                  ease: FLUID_EASE,
                }}
              >
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  style={{ '--polaroid-tilt': `${item.tilt}deg` } as React.CSSProperties}
                  className={cn(
                    'polaroid-card group flex w-full flex-col rounded-xl border border-[#dce3ee] bg-white p-3.5 pb-4 text-left shadow-[0_14px_34px_-22px_rgba(17,19,24,0.28)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:z-10 hover:border-[#1a73e8]/50 hover:shadow-[0_24px_48px_-22px_rgba(17,19,24,0.32)]',
                    FOCUS_RING
                  )}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#e2e8f0]">
                    {item.photoSrc ? (
                      <Image
                        src={item.photoSrc}
                        alt={`${item.title} - ${item.context}`}
                        width={800}
                        height={600}
                        className="h-full w-full object-cover grayscale-[35%] transition-all duration-500 group-hover:scale-[1.04] group-hover:grayscale-0"
                      />
                    ) : (
                      <div
                        className={cn(
                          'flex h-full w-full flex-col justify-between p-4 transition-colors duration-300',
                          tone.bg
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={cn(
                              'inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold',
                              tone.badge
                            )}
                          >
                            <Camera className="h-3 w-3" aria-hidden="true" />
                            <span>PHOTO SLOT</span>
                          </span>
                          <span className="font-mono text-xs font-semibold text-[#525866]">
                            {item.year}
                          </span>
                        </div>

                        <div>
                          <div
                            className={cn(
                              'font-display text-xl font-black tracking-[-0.03em]',
                              tone.accent
                            )}
                          >
                            {item.title}
                          </div>
                          <div className="mt-1 text-xs font-medium text-[#525866]">
                            {item.context}
                          </div>
                        </div>

                        <div className="truncate rounded bg-white/80 px-2 py-1 font-mono text-[11px] text-[#525866]">
                          {item.slotFilename}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-3.5 flex items-baseline justify-between gap-2 px-0.5">
                    <span className="font-display text-sm font-bold text-[#111318] transition-colors group-hover:text-[#1967d2]">
                      {item.title}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-[#525866]">
                      {item.fig} · {item.year}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 px-0.5 text-xs leading-relaxed text-[#525866]">
                    {item.caption}
                  </p>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal with AnimatePresence */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="moment-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="moment-modal-title"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#080a0f]/75 p-4 backdrop-blur-sm sm:p-6"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelected(null);
            }}
          >
            <motion.div
              key={selected.id}
              initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 14, scale: 0.95 }}
              transition={reduceMotion ? { duration: 0 } : MODAL_SPRING}
              className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[#dce3ee] bg-white p-4 text-[#111318] shadow-2xl sm:p-5"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-[#1967d2]">
                    {selected.fig} · {selected.year}
                  </span>
                  <h3
                    id="moment-modal-title"
                    className="font-display text-xl font-extrabold text-[#111318]"
                  >
                    {selected.title}
                  </h3>
                  <p className="text-xs font-medium text-[#525866]">{selected.context}</p>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close photo preview"
                  className={cn(
                    'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#cbd5e1] bg-white text-[#111318] transition-colors hover:border-[#111318]',
                    FOCUS_RING
                  )}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="overflow-hidden rounded-xl border border-[#e2e8f0]">
                {selected.photoSrc ? (
                  <Image
                    src={selected.photoSrc}
                    alt={selected.title}
                    width={960}
                    height={720}
                    className="block h-auto w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 bg-[#f1f4f9] p-6 text-center">
                    <Camera className="h-8 w-8 text-[#1967d2]" aria-hidden="true" />
                    <p className="font-display text-base font-bold text-[#111318]">
                      Photo slot ready for drop-in
                    </p>
                    <p className="font-mono text-xs text-[#525866]">{selected.slotFilename}</p>
                  </div>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#525866]">{selected.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

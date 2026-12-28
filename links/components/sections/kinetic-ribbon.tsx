'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

const PRIMARY_ITEMS = [
  'BEYOND THE DATASET',
  'BAKTICHAMPIONS 2026',
  'SC-SCSI UNDIP',
  'BEM UNIVERSITAS DIPONEGORO',
  'GELAR RASA 2026',
  'ASSISTANT LECTURER',
];

const SECONDARY_ITEMS = [
  'LIGHTGBM FORECASTING',
  'MILP OPTIMIZATION',
  'PANEL ECONOMETRICS',
  'NETWORK DEA & SHAP',
  'POWER BI & DAX',
  '50K MONTE CARLO',
];

/**
 * Scroll-scrubbed counter-moving kinetic ticker divider inspired by editorial
 * chapter tape strips, translating horizontally 1:1 with scroll progress.
 */
export function KineticRibbon() {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const shiftLeft = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const shiftRight = useTransform(scrollYProgress, [0, 1], ['-18%', '0%']);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative overflow-hidden bg-gradient-to-b from-[#ffffff] via-[#f8fafc] to-[#f8fafc] py-8 select-none sm:py-11"
    >
      {/* Back Google Blue counter-tilted ribbon */}
      <div className="-mx-8 rotate-[1.1deg] bg-[#1a73e8] py-2.5 text-white/95 shadow-sm">
        <motion.div
          style={reduceMotion ? undefined : { x: shiftRight }}
          className="flex w-max items-center gap-6 font-mono text-xs font-medium tracking-[0.14em] uppercase"
        >
          {[...SECONDARY_ITEMS, ...SECONDARY_ITEMS, ...SECONDARY_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-6 whitespace-nowrap">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-white/75" />
            </span>
          ))}
        </motion.div>
      </div>

      {/* Front Obsidian primary tilted ribbon */}
      <div className="relative z-10 -mx-8 -mt-2 -rotate-[1.15deg] border-y border-white/15 bg-[#080a0f] py-3 text-[#f8fafc] shadow-[0_14px_30px_-16px_rgba(8,10,15,0.45)]">
        <motion.div
          style={reduceMotion ? undefined : { x: shiftLeft }}
          className="flex w-max items-center gap-7 font-display text-xs font-extrabold tracking-[0.12em] uppercase sm:text-sm"
        >
          {[...PRIMARY_ITEMS, ...PRIMARY_ITEMS, ...PRIMARY_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-7 whitespace-nowrap">
              <span>{item}</span>
              <span className="h-2 w-2 rounded-full bg-[#ea4335]" />
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

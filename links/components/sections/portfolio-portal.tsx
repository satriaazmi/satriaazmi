'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

/**
 * Scroll-scrubbed transition between the Dark Obsidian credentials zone and the
 * Crisp White Portfolio Archive: giant `PORTFOLIO` zooms straight into the viewer
 * while concentric Google Blue, Google Red, and pure white iris discs bloom outward
 * to wipe the entire viewport cleanly into `#ffffff`.
 */
export function PortfolioPortalTransition() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const wordScale = useTransform(scrollYProgress, [0, 0.25, 0.72], [0.92, 1.35, 9.5]);
  const wordRotate = useTransform(scrollYProgress, [0, 0.72], [0, -5.5]);
  const wordOpacity = useTransform(scrollYProgress, [0, 0.12, 0.62, 0.78], [0.55, 1, 1, 0]);
  const captionOpacity = useTransform(scrollYProgress, [0, 0.14, 0.34], [0, 1, 0]);
  const captionY = useTransform(scrollYProgress, [0, 0.34], [14, -18]);

  // Concentric iris bloom: Google Blue -> Google Red -> Crisp White full-bleed flood
  const blueScale = useTransform(scrollYProgress, [0.22, 0.74], [0, 26]);
  const redScale = useTransform(scrollYProgress, [0.3, 0.8], [0, 26]);
  const whiteScale = useTransform(scrollYProgress, [0.38, 0.88], [0, 26]);

  // Subtle mathematical glyphs drifting outward during zoom
  const glyphLeftX = useTransform(scrollYProgress, [0, 0.6], [0, -90]);
  const glyphRightX = useTransform(scrollYProgress, [0, 0.6], [0, 90]);
  const glyphOpacity = useTransform(scrollYProgress, [0, 0.2, 0.55], [0.5, 0.75, 0]);

  if (reduceMotion) {
    return (
      <div
        aria-hidden="true"
        className="h-12 w-full bg-gradient-to-b from-[#080a0f] to-[#ffffff]"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative h-[165vh] w-full sm:h-[195vh]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Subtle statistical symbols floating in the dark corners */}
        <motion.span
          style={{ x: glyphLeftX, opacity: glyphOpacity }}
          className="pointer-events-none absolute top-[22%] left-[12%] font-mono text-2xl font-medium text-[#8ab4f8]/65 sm:text-3xl"
        >
          &mu;
        </motion.span>
        <motion.span
          style={{ x: glyphRightX, opacity: glyphOpacity }}
          className="pointer-events-none absolute top-[26%] right-[13%] font-mono text-2xl font-medium text-[#f28b82]/65 sm:text-3xl"
        >
          &Sigma;
        </motion.span>
        <motion.span
          style={{ x: glyphLeftX, opacity: glyphOpacity }}
          className="pointer-events-none absolute bottom-[22%] left-[16%] font-mono text-2xl font-medium text-[#f28b82]/55 sm:text-3xl"
        >
          &sigma;
        </motion.span>
        <motion.span
          style={{ x: glyphRightX, opacity: glyphOpacity }}
          className="pointer-events-none absolute right-[15%] bottom-[24%] font-mono text-2xl font-medium text-[#8ab4f8]/55 sm:text-3xl"
        >
          &beta;
        </motion.span>

        {/* Kinetic caption above the giant word */}
        <motion.p
          style={{ opacity: captionOpacity, y: captionY }}
          className="pointer-events-none absolute top-[32%] font-mono text-xs tracking-[0.18em] text-ink-muted uppercase sm:top-[30%]"
        >
          Entering Selected Works
        </motion.p>

        {/* Giant display word zooming toward the viewer */}
        <motion.div
          style={{
            scale: wordScale,
            rotate: wordRotate,
            opacity: wordOpacity,
            transformOrigin: '54% 50%',
          }}
          className="pointer-events-none relative z-10 font-display text-[clamp(3.6rem,13.5vw,13rem)] leading-none font-black tracking-[-0.045em] text-[#f8fafc] uppercase select-none"
        >
          PORTFOLIO
        </motion.div>

        {/* Concentric expanding iris portal discs (Blue -> Red -> Pure White) */}
        <motion.div
          style={{ scale: blueScale }}
          className="pointer-events-none absolute z-20 h-28 w-28 rounded-full bg-[#1a73e8]"
        />
        <motion.div
          style={{ scale: redScale }}
          className="pointer-events-none absolute z-30 h-28 w-28 rounded-full bg-[#d93025]"
        />
        <motion.div
          style={{ scale: whiteScale }}
          className="pointer-events-none absolute z-40 h-28 w-28 rounded-full bg-[#ffffff]"
        />
      </div>
    </div>
  );
}

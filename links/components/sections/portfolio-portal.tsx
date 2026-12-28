'use client';

import React, { useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

/**
 * Scroll-scrubbed transition between the Dark Obsidian credentials zone and the
 * Crisp White Portfolio Archive: measures the exact horizontal center of the
 * second letter "O" in "PORTFOLIO", centers the zoom directly into that "O"
 * while concentric Google Blue, Google Red, and pure white iris discs bloom
 * straight out of the hollow "O" to flood the viewport into `#ffffff`.
 */
export function PortfolioPortalTransition() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const wordRef = useRef<HTMLDivElement | null>(null);
  const targetORef = useRef<HTMLSpanElement | null>(null);
  const reduceMotion = useReducedMotion();

  // Offset in px required to bring the center of the 2nd "O" to viewport center (50%, 50%)
  const [oCenter, setOCenter] = useState({ originXPercent: 61.8, shiftPx: -110 });

  useLayoutEffect(() => {
    const measure = () => {
      const word = wordRef.current;
      const letterO = targetORef.current;
      if (!word || !letterO) return;
      const wordRect = word.getBoundingClientRect();
      const oRect = letterO.getBoundingClientRect();
      if (wordRect.width <= 0) return;

      const oMidInWord = oRect.left - wordRect.left + oRect.width / 2;
      const originXPercent = (oMidInWord / wordRect.width) * 100;
      const wordMid = wordRect.width / 2;
      const shiftPx = wordMid - oMidInWord;
      setOCenter({ originXPercent, shiftPx });
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (wordRef.current) ro.observe(wordRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Shift word horizontally so the hollow center of the 2nd "O" lands dead-center at (50%, 50%)
  const wordX = useTransform(scrollYProgress, [0, 0.28, 0.72], [0, oCenter.shiftPx, oCenter.shiftPx]);
  const wordScale = useTransform(scrollYProgress, [0, 0.28, 0.74], [0.94, 1.55, 13.5]);
  const wordRotate = useTransform(scrollYProgress, [0, 0.74], [0, -4]);
  const wordOpacity = useTransform(scrollYProgress, [0, 0.12, 0.64, 0.8], [0.55, 1, 1, 0]);
  const captionOpacity = useTransform(scrollYProgress, [0, 0.14, 0.3], [0, 1, 0]);
  const captionY = useTransform(scrollYProgress, [0, 0.3], [14, -18]);

  // Concentric iris bloom right inside the centered hollow "O": Blue -> Red -> Pure White
  const blueScale = useTransform(scrollYProgress, [0.28, 0.76], [0, 28]);
  const redScale = useTransform(scrollYProgress, [0.35, 0.82], [0, 28]);
  const whiteScale = useTransform(scrollYProgress, [0.43, 0.9], [0, 28]);

  const glyphLeftX = useTransform(scrollYProgress, [0, 0.55], [0, -90]);
  const glyphRightX = useTransform(scrollYProgress, [0, 0.55], [0, 90]);
  const glyphOpacity = useTransform(scrollYProgress, [0, 0.2, 0.5], [0.5, 0.75, 0]);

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
        <motion.span
          style={{ x: glyphLeftX, opacity: glyphOpacity }}
          className="pointer-events-none absolute top-[22%] left-[12%] font-display text-2xl font-bold text-[#8ab4f8]/65 sm:text-3xl"
        >
          &mu;
        </motion.span>
        <motion.span
          style={{ x: glyphRightX, opacity: glyphOpacity }}
          className="pointer-events-none absolute top-[26%] right-[13%] font-display text-2xl font-bold text-[#f28b82]/65 sm:text-3xl"
        >
          &Sigma;
        </motion.span>
        <motion.span
          style={{ x: glyphLeftX, opacity: glyphOpacity }}
          className="pointer-events-none absolute bottom-[22%] left-[16%] font-display text-2xl font-bold text-[#f28b82]/55 sm:text-3xl"
        >
          &sigma;
        </motion.span>
        <motion.span
          style={{ x: glyphRightX, opacity: glyphOpacity }}
          className="pointer-events-none absolute right-[15%] bottom-[24%] font-display text-2xl font-bold text-[#8ab4f8]/55 sm:text-3xl"
        >
          &beta;
        </motion.span>

        <motion.p
          style={{ opacity: captionOpacity, y: captionY }}
          className="pointer-events-none absolute top-[32%] text-xs font-semibold tracking-[0.18em] text-ink-muted uppercase sm:top-[30%]"
        >
          Entering Selected Works
        </motion.p>

        {/* Giant display word zooming straight into the measured second "O" */}
        <motion.div
          ref={wordRef}
          style={{
            x: wordX,
            scale: wordScale,
            rotate: wordRotate,
            opacity: wordOpacity,
            transformOrigin: `${oCenter.originXPercent.toFixed(2)}% 50%`,
          }}
          className="pointer-events-none relative z-10 inline-flex items-center font-display text-[clamp(3.6rem,13.5vw,13rem)] leading-none font-black tracking-[-0.045em] text-[#f8fafc] uppercase select-none"
        >
          <span>PORTF</span>
          <span ref={targetORef} className="inline-block">
            O
          </span>
          <span>LIO</span>
        </motion.div>

        {/* Concentric expanding iris discs centered directly inside the "O" */}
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

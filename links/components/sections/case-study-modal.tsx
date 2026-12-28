'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Code2, ExternalLink, Lock, X } from 'lucide-react';
import type { Project } from '@/lib/site-data';
import { cn } from '@/lib/utils';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8]';
const MODAL_SPRING = { type: 'spring', stiffness: 360, damping: 32, mass: 0.85 } as const;

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 20);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  const meta = project ? [project.year, project.context].filter(Boolean).join(' · ') : '';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#080a0f]/75 p-4 backdrop-blur-sm sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            key={project.id}
            initial={reduceMotion ? false : { opacity: 0, y: 26, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.96 }}
            transition={reduceMotion ? { duration: 0 } : MODAL_SPRING}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#dce3ee] bg-white text-[#111318] shadow-[0_32px_90px_-24px_rgba(8,10,15,0.55)]"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#e2e8f0] bg-white/95 px-5 py-4 backdrop-blur-sm sm:px-7">
              <div className="min-w-0">
                <h3
                  id="case-modal-title"
                  className="font-display text-xl font-black tracking-[-0.03em] text-[#111318] sm:text-2xl"
                >
                  {project.title}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[#1967d2]">{project.subtitle}</p>
                {meta && <p className="mt-0.5 font-mono text-xs text-[#525866]">{meta}</p>}
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className={cn(
                  'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#cbd5e1] bg-white text-[#111318] transition-colors hover:border-[#111318] hover:bg-[#f1f4f9]',
                  FOCUS_RING
                )}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-6 p-5 sm:p-7">
              {project.screenshot ? (
                <div className="overflow-hidden rounded-2xl border border-[#dce3ee] bg-[#f1f4f9] p-2">
                  <Image
                    src={project.screenshot}
                    alt={`${project.title} visual showcase`}
                    width={1200}
                    height={750}
                    unoptimized={project.screenshot.endsWith('.svg')}
                    className="block h-auto w-full rounded-xl border border-[#111318]/10"
                  />
                </div>
              ) : (
                <div className="rounded-2xl border border-[#1e293b] bg-[#0d121c] p-6 text-[#f8fafc]">
                  <div className="font-mono text-xs text-[#8ab4f8]">
                    Reproducible Modeling Pipeline · GitHub
                  </div>
                  <div className="mt-2 font-display text-2xl font-black tracking-[-0.03em] sm:text-3xl">
                    {project.headlineMetric}
                  </div>
                  <p className="mt-2 text-sm text-[#cbd5e1]">{project.description}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#dce3ee] bg-[#f1f4f9] px-4 py-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#525866]">
                  Verified Result
                </span>
                <span className="font-mono text-sm font-semibold text-[#1967d2]">
                  {project.headlineMetric}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#111318]">
                    Problem
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#525866]">{project.problem}</p>
                </div>
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#111318]">
                    Approach
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#525866]">
                    {project.approach}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#111318]">
                  Key Outcomes
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#525866]">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d93025]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.tags && project.tags.length > 0 && (
                <ul className="flex flex-wrap gap-2" aria-label="Methods and stack">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-[#c5dafc] bg-[#e8f0fe] px-2.5 py-1 font-mono text-xs font-medium text-[#1967d2]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap items-center gap-3 border-t border-[#e2e8f0] pt-5">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1a73e8] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1557b0]',
                    FOCUS_RING
                  )}
                >
                  <span>{project.ctaLabel ?? 'Open Live Dashboard'}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>

                {project.repoUrl && project.repoUrl !== project.url && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#cbd5e1] bg-white px-4 text-sm font-semibold text-[#111318] transition-colors hover:border-[#111318]',
                      FOCUS_RING
                    )}
                  >
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub Repo</span>
                  </a>
                )}

                {project.repoNote && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#525866]">
                    <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{project.repoNote}</span>
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Camera, Code2 } from 'lucide-react';
import type { AwardEntry } from '@/lib/portfolio-data';
import type { Project } from '@/lib/site-data';
import { cn } from '@/lib/utils';

interface PortfolioArchiveProps {
  projects: Project[];
  awards: AwardEntry[];
  activeTab: 'projects' | 'awards';
  onTabChange: (tab: 'projects' | 'awards') => void;
  onSelectProject: (project: Project) => void;
}

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8]';
const FLUID_EASE = [0.16, 1, 0.3, 1] as const;

const AWARD_BADGES: Record<string, { badge: string; accent: 'red' | 'blue' }> = {
  'baktibca-best-performer-2026': { badge: 'BEST', accent: 'blue' },
  'gelar-rasa-2026': { badge: '3RD', accent: 'red' },
  'satria-data-bdc': { badge: '#30', accent: 'blue' },
  'bakti-bca': { badge: '2026', accent: 'blue' },
  'best-young-staff': { badge: 'BEST', accent: 'red' },
  'best-intern': { badge: 'BEST', accent: 'blue' },
  'best-student': { badge: '2ND', accent: 'red' },
  'osnk-2023': { badge: '2ND', accent: 'blue' },
  'osnk-2022': { badge: '2ND', accent: 'red' },
};

function FloatingFilePopover({
  fileIndex,
  headline,
  summary,
  footer,
}: {
  fileIndex: number;
  headline: string;
  summary: string;
  footer: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.96 }}
      transition={{ duration: 0.22, ease: FLUID_EASE }}
      aria-hidden="true"
      className="pointer-events-none absolute -top-7 right-3 z-30 w-[236px]"
    >
      <div className="inline-flex items-center rounded-t-lg bg-[#d93025] px-2.5 py-1 text-[11px] font-bold tracking-[0.08em] text-white uppercase shadow-sm">
        FILE // {String(fileIndex).padStart(2, '0')}
      </div>
      <div className="rounded-b-xl rounded-tr-xl border border-[#dce3ee] bg-[#ffffff] p-3.5 text-[#111318] shadow-[0_20px_44px_-16px_rgba(17,19,24,0.32)]">
        <div className="flex items-start justify-between gap-2">
          <span className="font-display text-xs font-extrabold tracking-[-0.015em] text-[#111318]">
            {headline}
          </span>
          <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#d93025]" />
        </div>
        <p className="mt-1 line-clamp-2 text-[11.5px] leading-snug text-[#525866]">
          {summary}
        </p>
        <div className="mt-2.5 truncate border-t border-[#e2e8f0] pt-2 text-[11px] font-medium text-[#525866]">
          {footer}
        </div>
      </div>
    </motion.div>
  );
}

export function PortfolioArchive({
  projects,
  awards,
  activeTab,
  onTabChange,
  onSelectProject,
}: PortfolioArchiveProps) {
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const desktopViewportRef = useRef<HTMLDivElement | null>(null);
  const projectsTrackRef = useRef<HTMLDivElement | null>(null);
  const awardsTrackRef = useRef<HTMLDivElement | null>(null);
  const mobileRailRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();

  const [isDesktop, setIsDesktop] = useState(false);
  const [maxShifts, setMaxShifts] = useState({ projects: 1600, awards: 1600 });
  const [phaseProgress, setPhaseProgress] = useState(0);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const lastScrollProgressRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const pinnedMode = isDesktop && !reduceMotion;

  const measureTracks = useCallback(() => {
    const vp = desktopViewportRef.current;
    if (!vp) return;
    const vpW = vp.clientWidth;
    const pW = projectsTrackRef.current?.scrollWidth ?? projects.length * 430 - 20;
    const aW = awardsTrackRef.current?.scrollWidth ?? awards.length * 370 - 20;
    setMaxShifts({
      projects: Math.max(0, pW - vpW + 24),
      awards: Math.max(0, aW - vpW + 24),
    });
  }, [projects.length, awards.length]);

  const setProjectsTrackNode = useCallback(
    (node: HTMLDivElement | null) => {
      projectsTrackRef.current = node;
      if (node) measureTracks();
    },
    [measureTracks]
  );

  const setAwardsTrackNode = useCallback(
    (node: HTMLDivElement | null) => {
      awardsTrackRef.current = node;
      if (node) measureTracks();
    },
    [measureTracks]
  );

  useLayoutEffect(() => {
    if (!pinnedMode) return;
    measureTracks();
    const ro = new ResizeObserver(measureTracks);
    if (desktopViewportRef.current) ro.observe(desktopViewportRef.current);
    window.addEventListener('resize', measureTracks);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measureTracks);
    };
  }, [pinnedMode, activeTab, measureTracks]);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  // Scroll-coupled entrance as Portfolio Archive emerges out of the white PORTFOLIO portal
  const { scrollYProgress: enterProgress } = useScroll({
    target: runwayRef,
    offset: ['start end', 'start start'],
  });

  const headerEnterY = useTransform(enterProgress, [0.1, 0.85], [46, 0]);
  const headerEnterOpacity = useTransform(enterProgress, [0.1, 0.72], [0, 1]);
  const deckEnterX = useTransform(enterProgress, [0.14, 0.92], [130, 0]);
  const deckEnterY = useTransform(enterProgress, [0.14, 0.92], [40, 0]);
  const deckEnterScale = useTransform(enterProgress, [0.14, 0.92], [0.93, 1]);
  const deckEnterOpacity = useTransform(enterProgress, [0.14, 0.78], [0, 1]);
  const meterEnterOpacity = useTransform(enterProgress, [0.35, 0.92], [0, 1]);
  const meterEnterY = useTransform(enterProgress, [0.35, 0.92], [18, 0]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!pinnedMode) return;
    if (Math.abs(latest - lastScrollProgressRef.current) > 0.002) {
      lastScrollProgressRef.current = latest;
      setHoveredCardId(null);
    }
    const nextTab: 'projects' | 'awards' = latest >= 0.55 ? 'awards' : 'projects';
    if (nextTab !== activeTab) {
      setHoveredCardId(null);
      onTabChange(nextTab);
    }

    if (nextTab === 'projects') {
      setPhaseProgress(Math.min(1, Math.max(0, (latest - 0.04) / 0.46)));
    } else {
      setPhaseProgress(Math.min(1, Math.max(0, (latest - 0.61) / 0.35)));
    }
  });

  // 0.00..0.04 holds Project 01 flush at x=0; 0.55..0.61 holds Award 01 flush at x=0
  const projectsX = useTransform(scrollYProgress, [0.04, 0.5], [0, -maxShifts.projects]);
  const awardsX = useTransform(scrollYProgress, [0.61, 0.96], [0, -maxShifts.awards]);

  const jumpToPhase = useCallback(
    (tab: 'projects' | 'awards') => {
      setHoveredCardId(null);
      onTabChange(tab);
      if (!pinnedMode || !runwayRef.current) return;
      const rect = runwayRef.current.getBoundingClientRect();
      const runwayTop = window.scrollY + rect.top;
      const scrollRange = Math.max(1, runwayRef.current.offsetHeight - window.innerHeight);
      const targetProgress = tab === 'projects' ? 0.02 : 0.58;
      window.scrollTo({
        top: Math.round(runwayTop + scrollRange * targetProgress),
        behavior: 'smooth',
      });
    },
    [pinnedMode, onTabChange]
  );

  useEffect(() => {
    const onHash = () => {
      if (!pinnedMode) return;
      if (window.location.hash === '#awards') {
        window.requestAnimationFrame(() => jumpToPhase('awards'));
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [pinnedMode, jumpToPhase]);

  const stepArrow = (dir: 'prev' | 'next') => {
    if (pinnedMode) {
      const delta = dir === 'next' ? 420 : -420;
      window.scrollBy({ top: delta, behavior: 'smooth' });
      return;
    }
    const rail = mobileRailRef.current;
    if (!rail) return;
    rail.scrollBy({
      left: dir === 'next' ? 320 : -320,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  const renderProjectCard = (project: Project, index: number) => {
    const isHovered = hoveredCardId === project.id;
    const isDimmed = hoveredCardId !== null && !isHovered;
    const isSvg = project.screenshot?.endsWith('.svg') ?? false;

    return (
      <motion.div
        key={project.id}
        initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{
          duration: 0.5,
          delay: Math.min(index, 2) * 0.06,
          ease: FLUID_EASE,
        }}
        className="flex shrink-0 snap-start"
      >
        <article
          id={`mission-${project.id}`}
          onMouseEnter={() => setHoveredCardId(project.id)}
          onMouseLeave={() => setHoveredCardId((cur) => (cur === project.id ? null : cur))}
          onFocus={() => setHoveredCardId(project.id)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) {
              setHoveredCardId((cur) => (cur === project.id ? null : cur));
            }
          }}
          className={cn(
            'group relative flex w-[84vw] flex-col rounded-2xl border bg-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:w-[400px] lg:w-[410px]',
            isHovered
              ? 'z-20 -translate-y-1.5 border-[#1a73e8]/65 shadow-[0_26px_56px_-24px_rgba(17,19,24,0.28)]'
              : 'z-10 border-[#dce3ee]',
            isDimmed && 'scale-[0.985] opacity-55 blur-[1.5px]'
          )}
        >
        <AnimatePresence>
          {isHovered && !reduceMotion && (
            <FloatingFilePopover
              fileIndex={index + 1}
              headline={project.headlineMetric.split(' · ')[0]}
              summary={project.headlineMetric.split(' · ')[1] ?? project.subtitle}
              footer={
                project.tags && project.tags.length > 0
                  ? project.tags.slice(0, 3).join(' · ')
                  : project.context ?? project.year ?? 'Case Study'
              }
            />
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => onSelectProject(project)}
          aria-label={`Inspect ${project.title} case study`}
          className={cn(
            'relative block w-full overflow-hidden rounded-t-2xl border-b border-[#e2e8f0] text-left',
            FOCUS_RING
          )}
        >
          {project.screenshot ? (
            <div className="relative aspect-[16/10] w-full bg-[#f1f4f9] p-2.5">
              <Image
                src={project.screenshot}
                alt={`${project.title} preview`}
                width={960}
                height={600}
                unoptimized={isSvg}
                sizes="(min-width: 1024px) 410px, 84vw"
                className="h-full w-full rounded-lg border border-[#111318]/10 object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
              />
              <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-[#111318]/90 px-3 py-1 text-[11px] font-semibold text-white shadow-md transition-transform duration-300 group-hover:scale-105">
                <span>Expand Case Study</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </div>
          ) : (
            <div className="relative flex aspect-[16/10] w-full flex-col justify-between bg-gradient-to-br from-[#0e1525] via-[#0b101b] to-[#1a1016] p-5 text-[#f8fafc]">
              <div className="flex items-center justify-between text-xs font-semibold text-[#8ab4f8]">
                <span>{project.context ?? 'Research Model'}</span>
                <span>{project.year}</span>
              </div>
              <div>
                <div className="font-display text-2xl font-black tracking-[-0.03em] text-white">
                  {project.headlineMetric.split(' · ')[0]}
                </div>
                <div className="mt-1 text-xs font-medium text-[#cbd5e1]">
                  {project.headlineMetric.split(' · ')[1] ?? project.subtitle}
                </div>
              </div>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white">
                <span>Expand Case Study</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </div>
          )}
        </button>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#b3261e]">
              {String(index + 1).padStart(2, '0')} · {project.context ?? project.year}
            </span>
            <span className="font-semibold text-[#1967d2]">
              {project.headlineMetric.split(' · ')[0]}
            </span>
          </div>

          <h3 className="mt-2 font-display text-lg font-extrabold tracking-[-0.025em] text-[#111318] sm:text-xl">
            {project.title}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-[#525866]">{project.subtitle}</p>

          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#525866]">
            {project.description}
          </p>

          {project.tags && project.tags.length > 0 && (
            <ul className="mt-3.5 flex flex-wrap gap-1.5" aria-label="Methods">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-[#dce3ee] bg-[#f1f4f9] px-2.5 py-0.5 text-[11px] font-medium text-[#111318]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#e2e8f0] pt-3.5">
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className={cn(
                'inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#d93025] px-4 text-xs font-semibold tracking-[0.04em] text-white uppercase transition-colors hover:bg-[#b3261e]',
                FOCUS_RING
              )}
            >
              <span>Details</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-3">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'inline-flex min-h-[38px] items-center gap-1 text-xs font-semibold text-[#1967d2] transition-colors hover:text-[#111318]',
                  FOCUS_RING
                )}
              >
                <span>{project.ctaLabel === 'Open Repository' ? 'Repo' : 'Live'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {project.repoUrl && project.repoUrl !== project.url && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className={cn(
                    'inline-flex min-h-[38px] items-center gap-1 text-xs font-medium text-[#525866] transition-colors hover:text-[#111318]',
                    FOCUS_RING
                  )}
                >
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Code</span>
                </a>
              )}
            </div>
          </div>
        </div>
        </article>
      </motion.div>
    );
  };

  const renderAwardCard = (award: AwardEntry, idx: number) => {
    const rank = AWARD_BADGES[award.id] ?? { badge: award.year, accent: 'blue' };
    const isHovered = hoveredCardId === award.id;
    const isDimmed = hoveredCardId !== null && !isHovered;
    const isSvg = award.photoSrc?.endsWith('.svg') ?? false;

    return (
      <motion.div
        key={award.id}
        initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{
          duration: 0.5,
          delay: Math.min(idx, 2) * 0.06,
          ease: FLUID_EASE,
        }}
        className="flex shrink-0 snap-start"
      >
        <article
          tabIndex={0}
          onMouseEnter={() => setHoveredCardId(award.id)}
          onMouseLeave={() => setHoveredCardId((cur) => (cur === award.id ? null : cur))}
          onFocus={() => setHoveredCardId(award.id)}
          onBlur={() => setHoveredCardId((cur) => (cur === award.id ? null : cur))}
          className={cn(
            'group relative flex w-[82vw] flex-col rounded-2xl border bg-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:w-[340px] lg:w-[350px]',
            isHovered
              ? 'z-20 -translate-y-1.5 border-[#1a73e8]/65 shadow-[0_24px_50px_-24px_rgba(17,19,24,0.26)]'
              : 'z-10 border-[#dce3ee]',
            isDimmed && 'scale-[0.985] opacity-55 blur-[1.5px]',
            FOCUS_RING
          )}
        >
        <AnimatePresence>
          {isHovered && !reduceMotion && (
            <FloatingFilePopover
              fileIndex={idx + 1}
              headline={`${rank.badge} · ${award.month ? `${award.month} ${award.year}` : award.year}`}
              summary={award.title}
              footer={award.issuer}
            />
          )}
        </AnimatePresence>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl border-b border-[#e2e8f0] bg-[#f1f4f9]">
          {award.photoSrc ? (
            <Image
              src={award.photoSrc}
              alt={award.title}
              width={960}
              height={600}
              unoptimized={isSvg}
              sizes="(min-width: 1024px) 350px, 82vw"
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />
          ) : (
            <div
              className={cn(
                'flex h-full w-full flex-col justify-between p-4',
                rank.accent === 'red' ? 'bg-[#fce8e6]' : 'bg-[#e8f0fe]'
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-md border bg-white px-2 py-0.5 text-[11px] font-semibold',
                    rank.accent === 'red'
                      ? 'border-[#f6aea9] text-[#b3261e]'
                      : 'border-[#c5dafc] text-[#1967d2]'
                  )}
                >
                  <Camera className="h-3 w-3" aria-hidden="true" />
                  <span>Award Photo</span>
                </span>
                <span className="text-xs font-semibold text-[#525866]">
                  {award.month ? `${award.month} ${award.year}` : award.year}
                </span>
              </div>

              <div
                className={cn(
                  'font-display text-4xl leading-none font-black tracking-[-0.04em]',
                  rank.accent === 'red' ? 'text-[#d93025]' : 'text-[#1a73e8]'
                )}
              >
                {rank.badge}
              </div>

              {award.slotFilename && (
                <div className="truncate rounded bg-white/85 px-2 py-1 text-[11px] text-[#525866]">
                  {award.slotFilename}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <span
                className={cn(
                  'font-bold',
                  rank.accent === 'red' ? 'text-[#b3261e]' : 'text-[#1967d2]'
                )}
              >
                {String(idx + 1).padStart(2, '0')} · {rank.badge}
              </span>
              <span className="font-medium text-[#525866]">
                {award.month ? `${award.month} ${award.year}` : award.year}
              </span>
            </div>

            <h3 className="mt-2 font-display text-base leading-snug font-extrabold text-[#111318]">
              {award.title}
            </h3>
          </div>

          <p className="mt-4 border-t border-[#e2e8f0] pt-3 text-xs font-medium text-[#525866]">
            {award.issuer}
          </p>
        </div>
        </article>
      </motion.div>
    );
  };

  return (
    <section
      id="projects"
      ref={runwayRef}
      aria-labelledby="archive-heading"
      className={cn(
        'relative scroll-mt-16 bg-[#ffffff] text-[#111318]',
        pinnedMode && 'lg:h-[420vh]'
      )}
    >
      <span
        id="awards"
        className={cn(
          'pointer-events-none absolute left-0 h-px w-px',
          pinnedMode ? 'top-[44%]' : 'top-0 scroll-mt-20'
        )}
        aria-hidden="true"
      />

      <div
        className={cn(
          'mx-auto flex w-full max-w-[1360px] flex-col px-4 py-14 sm:px-6 sm:py-16 lg:px-10',
          pinnedMode && 'lg:sticky lg:top-0 lg:h-screen lg:justify-center lg:py-0 lg:pt-16'
        )}
      >
        <motion.div
          style={
            pinnedMode
              ? { y: headerEnterY, opacity: headerEnterOpacity }
              : undefined
          }
          initial={pinnedMode || reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={pinnedMode ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.55, ease: FLUID_EASE }}
          className="mb-4 flex flex-col gap-5 border-b border-[#e2e8f0] pb-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <h2
              id="archive-heading"
              className="font-display text-[2.1rem] leading-[1.02] font-black tracking-[-0.04em] text-[#111318] sm:text-[3rem]"
            >
              Portfolio Archive
            </h2>
            <p className="mt-1.5 max-w-[56ch] text-sm leading-relaxed text-[#525866]">
              {pinnedMode
                ? 'Scroll down to glide through all 7 projects, automatically continue into 9 awards, then proceed below.'
                : 'Swipe horizontally through all 7 projects and switch to Awards to inspect recognitions.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Portfolio archive categories"
              className="inline-flex rounded-full border border-[#cbd5e1] bg-[#f1f4f9] p-1"
            >
              {(
                [
                  { id: 'projects', label: 'Projects', count: projects.length },
                  { id: 'awards', label: 'Awards', count: awards.length },
                ] as const
              ).map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => jumpToPhase(tab.id)}
                    className={cn(
                      'relative inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 text-xs font-semibold uppercase tracking-[0.06em] transition-all duration-300',
                      selected
                        ? 'bg-[#1a73e8] text-white shadow-sm'
                        : 'text-[#525866] hover:text-[#111318]',
                      FOCUS_RING
                    )}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={cn(
                        'rounded-full px-1.5 py-0.5 text-[11px] transition-colors',
                        selected ? 'bg-white/20 text-white' : 'bg-[#e2e8f0] text-[#111318]'
                      )}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <button
                type="button"
                onClick={() => stepArrow('prev')}
                aria-label="Scroll archive backward"
                className={cn(
                  'inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#cbd5e1] bg-white text-[#111318] transition-all duration-200 hover:-translate-x-0.5 hover:border-[#1a73e8] hover:text-[#1967d2]',
                  FOCUS_RING
                )}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepArrow('next')}
                aria-label="Scroll archive forward"
                className={cn(
                  'inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#cbd5e1] bg-white text-[#111318] transition-all duration-200 hover:translate-x-0.5 hover:border-[#1a73e8] hover:text-[#1967d2]',
                  FOCUS_RING
                )}
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>

        {pinnedMode ? (
          <div ref={desktopViewportRef} className="relative w-full overflow-x-clip pt-9 pb-4">
            <motion.div
              style={{
                x: deckEnterX,
                y: deckEnterY,
                scale: deckEnterScale,
                opacity: deckEnterOpacity,
                transformOrigin: 'left center',
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {activeTab === 'projects' ? (
                  <motion.div
                    key="desktop-projects-track"
                    ref={setProjectsTrackNode}
                    style={{ x: projectsX }}
                    initial={{ opacity: 0, y: 18, scale: 0.975 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -18, scale: 0.975 }}
                    transition={{ duration: 0.34, ease: FLUID_EASE }}
                    className="flex w-max gap-5 will-change-transform"
                  >
                    {projects.map(renderProjectCard)}
                  </motion.div>
                ) : (
                  <motion.div
                    key="desktop-awards-track"
                    ref={setAwardsTrackNode}
                    style={{ x: awardsX }}
                    initial={{ opacity: 0, y: 18, scale: 0.975 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -18, scale: 0.975 }}
                    transition={{ duration: 0.34, ease: FLUID_EASE }}
                    className="flex w-max gap-5 will-change-transform"
                  >
                    {awards.map(renderAwardCard)}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        ) : (
          <div
            ref={mobileRailRef}
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pt-9 pb-4 sm:-mx-6 sm:px-6"
          >
            {activeTab === 'projects'
              ? projects.map(renderProjectCard)
              : awards.map(renderAwardCard)}
          </div>
        )}

        <motion.div
          style={
            pinnedMode
              ? { opacity: meterEnterOpacity, y: meterEnterY }
              : undefined
          }
          className="mt-4 flex items-center gap-4 text-xs font-semibold text-[#525866]"
        >
          <span className="shrink-0 text-[#111318]">
            {activeTab === 'projects'
              ? `PROJECTS · ${String(projects.length).padStart(2, '0')} ITEMS`
              : `AWARDS · ${String(awards.length).padStart(2, '0')} HONORS`}
          </span>
          <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-[#e2e8f0]">
            <div
              className="h-full rounded-full bg-[#d93025] transition-all duration-150 ease-out"
              style={{
                width: pinnedMode ? `${Math.max(12, Math.round(phaseProgress * 100))}%` : '40%',
              }}
            />
          </div>
          <span className="hidden shrink-0 sm:inline">
            {activeTab === 'projects'
              ? 'SCROLL RIGHT -> NEXT: AWARDS'
              : 'END OF ARCHIVE · CONTINUE SCROLLING'}
          </span>
        </motion.div>
      </div>
    </section>
  );
}

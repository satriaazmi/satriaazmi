'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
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

type ProjectFilter = 'all' | 'dashboard' | 'ml';

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8]';
const TAB_SPRING = { type: 'spring', stiffness: 380, damping: 32, mass: 0.78 } as const;
const FLUID_EASE = [0.16, 1, 0.3, 1] as const;

const FEATURED_AWARD_RANKS: Record<string, { badge: string; accent: 'red' | 'blue' }> = {
  'baktibca-best-performer-2026': { badge: 'BEST', accent: 'blue' },
  'gelar-rasa-2026': { badge: '3RD', accent: 'red' },
  'satria-data-bdc': { badge: '#30', accent: 'blue' },
};

export function PortfolioArchive({
  projects,
  awards,
  activeTab,
  onTabChange,
  onSelectProject,
}: PortfolioArchiveProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [railProgress, setRailProgress] = useState(0);
  const railRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return projects;
    return projects.filter((p) => p.category === filter);
  }, [projects, filter]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const syncProgress = () => {
      const maxScroll = Math.max(1, rail.scrollWidth - rail.clientWidth);
      setRailProgress(Math.min(1, Math.max(0, rail.scrollLeft / maxScroll)));
    };
    syncProgress();
    rail.addEventListener('scroll', syncProgress, { passive: true });
    window.addEventListener('resize', syncProgress);
    return () => {
      rail.removeEventListener('scroll', syncProgress);
      window.removeEventListener('resize', syncProgress);
    };
  }, [filteredProjects.length, activeTab]);

  const scrollRail = (dir: 'prev' | 'next') => {
    const rail = railRef.current;
    if (!rail) return;
    const step = Math.max(320, Math.round(rail.clientWidth * 0.78));
    rail.scrollBy({
      left: dir === 'next' ? step : -step,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  const featuredAwards = awards.slice(0, 3);
  const restAwards = awards.slice(3);

  return (
    <section
      id="projects"
      aria-labelledby="archive-heading"
      className="relative scroll-mt-20 bg-[#ffffff] text-[#111318]"
    >
      <span id="awards" className="scroll-mt-20" aria-hidden="true" />

      <div className="mx-auto w-full max-w-[1280px] px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-10">
        {/* Archive Header + Primary Tabs */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: FLUID_EASE }}
          className="flex flex-col gap-6 border-b border-[#e2e8f0] pb-7 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <h2
              id="archive-heading"
              className="font-display text-[2.25rem] leading-[1.02] font-black tracking-[-0.04em] text-[#111318] sm:text-[3.25rem]"
            >
              Portfolio Archive
            </h2>
            <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#525866] sm:text-[15px]">
              Interactive dashboards, econometric models, competition ML pipelines, and national recognition.
            </p>
          </div>

          <LayoutGroup id="archive-primary-tabs">
            <div
              role="tablist"
              aria-label="Portfolio archive categories"
              className="inline-flex self-start rounded-full border border-[#cbd5e1] bg-[#f1f4f9] p-1"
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
                    onClick={() => onTabChange(tab.id)}
                    className={cn(
                      'relative inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 font-mono text-xs font-semibold uppercase tracking-[0.06em] transition-colors',
                      selected ? 'text-white' : 'text-[#525866] hover:text-[#111318]',
                      FOCUS_RING
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="archive-tab-pill"
                        aria-hidden="true"
                        transition={reduceMotion ? { duration: 0 } : TAB_SPRING}
                        className="absolute inset-0 rounded-full bg-[#1a73e8]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                    <span
                      className={cn(
                        'relative z-10 rounded-full px-1.5 py-0.5 text-[11px]',
                        selected ? 'bg-white/20 text-white' : 'bg-[#e2e8f0] text-[#111318]'
                      )}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </motion.div>

        <AnimatePresence mode="wait" initial={false}>
          {/* TAB 1: PROJECTS */}
          {activeTab === 'projects' ? (
            <motion.div
              key="archive-projects"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -14 }}
              transition={{ duration: 0.36, ease: FLUID_EASE }}
              className="mt-7"
            >
              {/* Filter pills + Carousel navigation arrows */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div
                  className="flex flex-wrap items-center gap-2"
                  role="group"
                  aria-label="Filter projects"
                >
                  {(
                    [
                      { id: 'all', label: `All (${projects.length})` },
                      {
                        id: 'dashboard',
                        label: `Live Dashboards (${projects.filter((p) => p.category === 'dashboard').length})`,
                      },
                      {
                        id: 'ml',
                        label: `ML Pipelines (${projects.filter((p) => p.category === 'ml').length})`,
                      },
                    ] as const
                  ).map((item) => {
                    const active = filter === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setFilter(item.id);
                          railRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                        }}
                        className={cn(
                          'inline-flex min-h-[40px] items-center rounded-lg border px-3.5 font-mono text-xs font-medium transition-all duration-200',
                          active
                            ? 'border-[#111318] bg-[#111318] text-white'
                            : 'border-[#cbd5e1] bg-white text-[#525866] hover:border-[#111318] hover:text-[#111318]',
                          FOCUS_RING
                        )}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                <div className="hidden items-center gap-2 md:flex">
                  <button
                    type="button"
                    onClick={() => scrollRail('prev')}
                    aria-label="Scroll projects left"
                    className={cn(
                      'inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#cbd5e1] bg-white text-[#111318] transition-all duration-200 hover:-translate-x-0.5 hover:border-[#1a73e8] hover:text-[#1967d2]',
                      FOCUS_RING
                    )}
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollRail('next')}
                    aria-label="Scroll projects right"
                    className={cn(
                      'inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#cbd5e1] bg-white text-[#111318] transition-all duration-200 hover:translate-x-0.5 hover:border-[#1a73e8] hover:text-[#1967d2]',
                      FOCUS_RING
                    )}
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Horizontal swipeable / scrollable archive rail with layout morph */}
              <div
                ref={railRef}
                className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project, index) => (
                    <motion.article
                      layout={!reduceMotion}
                      key={project.id}
                      id={`mission-${project.id}`}
                      initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.94 }}
                      transition={{
                        duration: 0.45,
                        delay: Math.min(index * 0.05, 0.25),
                        ease: FLUID_EASE,
                      }}
                      className="group relative flex w-[86vw] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#dce3ee] bg-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#1a73e8]/60 hover:shadow-[0_24px_54px_-24px_rgba(17,19,24,0.24)] sm:w-[420px] lg:w-[440px]"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={`Inspect ${project.title} case study`}
                        className={cn(
                          'relative block w-full overflow-hidden border-b border-[#e2e8f0] text-left',
                          FOCUS_RING
                        )}
                      >
                        {project.screenshot ? (
                          <div className="relative aspect-[16/10] w-full bg-[#f1f4f9] p-2.5">
                            <Image
                              src={project.screenshot}
                              alt={`${project.title} screenshot`}
                              width={960}
                              height={600}
                              sizes="(min-width: 1024px) 440px, 86vw"
                              className="h-full w-full rounded-lg border border-[#111318]/10 object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                            />
                            <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-[#111318]/90 px-3 py-1 font-mono text-[11px] font-medium text-white shadow-md transition-transform duration-300 group-hover:scale-105">
                              <span>Expand Case Study</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </span>
                          </div>
                        ) : (
                          <div className="relative flex aspect-[16/10] w-full flex-col justify-between bg-[#0e1420] p-5 text-[#f8fafc]">
                            <div className="flex items-center justify-between font-mono text-xs text-[#8ab4f8]">
                              <span>ML PIPELINE</span>
                              <span>{project.year}</span>
                            </div>
                            <div>
                              <div className="font-display text-2xl font-black tracking-[-0.03em] text-white">
                                {project.headlineMetric.split(' · ')[0]}
                              </div>
                              <div className="mt-1 font-mono text-xs text-[#cbd5e1]">
                                {project.headlineMetric.split(' · ')[1] ?? project.context}
                              </div>
                            </div>
                            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[11px] font-medium text-white">
                              <span>Expand Case Study</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </span>
                          </div>
                        )}
                      </button>

                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex items-center justify-between gap-2 font-mono text-xs">
                          <span className="font-semibold text-[#b3261e]">
                            {String(index + 1).padStart(2, '0')} · {project.context ?? project.year}
                          </span>
                          <span className="font-semibold text-[#1967d2]">
                            {project.headlineMetric.split(' · ')[0]}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-xl font-extrabold tracking-[-0.025em] text-[#111318]">
                          {project.title}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-[#525866]">
                          {project.subtitle}
                        </p>

                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#525866]">
                          {project.description}
                        </p>

                        {project.tags && project.tags.length > 0 && (
                          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Methods">
                            {project.tags.map((tag) => (
                              <li
                                key={tag}
                                className="rounded-md border border-[#dce3ee] bg-[#f1f4f9] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#111318]"
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#e2e8f0] pt-4 mt-5">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className={cn(
                              'inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#d93025] px-4 text-xs font-semibold tracking-[0.04em] text-white uppercase transition-all duration-200 hover:bg-[#b3261e]',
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
                                'inline-flex min-h-[40px] items-center gap-1 font-mono text-xs font-semibold text-[#1967d2] transition-colors hover:text-[#111318]',
                                FOCUS_RING
                              )}
                            >
                              <span>{project.category === 'ml' ? 'Repo' : 'Live'}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>

                            {project.repoUrl && project.repoUrl !== project.url && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} GitHub repository`}
                                className={cn(
                                  'inline-flex min-h-[40px] items-center gap-1 font-mono text-xs font-medium text-[#525866] transition-colors hover:text-[#111318]',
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
                    </motion.article>
                  ))}
                </AnimatePresence>
              </div>

              {/* Live horizontal archive rail progress meter */}
              <div className="mt-4 flex items-center gap-4 font-mono text-xs text-[#525866]">
                <span className="shrink-0">
                  {String(filteredProjects.length).padStart(2, '0')} ITEMS
                </span>
                <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-[#e2e8f0]">
                  <div
                    className="h-full rounded-full bg-[#d93025] transition-transform duration-150 ease-out"
                    style={{
                      width: '32%',
                      transform: `translateX(${railProgress * 212}%)`,
                    }}
                  />
                </div>
                <span className="hidden shrink-0 sm:inline">DRAG OR ARROWS TO BROWSE</span>
              </div>
            </motion.div>
          ) : (
            /* TAB 2: AWARDS */
            <motion.div
              key="archive-awards"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -14 }}
              transition={{ duration: 0.36, ease: FLUID_EASE }}
              className="mt-8 space-y-10"
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {featuredAwards.map((award, idx) => {
                  const rank = FEATURED_AWARD_RANKS[award.id] ?? {
                    badge: award.year,
                    accent: 'blue',
                  };
                  return (
                    <motion.div
                      key={award.id}
                      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: idx * 0.07, ease: FLUID_EASE }}
                      className="flex flex-col justify-between rounded-2xl border border-[#dce3ee] bg-[#f8fafc] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#1a73e8]/55"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span
                          className={cn(
                            'font-display text-4xl leading-none font-black tracking-[-0.04em]',
                            rank.accent === 'red' ? 'text-[#d93025]' : 'text-[#1a73e8]'
                          )}
                        >
                          {rank.badge}
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#525866]">
                          {award.month ? `${award.month} ${award.year}` : award.year}
                        </span>
                      </div>

                      <div className="mt-6">
                        <h3 className="font-display text-lg leading-snug font-bold text-[#111318]">
                          {award.title}
                        </h3>
                        <p className="mt-1.5 font-mono text-xs text-[#525866]">{award.issuer}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-[#e2e8f0] bg-white">
                <div className="flex items-center justify-between border-b border-[#e2e8f0] px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#525866]">
                  <span>Additional Honors &amp; Scholarships</span>
                  <span>2022 - 2026</span>
                </div>
                <ol className="divide-y divide-[#e2e8f0]">
                  {restAwards.map((award) => (
                    <li
                      key={award.id}
                      className="grid grid-cols-1 gap-1 px-5 py-4 transition-colors hover:bg-[#f8fafc] sm:grid-cols-[96px_1fr_auto] sm:items-baseline sm:gap-4"
                    >
                      <span className="font-mono text-xs font-semibold text-[#1967d2]">
                        {award.month ? `${award.year} · ${award.month}` : award.year}
                      </span>
                      <span className="text-sm font-semibold text-[#111318]">{award.title}</span>
                      <span className="font-mono text-xs text-[#525866]">{award.issuer}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="flex items-center gap-2 font-mono text-xs text-[#525866]">
                <Camera className="h-3.5 w-3.5 shrink-0 text-[#1a73e8]" aria-hidden="true" />
                <span>
                  Award ceremony and certificate photos can be dropped into the Moments gallery below at any time.
                </span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, Download, FolderOpen, Layers } from 'lucide-react';
import type { Project } from '@/lib/site-data';
import { cn } from '@/lib/utils';

interface OverviewBentoProps {
  projects: Project[];
  totalProjectsCount: number;
  awardsCount: number;
  pdfUrl: string;
  onSelectProject: (project: Project) => void;
  onJumpToArchive: (tab: 'projects' | 'awards') => void;
  onJumpToSection: (id: string) => void;
}

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const FLUID_EASE = [0.16, 1, 0.3, 1] as const;

export function OverviewBento({
  projects,
  totalProjectsCount,
  awardsCount,
  pdfUrl,
  onSelectProject,
  onJumpToArchive,
  onJumpToSection,
}: OverviewBentoProps) {
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const [hoveredDossier, setHoveredDossier] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  // Scroll-scrubbed Blueprint-to-Live iris morph + 3D tablet leveling
  const tabletRotate = useTransform(scrollYProgress, [0, 0.22, 0.72, 1], [-3.8, -2.6, 0, 0]);
  const tabletScale = useTransform(scrollYProgress, [0, 0.72, 1], [0.92, 1, 1]);
  const tabletY = useTransform(scrollYProgress, [0, 0.72, 1], [34, 0, 0]);
  const irisRadius = useTransform(scrollYProgress, [0.14, 0.74], [0, 145]);
  const irisClip = useMotionTemplate`circle(${irisRadius}% at 48% 52%)`;
  const reticleOpacity = useTransform(scrollYProgress, [0.05, 0.25, 0.52], [0.95, 1, 0]);
  const reticleScale = useTransform(scrollYProgress, [0.12, 0.56], [0.92, 1.9]);
  const blueprintFade = useTransform(scrollYProgress, [0.48, 0.76], [1, 0]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.55, 0.85], [1, 1, 0.9]);
  const headerY = useTransform(scrollYProgress, [0, 0.7], [0, -14]);

  const liveBentoContent = (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch lg:gap-5">
      {/* Left: Dense quantitative tiles */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:col-span-5 lg:grid-rows-[1.12fr_1fr]">
        <button
          type="button"
          onClick={() => onJumpToArchive('projects')}
          className={cn(
            'group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#4285f4]/40 bg-[#1a73e8] p-5 text-left text-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 sm:col-span-3 sm:p-6',
            FOCUS_RING
          )}
        >
          <div className="flex items-center justify-between">
            <Layers className="h-5 w-5 text-white/90" aria-hidden="true" />
            <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-white/95">
              Open archive
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </div>

          <div className="my-4 flex items-end gap-4">
            <div className="font-display text-[4.5rem] leading-[0.82] font-black tracking-[-0.06em] sm:text-[5.25rem]">
              {totalProjectsCount}
            </div>
            <div className="min-w-0 pb-1">
              <div className="font-display text-lg leading-tight font-extrabold tracking-[-0.02em] text-white sm:text-xl">
                Shipped Analytical Works
              </div>
              <p className="mt-1 font-mono text-xs text-white/90">
                5 live dashboards · 2 competition ML pipelines
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-white/20 pt-3">
            {['Forecasting', 'MILP', 'Panel REM', 'Computer Vision'].map((domain) => (
              <span
                key={domain}
                className="rounded-md bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white"
              >
                {domain}
              </span>
            ))}
          </div>
        </button>

        <button
          type="button"
          onClick={() => onJumpToSection('organizations')}
          className={cn(
            'group flex min-h-[148px] flex-col justify-between rounded-2xl border border-[#2a456f] bg-[#0f1c31] p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8ab4f8]',
            FOCUS_RING
          )}
        >
          <span className="font-mono text-xs font-semibold text-[#93c5fd]">SC-SCSI</span>
          <div className="mt-2">
            <div className="font-display text-5xl leading-[0.88] font-black tracking-[-0.045em] text-ink sm:text-[3.35rem]">
              8
            </div>
            <div className="mt-2 text-xs font-semibold text-ink-soft">Client Analyses</div>
            <div className="mt-0.5 text-[11px] text-ink-muted">Panel · SEM-PLS · MRA</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onJumpToArchive('awards')}
          className={cn(
            'group flex min-h-[148px] flex-col justify-between rounded-2xl border border-[#5c252b] bg-[#211015] p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[#f28b82]',
            FOCUS_RING
          )}
        >
          <span className="font-mono text-xs font-semibold text-[#f6aea9]">2022-2026</span>
          <div className="mt-2">
            <div className="font-display text-5xl leading-[0.88] font-black tracking-[-0.045em] text-ink sm:text-[3.35rem]">
              {awardsCount}
            </div>
            <div className="mt-2 text-xs font-semibold text-ink-soft">Awards &amp; Honors</div>
            <div className="mt-0.5 text-[11px] text-ink-muted">Top 30 · 3rd · Best</div>
          </div>
        </button>

        <a
          href={pdfUrl}
          download="Satria_Musthofa_Azmi_Portfolio_2026.pdf"
          className={cn(
            'group flex min-h-[148px] flex-col justify-between rounded-2xl border border-[#ea4335]/50 bg-[#c5221f] p-4 text-left text-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5',
            FOCUS_RING
          )}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-white/95">16:9 Deck</span>
            <Download className="h-4 w-4 text-white" aria-hidden="true" />
          </div>
          <div className="mt-2">
            <div className="font-display text-[2.45rem] leading-[0.88] font-black tracking-[-0.045em] sm:text-[2.75rem]">
              PDF
            </div>
            <div className="mt-2 text-xs font-semibold text-white">Portfolio Deck</div>
            <div className="mt-0.5 font-mono text-[11px] text-white/90">8 pages · 3.1 MB</div>
          </div>
        </a>
      </div>

      {/* Right: Interactive quick-list of 5 flagship dashboards */}
      <div className="flex flex-col justify-between rounded-2xl border border-line-strong bg-[#0d121c] p-5 sm:p-6 lg:col-span-7">
        <div className="mb-3 flex items-center justify-between border-b border-line pb-3">
          <div>
            <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-ink">
              Featured Dashboards
            </h3>
            <p className="mt-0.5 text-xs text-ink-muted">
              Click any row to inspect full methodology and live links
            </p>
          </div>
          <button
            type="button"
            onClick={() => onJumpToArchive('projects')}
            className={cn(
              'inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-line-strong px-3 font-mono text-xs font-medium text-accent transition-colors hover:border-accent',
              FOCUS_RING
            )}
          >
            <span>All {totalProjectsCount}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <ul className="divide-y divide-line">
          {projects.slice(0, 5).map((project, idx) => (
            <li key={project.id}>
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className={cn(
                  'group flex w-full items-center justify-between gap-4 py-2.5 text-left transition-all duration-200 hover:bg-white/[0.04] sm:-mx-2 sm:rounded-lg sm:px-2',
                  FOCUS_RING
                )}
              >
                <div className="flex min-w-0 items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold text-accent-red">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate font-display text-sm font-bold text-ink transition-colors group-hover:text-accent sm:text-[15px]">
                      {project.title}
                    </div>
                    <div className="truncate text-xs text-ink-muted">{project.subtitle}</div>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="hidden font-mono text-xs text-ink-soft sm:inline">
                    {project.headlineMetric.split(' · ')[0]}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <section aria-labelledby="overview-heading" className="pb-16 sm:pb-24">
      {/* TRANSITION 2: Scroll-Pinned Blueprint Wireframe -> Circular Iris Reveal -> Live Bento */}
      <div
        ref={runwayRef}
        className={cn(
          'relative',
          reduceMotion ? 'pt-10' : 'lg:h-[185vh]'
        )}
      >
        <div
          className={cn(
            'flex flex-col justify-center',
            !reduceMotion && 'lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden lg:pt-16'
          )}
        >
          <motion.div
            style={reduceMotion ? undefined : { opacity: headerOpacity, y: headerY }}
            className="mb-6 flex flex-col gap-3 pt-8 sm:mb-7 sm:flex-row sm:items-end sm:justify-between lg:pt-2"
          >
            <h2
              id="overview-heading"
              className="max-w-[18ch] font-display text-[2rem] leading-[1.03] font-black tracking-[-0.035em] text-ink sm:text-[2.85rem]"
            >
              From Raw Data to <span className="text-accent">Decision Tools.</span>
            </h2>
            <p className="max-w-[38ch] text-sm leading-relaxed text-ink-muted sm:text-right">
              Forecasting ensembles, panel econometrics, and MILP routing shipped as live dashboards and reproducible pipelines.
            </p>
          </motion.div>

          {/* Desktop: 3D tilted wireframe tablet morphing into live Bento via expanding circular iris */}
          {!reduceMotion ? (
            <div className="hidden lg:block">
              <motion.div
                style={{
                  rotate: tabletRotate,
                  scale: tabletScale,
                  y: tabletY,
                  transformOrigin: 'center center',
                }}
                className="relative rounded-[26px] border border-[#2a3548] bg-[#0b0f18] p-3 shadow-[0_32px_90px_-32px_rgba(0,0,0,0.85)]"
              >
                {/* Tablet chrome top bar */}
                <div className="mb-2.5 flex items-center justify-between px-3 font-mono text-xs text-ink-muted">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ea4335]/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#4285f4]/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  </div>
                  <span>satria.stat // blueprint_to_live</span>
                  <span className="text-accent">SCROLL TO REVEAL</span>
                </div>

                {/* Layered Blueprint Schematic (bottom) + Iris-Masked Live Bento (top) */}
                <div className="relative overflow-hidden rounded-2xl">
                  {/* Layer 1: Blueprint wireframe schematic in Google Blue/Red tones */}
                  <motion.div
                    aria-hidden="true"
                    style={{ opacity: blueprintFade }}
                    className="pointer-events-none absolute inset-0 z-10 grid grid-cols-12 gap-5 rounded-2xl border border-[#4285f4]/35 bg-gradient-to-br from-[#0e1b33] via-[#0c1424] to-[#1a1017] p-5"
                  >
                    <div className="col-span-5 grid grid-cols-3 gap-4">
                      <div className="col-span-3 flex min-h-[176px] flex-col justify-between rounded-2xl border border-[#8ab4f8]/35 bg-[#1a73e8]/15 p-5">
                        <div className="h-4 w-28 rounded bg-[#8ab4f8]/25" />
                        <div className="space-y-2.5">
                          <div className="h-10 w-16 rounded bg-[#8ab4f8]/35" />
                          <div className="h-3.5 w-44 rounded bg-white/15" />
                          <div className="h-2.5 w-36 rounded bg-white/10" />
                        </div>
                      </div>
                      <div className="min-h-[132px] rounded-2xl border border-[#8ab4f8]/25 bg-[#1a73e8]/10 p-4" />
                      <div className="min-h-[132px] rounded-2xl border border-[#f28b82]/30 bg-[#d93025]/12 p-4" />
                      <div className="min-h-[132px] rounded-2xl border border-[#f28b82]/35 bg-[#d93025]/18 p-4" />
                    </div>
                    <div className="col-span-7 flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.03] p-6">
                      <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                        <div className="h-5 w-44 rounded bg-white/15" />
                        <div className="h-7 w-16 rounded-lg border border-[#8ab4f8]/30 bg-[#1a73e8]/15" />
                      </div>
                      <div className="space-y-4 py-3">
                        {[0, 1, 2, 3, 4].map((row) => (
                          <div key={row} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="h-3 w-5 rounded bg-[#f28b82]/45" />
                              <div className="h-4 w-48 rounded bg-white/15" />
                            </div>
                            <div className="h-3 w-24 rounded bg-[#8ab4f8]/25" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Crosshair scanner reticle at the iris origin */}
                    <motion.div
                      style={{ opacity: reticleOpacity, scale: reticleScale }}
                      className="pointer-events-none absolute top-[52%] left-[48%] -translate-x-1/2 -translate-y-1/2"
                    >
                      <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#8ab4f8]/65">
                        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#8ab4f8]/45" />
                        <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#8ab4f8]/45" />
                        <span className="h-3 w-3 rounded-full border-2 border-[#f28b82] bg-[#080a0f]" />
                      </div>
                    </motion.div>
                  </motion.div>

                  {/* Layer 2: Real Live Interactive Bento unveiled by expanding circle clipPath */}
                  <motion.div
                    style={{ clipPath: irisClip }}
                    className="relative z-20 rounded-2xl bg-[#090d15] p-1"
                  >
                    {liveBentoContent}
                  </motion.div>
                </div>
              </motion.div>
            </div>
          ) : null}

          {/* Mobile / Tablet & Reduced-Motion: Direct fluid entrance without sticky scroll trap */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: FLUID_EASE }}
            className={cn(!reduceMotion && 'lg:hidden')}
          >
            {liveBentoContent}
          </motion.div>
        </div>
      </div>

      {/* 3 Archival Dossier Folders with staggered spring entrance & fanning sheets */}
      <div className="mt-14 sm:mt-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.55, ease: FLUID_EASE }}
          className="mb-7 flex items-baseline justify-between gap-4"
        >
          <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">
            Archival Dossiers
          </h3>
          <span className="font-mono text-xs text-ink-muted">
            Hover to inspect · Click to jump
          </span>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* DOSSIER 01: Projects */}
          <motion.button
            type="button"
            onClick={() => onJumpToArchive('projects')}
            onMouseEnter={() => setHoveredDossier('d1')}
            onMouseLeave={() => setHoveredDossier((c) => (c === 'd1' ? null : c))}
            onFocus={() => setHoveredDossier('d1')}
            onBlur={() => setHoveredDossier((c) => (c === 'd1' ? null : c))}
            initial={reduceMotion ? false : { opacity: 0, y: 30, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.18 }}
            transition={{ duration: 0.55, delay: 0.04, ease: FLUID_EASE }}
            className={cn(
              'dossier-folder group relative flex h-[238px] flex-col justify-end overflow-visible rounded-2xl border border-line-strong bg-[#101622] p-5 text-left transition-all duration-300 hover:z-10 hover:-translate-y-1 hover:border-[#8ab4f8]/65',
              hoveredDossier && hoveredDossier !== 'd1' && 'scale-[0.98] opacity-55 blur-[1.5px]',
              FOCUS_RING
            )}
          >
            <span
              aria-hidden="true"
              className="absolute -top-3.5 left-5 rounded-t-lg border border-b-0 border-line-strong bg-[#161e2e] px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-accent"
            >
              DOSSIER 01
            </span>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-5 top-5 h-[112px]"
            >
              <div className="absolute inset-x-4 top-2 h-24 overflow-hidden rounded-lg border border-white/15 bg-[#192234] shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-4 group-hover:-translate-y-5 group-hover:-rotate-6">
                <Image
                  src="/projects/riceflow.webp"
                  alt=""
                  width={480}
                  height={300}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="absolute inset-x-4 top-2 h-24 overflow-hidden rounded-lg border border-white/15 bg-white shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 group-hover:-translate-y-5 group-hover:rotate-6">
                <Image
                  src="/projects/kompas-terdidik.webp"
                  alt=""
                  width={480}
                  height={300}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="absolute inset-x-2 top-0 h-24 overflow-hidden rounded-lg border border-white/25 bg-white shadow-xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-7 group-hover:scale-[1.04]">
                <Image
                  src="/projects/panenvision.webp"
                  alt=""
                  width={480}
                  height={300}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="relative z-10 -mx-5 -mb-5 rounded-b-2xl rounded-t-xl border-t border-line-strong bg-[#121927]/95 px-5 py-4 backdrop-blur-sm">
              <div className="flex items-end justify-between">
                <div>
                  <span className="font-mono text-xs text-accent">n = {totalProjectsCount}</span>
                  <div className="mt-0.5 font-display text-lg font-bold text-ink">
                    Projects &amp; ML
                  </div>
                </div>
                <span className="font-mono text-xs text-ink-muted">01 / 03</span>
              </div>
            </div>
          </motion.button>

          {/* DOSSIER 02: Experience & Orgs */}
          <motion.button
            type="button"
            onClick={() => onJumpToSection('experience')}
            onMouseEnter={() => setHoveredDossier('d2')}
            onMouseLeave={() => setHoveredDossier((c) => (c === 'd2' ? null : c))}
            onFocus={() => setHoveredDossier('d2')}
            onBlur={() => setHoveredDossier((c) => (c === 'd2' ? null : c))}
            initial={reduceMotion ? false : { opacity: 0, y: 30, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.18 }}
            transition={{ duration: 0.55, delay: 0.1, ease: FLUID_EASE }}
            className={cn(
              'dossier-folder group relative flex h-[238px] flex-col justify-end overflow-visible rounded-2xl border border-line-strong bg-[#101622] p-5 text-left transition-all duration-300 hover:z-10 hover:-translate-y-1 hover:border-[#8ab4f8]/65',
              hoveredDossier && hoveredDossier !== 'd2' && 'scale-[0.98] opacity-55 blur-[1.5px]',
              FOCUS_RING
            )}
          >
            <span
              aria-hidden="true"
              className="absolute -top-3.5 left-5 rounded-t-lg border border-b-0 border-line-strong bg-[#161e2e] px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-ink-soft"
            >
              DOSSIER 02
            </span>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-5 top-5 h-[112px]"
            >
              <div className="absolute inset-x-5 top-2 h-24 overflow-hidden rounded-lg border border-white/15 bg-[#0f1625] shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-4 group-hover:-translate-y-5 group-hover:-rotate-5">
                <Image
                  src="/moments/03-bem-undip.webp"
                  alt=""
                  width={480}
                  height={360}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute inset-x-5 top-2 h-24 overflow-hidden rounded-lg border border-white/15 bg-[#0f1625] shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 group-hover:-translate-y-5 group-hover:rotate-5">
                <Image
                  src="/moments/04-sc-scsi.webp"
                  alt=""
                  width={480}
                  height={360}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute inset-x-2 top-0 h-24 overflow-hidden rounded-lg border border-white/25 bg-[#0f1625] shadow-xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-7 group-hover:scale-[1.04]">
                <Image
                  src="/moments/01-kemahasiswaan.webp"
                  alt=""
                  width={480}
                  height={360}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="relative z-10 -mx-5 -mb-5 rounded-b-2xl rounded-t-xl border-t border-line-strong bg-[#121927]/95 px-5 py-4 backdrop-blur-sm">
              <div className="flex items-end justify-between">
                <div>
                  <span className="font-mono text-xs text-accent">3 Roles · 3 Orgs</span>
                  <div className="mt-0.5 font-display text-lg font-bold text-ink">
                    Experience &amp; Orgs
                  </div>
                </div>
                <span className="font-mono text-xs text-ink-muted">02 / 03</span>
              </div>
            </div>
          </motion.button>

          {/* DOSSIER 03: Awards */}
          <motion.button
            type="button"
            onClick={() => onJumpToArchive('awards')}
            onMouseEnter={() => setHoveredDossier('d3')}
            onMouseLeave={() => setHoveredDossier((c) => (c === 'd3' ? null : c))}
            onFocus={() => setHoveredDossier('d3')}
            onBlur={() => setHoveredDossier((c) => (c === 'd3' ? null : c))}
            initial={reduceMotion ? false : { opacity: 0, y: 30, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.18 }}
            transition={{ duration: 0.55, delay: 0.16, ease: FLUID_EASE }}
            className={cn(
              'dossier-folder group relative flex h-[238px] flex-col justify-end overflow-visible rounded-2xl border border-line-strong bg-[#101622] p-5 text-left transition-all duration-300 hover:z-10 hover:-translate-y-1 hover:border-[#f28b82]/65',
              hoveredDossier && hoveredDossier !== 'd3' && 'scale-[0.98] opacity-55 blur-[1.5px]',
              FOCUS_RING
            )}
          >
            <span
              aria-hidden="true"
              className="absolute -top-3.5 left-5 rounded-t-lg border border-b-0 border-line-strong bg-[#161e2e] px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-accent-red"
            >
              DOSSIER 03
            </span>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-5 top-5 h-[112px]"
            >
              <div className="absolute inset-x-5 top-2 h-24 overflow-hidden rounded-lg border border-white/15 bg-[#0f1625] shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-4 group-hover:-translate-y-5 group-hover:-rotate-5">
                <Image
                  src="/awards/02-gelar-rasa-2026.webp"
                  alt=""
                  width={480}
                  height={300}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute inset-x-5 top-2 h-24 overflow-hidden rounded-lg border border-white/15 bg-[#0f1625] shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 group-hover:-translate-y-5 group-hover:rotate-5">
                <Image
                  src="/awards/03-satria-data-bdc-2026.svg"
                  alt=""
                  width={480}
                  height={300}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute inset-x-2 top-0 h-24 overflow-hidden rounded-lg border border-white/25 bg-[#0f1625] shadow-xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-7 group-hover:scale-[1.04]">
                <Image
                  src="/awards/01-baktibca-summit-2026.webp"
                  alt=""
                  width={480}
                  height={300}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="relative z-10 -mx-5 -mb-5 rounded-b-2xl rounded-t-xl border-t border-line-strong bg-[#121927]/95 px-5 py-4 backdrop-blur-sm">
              <div className="flex items-end justify-between">
                <div>
                  <span className="font-mono text-xs text-accent-red">n = {awardsCount}</span>
                  <div className="mt-0.5 font-display text-lg font-bold text-ink">
                    Awards &amp; Honors
                  </div>
                </div>
                <FolderOpen
                  className="h-4 w-4 text-ink-muted transition-colors group-hover:text-accent-red"
                  aria-hidden="true"
                />
              </div>
            </div>
          </motion.button>
        </div>
      </div>
    </section>
  );
}

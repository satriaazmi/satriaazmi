'use client';

import React from 'react';
import Image from 'next/image';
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

export function OverviewBento({
  projects,
  totalProjectsCount,
  awardsCount,
  pdfUrl,
  onSelectProject,
  onJumpToArchive,
  onJumpToSection,
}: OverviewBentoProps) {
  return (
    <section aria-labelledby="overview-heading" className="pt-8 pb-16 sm:pt-12 sm:pb-24">
      <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <h2
          id="overview-heading"
          className="max-w-[18ch] font-display text-[2rem] leading-[1.04] font-black tracking-[-0.035em] text-ink sm:text-[2.85rem]"
        >
          From Raw Data to <span className="text-accent">Decision Tools.</span>
        </h2>
        <p className="max-w-[38ch] text-sm leading-relaxed text-ink-muted sm:text-right">
          Forecasting ensembles, panel econometrics, and MILP routing shipped as live dashboards and reproducible pipelines.
        </p>
      </div>

      {/* Asymmetric Bento Summary */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Left: Color-coded quantitative tiles */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-5">
          <button
            type="button"
            onClick={() => onJumpToArchive('projects')}
            className={cn(
              'group relative flex min-h-[196px] flex-col justify-between overflow-hidden rounded-2xl border border-[#4285f4]/40 bg-[#1a73e8] p-6 text-left text-white transition-transform duration-300 hover:-translate-y-0.5 sm:col-span-3',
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
            <div>
              <div className="font-display text-5xl leading-none font-black tracking-[-0.04em]">
                {totalProjectsCount}
              </div>
              <div className="mt-2 text-base font-semibold tracking-[-0.01em] text-white">
                Shipped Analytical Works
              </div>
              <p className="mt-1 font-mono text-xs text-white/90">
                5 live dashboards · 2 competition ML pipelines
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onJumpToSection('organizations')}
            className={cn(
              'group flex min-h-[144px] flex-col justify-between rounded-2xl border border-[#2a456f] bg-[#0f1c31] p-4 text-left transition-colors duration-200 hover:border-[#8ab4f8]',
              FOCUS_RING
            )}
          >
            <span className="font-mono text-xs text-[#93c5fd]">SC-SCSI</span>
            <div>
              <div className="font-display text-3xl font-black tracking-[-0.03em] text-ink">8</div>
              <div className="mt-1 text-xs font-medium text-ink-soft">Client Analyses</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onJumpToArchive('awards')}
            className={cn(
              'group flex min-h-[144px] flex-col justify-between rounded-2xl border border-[#5c252b] bg-[#211015] p-4 text-left transition-colors duration-200 hover:border-[#f28b82]',
              FOCUS_RING
            )}
          >
            <span className="font-mono text-xs text-[#f6aea9]">2022-2026</span>
            <div>
              <div className="font-display text-3xl font-black tracking-[-0.03em] text-ink">
                {awardsCount}
              </div>
              <div className="mt-1 text-xs font-medium text-ink-soft">Awards &amp; Honors</div>
            </div>
          </button>

          <a
            href={pdfUrl}
            download="Satria_Musthofa_Azmi_Portfolio_2026.pdf"
            className={cn(
              'group flex min-h-[144px] flex-col justify-between rounded-2xl border border-[#ea4335]/50 bg-[#c5221f] p-4 text-left text-white transition-transform duration-300 hover:-translate-y-0.5',
              FOCUS_RING
            )}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-medium text-white/95">16:9 Deck</span>
              <Download className="h-4 w-4 text-white" aria-hidden="true" />
            </div>
            <div>
              <div className="font-display text-lg leading-tight font-extrabold tracking-[-0.02em]">
                Portfolio PDF
              </div>
              <div className="mt-1 font-mono text-xs text-white/90">8 pages · 3.1 MB</div>
            </div>
          </a>
        </div>

        {/* Right: Interactive quick-list of 5 flagship dashboards */}
        <div className="flex flex-col justify-between rounded-2xl border border-line-strong bg-[#0d121c]/95 p-5 sm:p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between border-b border-line pb-3.5">
            <div>
              <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-ink">
                Featured Dashboards
              </h3>
              <p className="mt-0.5 text-xs text-ink-muted">
                Click any item to inspect full methodology and live links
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
                    'group flex w-full items-center justify-between gap-4 py-3 text-left transition-colors hover:bg-white/[0.03] sm:px-2 sm:-mx-2 sm:rounded-lg',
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

      {/* 3 Archival Dossier Folders (hover to fan preview sheets, click to jump) */}
      <div className="mt-14 sm:mt-16">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">
            Archival Dossiers
          </h3>
          <span className="font-mono text-xs text-ink-muted">
            Hover to inspect · Click to jump
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* DOSSIER 01: Projects */}
          <button
            type="button"
            onClick={() => onJumpToArchive('projects')}
            className={cn(
              'dossier-folder group relative flex h-[236px] flex-col justify-end overflow-visible rounded-2xl border border-line-strong bg-[#101622] p-5 text-left transition-colors duration-300 hover:border-[#8ab4f8]/60',
              FOCUS_RING
            )}
          >
            {/* Folder tab */}
            <span
              aria-hidden="true"
              className="absolute -top-3.5 left-5 rounded-t-lg border border-b-0 border-line-strong bg-[#161e2e] px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-accent"
            >
              DOSSIER 01
            </span>

            {/* Fanning preview sheets */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-5 top-5 h-[112px]"
            >
              <div className="dossier-sheet-left absolute inset-x-4 top-2 h-24 overflow-hidden rounded-lg border border-white/15 bg-[#192234] shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-3 group-hover:-translate-y-4 group-hover:-rotate-6">
                <Image
                  src="/projects/riceflow.webp"
                  alt=""
                  width={480}
                  height={300}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="dossier-sheet-right absolute inset-x-4 top-2 h-24 overflow-hidden rounded-lg border border-white/15 bg-white shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 group-hover:-translate-y-4 group-hover:rotate-6">
                <Image
                  src="/projects/kompas-terdidik.webp"
                  alt=""
                  width={480}
                  height={300}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="dossier-sheet-center absolute inset-x-2 top-0 h-24 overflow-hidden rounded-lg border border-white/25 bg-white shadow-xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-6 group-hover:scale-[1.03]">
                <Image
                  src="/projects/panenvision.webp"
                  alt=""
                  width={480}
                  height={300}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Front pocket */}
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
          </button>

          {/* DOSSIER 02: Experience & Orgs */}
          <button
            type="button"
            onClick={() => onJumpToSection('experience')}
            className={cn(
              'dossier-folder group relative flex h-[236px] flex-col justify-end overflow-visible rounded-2xl border border-line-strong bg-[#101622] p-5 text-left transition-colors duration-300 hover:border-[#8ab4f8]/60',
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
              <div className="absolute inset-x-5 top-2 h-24 rounded-lg border border-white/15 bg-[#f1f4f9] p-3 text-[#111318] shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-3 group-hover:-translate-y-4 group-hover:-rotate-5">
                <div className="font-mono text-[11px] font-semibold text-[#1967d2]">BEM UNDIP</div>
                <div className="mt-1 text-xs font-bold">Secretary · Kesma</div>
                <div className="mt-0.5 text-[11px] text-[#525866]">50,000+ students</div>
              </div>
              <div className="absolute inset-x-5 top-2 h-24 rounded-lg border border-white/15 bg-[#e8f0fe] p-3 text-[#111318] shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 group-hover:-translate-y-4 group-hover:rotate-5">
                <div className="font-mono text-[11px] font-semibold text-[#b3261e]">TEACHING</div>
                <div className="mt-1 text-xs font-bold">Assistant Lecturer</div>
                <div className="mt-0.5 text-[11px] text-[#525866]">90+ students · 2 labs</div>
              </div>
              <div className="absolute inset-x-2 top-0 h-24 rounded-lg border border-white/25 bg-white p-3.5 text-[#111318] shadow-xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-6 group-hover:scale-[1.03]">
                <div className="flex items-center justify-between font-mono text-[11px] font-semibold text-[#1967d2]">
                  <span>SC-SCSI UNDIP</span>
                  <span>2026</span>
                </div>
                <div className="mt-1 font-display text-sm font-extrabold">
                  8 Client Data Projects
                </div>
                <div className="mt-0.5 text-[11px] text-[#525866]">
                  Panel data, SEM-PLS, MRA, path analysis
                </div>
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
          </button>

          {/* DOSSIER 03: Awards */}
          <button
            type="button"
            onClick={() => onJumpToArchive('awards')}
            className={cn(
              'dossier-folder group relative flex h-[236px] flex-col justify-end overflow-visible rounded-2xl border border-line-strong bg-[#101622] p-5 text-left transition-colors duration-300 hover:border-[#f28b82]/60',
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
              <div className="absolute inset-x-5 top-2 h-24 overflow-hidden rounded-lg border border-white/15 bg-white shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-3 group-hover:-translate-y-4 group-hover:-rotate-5">
                <Image
                  src="/projects/roots-to-clarity.webp"
                  alt=""
                  width={480}
                  height={300}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="absolute inset-x-5 top-2 h-24 rounded-lg border border-white/15 bg-[#fce8e6] p-3 text-[#111318] shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 group-hover:-translate-y-4 group-hover:rotate-5">
                <div className="font-mono text-[11px] font-semibold text-[#b3261e]">SATRIA DATA</div>
                <div className="mt-1 text-xs font-bold">Ranked 30th Nationwide</div>
                <div className="mt-0.5 text-[11px] text-[#525866]">Big Data Challenge 2026</div>
              </div>
              <div className="absolute inset-x-2 top-0 h-24 rounded-lg border border-white/25 bg-white p-3.5 text-[#111318] shadow-xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-6 group-hover:scale-[1.03]">
                <div className="flex items-center justify-between font-mono text-[11px] font-semibold text-[#b3261e]">
                  <span>BAKTICHAMPIONS</span>
                  <span>2026</span>
                </div>
                <div className="mt-1 font-display text-sm font-extrabold">
                  National Summit Best Performer
                </div>
                <div className="mt-0.5 text-[11px] text-[#525866]">
                  Beasiswa BaktiBCA · Undip Delegate
                </div>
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
                <FolderOpen className="h-4 w-4 text-ink-muted transition-colors group-hover:text-accent-red" aria-hidden="true" />
              </div>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}

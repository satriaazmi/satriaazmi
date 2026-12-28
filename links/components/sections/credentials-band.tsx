'use client';

import React from 'react';
import Image from 'next/image';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Camera } from 'lucide-react';
import type {
  EducationEntry,
  ExperienceEntry,
  OrgGroup,
  VolunteerEntry,
} from '@/lib/portfolio-data';
import { cn } from '@/lib/utils';

interface CredentialsBandProps {
  education: EducationEntry[];
  experience: ExperienceEntry[];
  organizations: OrgGroup[];
  volunteer: VolunteerEntry[];
  activeTab: 'organizations' | 'volunteer';
  onTabChange: (tab: 'organizations' | 'volunteer') => void;
}

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';
const TAB_SPRING = { type: 'spring', stiffness: 380, damping: 32, mass: 0.78 } as const;
const FLUID_EASE = [0.16, 1, 0.3, 1] as const;

function DarkPhotoFrame({
  photoSrc,
  slotFilename,
  label,
  tone = 'blue',
  className,
}: {
  photoSrc?: string;
  slotFilename?: string;
  label: string;
  tone?: 'blue' | 'red';
  className?: string;
}) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-white/12',
        tone === 'red'
          ? 'bg-gradient-to-br from-[#231015] via-[#130d15] to-[#0b0e17]'
          : 'bg-gradient-to-br from-[#0e1d36] via-[#0d1424] to-[#0b0e17]',
        className
      )}
    >
      {photoSrc ? (
        <Image
          src={photoSrc}
          alt={label}
          width={960}
          height={720}
          sizes="(min-width: 1024px) 340px, 90vw"
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
      ) : (
        <div className="flex h-full w-full flex-col justify-between p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-semibold tracking-[0.04em]',
                tone === 'red'
                  ? 'border-[#f28b82]/35 bg-[#d93025]/15 text-[#f6aea9]'
                  : 'border-[#8ab4f8]/35 bg-[#1a73e8]/15 text-[#93c5fd]'
              )}
            >
              <Camera className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Photo Slot</span>
            </span>
          </div>
          <div className="mt-2">
            <div className="truncate font-display text-xs font-bold text-ink">{label}</div>
            {slotFilename && (
              <div className="mt-0.5 truncate text-[11px] text-ink-muted">{slotFilename}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function CredentialsBand({
  education,
  experience,
  organizations,
  volunteer,
  activeTab,
  onTabChange,
}: CredentialsBandProps) {
  const reduceMotion = useReducedMotion();
  const featuredVolunteer = volunteer.find((v) => v.featured);
  const otherVolunteer = volunteer.filter((v) => !v.featured);

  return (
    <div className="space-y-16 pb-10 sm:space-y-20 sm:pb-16">
      {/* Row 1: Equal-height 2-column Education (2 tall cards) + Experience (3 cards) */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-8">
        {/* Education (left 5 cols, stretched flush with Experience) */}
        <section
          id="education"
          aria-labelledby="education-heading"
          className="flex scroll-mt-24 flex-col lg:col-span-5"
        >
          <motion.header
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 0.5, ease: FLUID_EASE }}
            className="mb-6 flex items-baseline justify-between border-b border-line-strong pb-3"
          >
            <h2
              id="education-heading"
              className="font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-[1.85rem]"
            >
              Education
            </h2>
            <span className="text-xs font-medium text-ink-muted">n = {education.length}</span>
          </motion.header>

          <ol className="grid flex-1 grid-cols-1 gap-4 lg:grid-rows-2">
            {education.map((entry, idx) => {
              const numericVal = parseFloat(entry.score.value);
              const numericScale = parseFloat(entry.score.scale.replace(/[^0-9.]/g, '')) || 100;
              const pct = Math.min(100, Math.max(0, Math.round((numericVal / numericScale) * 100)));

              return (
                <motion.li
                  key={entry.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.06, ease: FLUID_EASE }}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-[#0e131e]/95 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong sm:p-6"
                >
                  <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-[172px_1fr] sm:items-center">
                    <DarkPhotoFrame
                      photoSrc={entry.photoSrc}
                      slotFilename={entry.slotFilename}
                      label={entry.school}
                      tone={idx === 0 ? 'blue' : 'red'}
                      className="aspect-[4/3] w-full"
                    />

                    <div className="flex min-w-0 flex-col justify-center">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xs font-bold text-accent-red">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <h3 className="font-display text-lg leading-snug font-bold text-ink">
                            {entry.school}
                          </h3>
                        </div>
                      </div>

                      <p className="mt-1 text-sm text-ink-soft">{entry.program}</p>

                      <div className="mt-3.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <span className="font-display text-3xl leading-none font-black tracking-[-0.035em] text-accent">
                          {entry.score.value}
                        </span>
                        <span className="text-xs text-ink-muted">
                          {entry.score.scale} · {entry.score.label}
                        </span>
                      </div>

                      <div
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10"
                      >
                        <div
                          className={cn(
                            'h-full rounded-full',
                            idx === 0 ? 'bg-[#4285f4]' : 'bg-[#ea4335]'
                          )}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-xs">
                    <span className="text-ink-soft">{entry.notes.join(' ')}</span>
                    <span className="shrink-0 font-medium text-ink-muted">
                      {entry.start} - {entry.end}
                    </span>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </section>

        {/* Experience (right 7 cols) */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="flex scroll-mt-24 flex-col lg:col-span-7"
        >
          <motion.header
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 0.5, ease: FLUID_EASE }}
            className="mb-6 flex items-baseline justify-between border-b border-line-strong pb-3"
          >
            <h2
              id="experience-heading"
              className="font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-[1.85rem]"
            >
              Experience
            </h2>
            <span className="text-xs font-medium text-ink-muted">n = {experience.length}</span>
          </motion.header>

          <ol className="space-y-4">
            {experience.map((entry, idx) => (
              <motion.li
                key={entry.id}
                initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: FLUID_EASE }}
                className="group overflow-hidden rounded-2xl border border-line bg-[#0e131e]/95 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong sm:p-5"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-[144px_1fr] sm:items-start">
                  <DarkPhotoFrame
                    photoSrc={entry.photoSrc}
                    slotFilename={entry.slotFilename}
                    label={entry.role.split(',')[0]}
                    tone={idx === 0 ? 'blue' : 'red'}
                    className="aspect-[4/3] w-full"
                  />

                  <div className="min-w-0">
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs font-bold text-accent">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3 className="font-display text-base font-bold text-ink">{entry.role}</h3>
                      </div>
                      <span className="shrink-0 text-xs font-medium text-ink-muted">
                        {entry.start} - {entry.end}
                      </span>
                    </div>

                    <p className="mt-1 text-xs font-medium text-ink-soft">{entry.org}</p>

                    <ul className="mt-2 space-y-1 text-sm leading-relaxed text-ink-muted">
                      {entry.summary.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>

                    {entry.links && entry.links.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-3">
                        {entry.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(
                              'inline-flex items-center gap-1 text-xs font-semibold text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-ink',
                              FOCUS_RING
                            )}
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </section>
      </div>

      {/* Row 2: Tabbed Organizations & Volunteer Switcher with visual photo headers */}
      <motion.section
        id="organizations"
        aria-labelledby="orgs-volunteer-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.14 }}
        transition={{ duration: 0.55, ease: FLUID_EASE }}
        className="scroll-mt-24 rounded-3xl border border-line-strong bg-[#0c1019]/95 p-5 sm:p-8"
      >
        <span id="volunteer" className="scroll-mt-24" aria-hidden="true" />

        <div className="mb-6 flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2
              id="orgs-volunteer-heading"
              className="font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-[1.85rem]"
            >
              Leadership &amp; Community
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Campus governance, statistical consulting, and social impact programs
            </p>
          </div>

          <LayoutGroup id="credentials-switcher">
            <div
              role="tablist"
              aria-label="Organizations and volunteer records"
              className="inline-flex self-start rounded-full border border-line-strong bg-[#080a0f] p-1"
            >
              {(
                [
                  { id: 'organizations', label: `Organizations (${organizations.length})` },
                  { id: 'volunteer', label: `Volunteer (${volunteer.length})` },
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
                      'relative inline-flex min-h-[40px] items-center rounded-full px-4 text-xs font-semibold transition-colors',
                      selected ? 'text-white' : 'text-ink-muted hover:text-ink',
                      FOCUS_RING
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="cred-tab-pill"
                        aria-hidden="true"
                        transition={reduceMotion ? { duration: 0 } : TAB_SPRING}
                        className="absolute inset-0 rounded-full bg-[#1a73e8]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {activeTab === 'organizations' ? (
            <motion.div
              key="organizations"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: FLUID_EASE }}
              className="grid grid-cols-1 gap-5 lg:grid-cols-3"
            >
              {organizations.map((group, idx) => (
                <div
                  key={group.id}
                  className="group flex flex-col rounded-2xl border border-line bg-[#111623] p-5 transition-colors hover:border-line-strong"
                >
                  <DarkPhotoFrame
                    photoSrc={group.photoSrc}
                    slotFilename={group.slotFilename}
                    label={group.name}
                    tone={idx === 1 ? 'red' : 'blue'}
                    className="mb-4 aspect-[4/3] w-full"
                  />

                  <div className="mb-3 border-b border-line pb-3">
                    <h3 className="font-display text-base font-bold text-ink">{group.name}</h3>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {group.place} · {group.span}
                    </p>
                  </div>

                  <ol className="space-y-4">
                    {group.roles.map((role) => (
                      <li key={`${group.id}-${role.title}`}>
                        <div className="text-sm font-semibold text-ink">{role.title}</div>
                        <div className="mt-0.5 text-xs font-medium text-accent">
                          {role.start} - {role.end}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                          {role.summary}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="volunteer"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: FLUID_EASE }}
              className="space-y-6"
            >
              {featuredVolunteer && (
                <div className="group grid grid-cols-1 gap-5 rounded-2xl border border-[#8ab4f8]/30 bg-[#101c31] p-5 sm:p-6 lg:grid-cols-[260px_1fr] lg:items-center">
                  <DarkPhotoFrame
                    photoSrc={featuredVolunteer.photoSrc}
                    slotFilename={featuredVolunteer.slotFilename}
                    label="BaktiChampions Movement"
                    tone="red"
                    className="aspect-[4/3] w-full"
                  />

                  <div>
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <div>
                        <h3 className="font-display text-lg font-bold text-ink">
                          {featuredVolunteer.event}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-accent">
                          {featuredVolunteer.role} · {featuredVolunteer.org}
                        </p>
                      </div>
                      <span className="text-xs font-medium text-ink-soft">
                        {featuredVolunteer.start} - {featuredVolunteer.end}
                      </span>
                    </div>
                    <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm leading-relaxed text-ink-soft sm:grid-cols-2">
                      {featuredVolunteer.summary.map((line) => (
                        <li key={line} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-red" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {otherVolunteer.map((entry) => (
                  <li
                    key={entry.id}
                    className="rounded-xl border border-line bg-[#111623] p-4 transition-colors hover:border-line-strong"
                  >
                    <div className="text-xs text-ink-muted">
                      {entry.start} - {entry.end}
                    </div>
                    <h4 className="mt-1.5 font-display text-sm font-bold text-ink">
                      {entry.event}
                    </h4>
                    <div className="mt-0.5 text-xs font-medium text-accent">{entry.role}</div>
                    {entry.summary[0] && (
                      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                        {entry.summary[0]}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>
    </div>
  );
}

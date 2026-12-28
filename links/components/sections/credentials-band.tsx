'use client';

import React from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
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
      {/* Row 1: Asymmetric 2-column Education + Experience with staggered fluid reveals */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Education (left 5 cols) */}
        <section
          id="education"
          aria-labelledby="education-heading"
          className="scroll-mt-24 lg:col-span-5"
        >
          <motion.header
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, ease: FLUID_EASE }}
            className="mb-6 flex items-baseline justify-between border-b border-line-strong pb-3"
          >
            <h2
              id="education-heading"
              className="font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-[1.85rem]"
            >
              Education
            </h2>
            <span className="font-mono text-xs text-ink-muted">n = {education.length}</span>
          </motion.header>

          <ol className="space-y-4">
            {education.map((entry, idx) => (
              <motion.li
                key={entry.id}
                initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: FLUID_EASE }}
                className="rounded-2xl border border-line bg-[#0e131e]/95 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-semibold text-accent-red">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-base font-bold text-ink">{entry.school}</h3>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-ink-muted">
                    {entry.start.split(' ').pop()} - {entry.end.split(' ').pop()}
                  </span>
                </div>

                <p className="mt-1.5 pl-7 text-sm text-ink-soft">{entry.program}</p>

                <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 pl-7">
                  <span className="font-display text-2xl font-black tracking-[-0.03em] text-accent">
                    {entry.score.value}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {entry.score.scale} · {entry.score.label}
                  </span>
                </div>

                {entry.notes.length > 0 && (
                  <p className="mt-2.5 pl-7 text-xs leading-relaxed text-ink-muted">
                    {entry.notes.join(' ')}
                  </p>
                )}
              </motion.li>
            ))}
          </ol>
        </section>

        {/* Experience (right 7 cols) */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="scroll-mt-24 lg:col-span-7"
        >
          <motion.header
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, ease: FLUID_EASE }}
            className="mb-6 flex items-baseline justify-between border-b border-line-strong pb-3"
          >
            <h2
              id="experience-heading"
              className="font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-[1.85rem]"
            >
              Experience
            </h2>
            <span className="font-mono text-xs text-ink-muted">n = {experience.length}</span>
          </motion.header>

          <ol className="space-y-4">
            {experience.map((entry, idx) => (
              <motion.li
                key={entry.id}
                initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: FLUID_EASE }}
                className="rounded-2xl border border-line bg-[#0e131e]/95 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-semibold text-accent">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-base font-bold text-ink">{entry.role}</h3>
                  </div>
                  <span className="pl-7 font-mono text-xs text-ink-muted sm:pl-0">
                    {entry.start} - {entry.end}
                  </span>
                </div>

                <p className="mt-1 pl-7 text-xs font-medium text-ink-soft">{entry.org}</p>

                <ul className="mt-2.5 space-y-1 pl-7 text-sm leading-relaxed text-ink-muted">
                  {entry.summary.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>

                {entry.links && entry.links.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-3 pl-7">
                    {entry.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          'inline-flex items-center gap-1 font-mono text-xs font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-ink',
                          FOCUS_RING
                        )}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </motion.li>
            ))}
          </ol>
        </section>
      </div>

      {/* Row 2: Tabbed Organizations & Volunteer Switcher with AnimatePresence */}
      <motion.section
        id="organizations"
        aria-labelledby="orgs-volunteer-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: FLUID_EASE }}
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
                      'relative inline-flex min-h-[40px] items-center rounded-full px-4 font-mono text-xs font-medium transition-colors',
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
              {organizations.map((group) => (
                <div
                  key={group.id}
                  className="flex flex-col rounded-2xl border border-line bg-[#111623] p-5 transition-colors hover:border-line-strong"
                >
                  <div className="mb-3 border-b border-line pb-3">
                    <h3 className="font-display text-base font-bold text-ink">{group.name}</h3>
                    <p className="mt-0.5 font-mono text-xs text-ink-muted">
                      {group.place} · {group.span}
                    </p>
                  </div>

                  <ol className="space-y-4">
                    {group.roles.map((role) => (
                      <li key={`${group.id}-${role.title}`}>
                        <div className="text-sm font-semibold text-ink">{role.title}</div>
                        <div className="mt-0.5 font-mono text-xs text-accent">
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
                <div className="rounded-2xl border border-[#8ab4f8]/30 bg-[#101c31] p-5 sm:p-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink">
                        {featuredVolunteer.event}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-accent">
                        {featuredVolunteer.role} · {featuredVolunteer.org}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-ink-soft">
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
              )}

              <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {otherVolunteer.map((entry) => (
                  <li
                    key={entry.id}
                    className="rounded-xl border border-line bg-[#111623] p-4 transition-colors hover:border-line-strong"
                  >
                    <div className="font-mono text-xs text-ink-muted">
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

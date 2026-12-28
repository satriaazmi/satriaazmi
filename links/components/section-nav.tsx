'use client';

import React, { useEffect, useRef, useState } from 'react';
import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface NavItem {
  id: string;
  label: string;
}

interface SectionNavProps {
  items: NavItem[];
  /** Controls the smooth delayed reveal after the dark slide-up transition settles. */
  visible: boolean;
  /** Syncs active indicator when tab-based sections switch between Projects/Awards or Orgs/Volunteer. */
  activeArchiveTab: 'projects' | 'awards';
  activeCredentialTab: 'organizations' | 'volunteer';
  onNavigateSection?: (id: string) => void;
}

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const EASE = [0.16, 1, 0.3, 1] as const;
const INDICATOR_SPRING = { type: 'spring', stiffness: 360, damping: 32, mass: 0.78 } as const;

const OBSERVED_SECTION_IDS = [
  'education',
  'experience',
  'organizations',
  'projects',
  'skills',
  'contact',
] as const;

/**
 * Sticky dark portfolio navbar synced with the landing hero's 7-link layout.
 * Active highlight uses crisp bold white text and a gliding Google Red dot.
 */
export function SectionNav({
  items,
  visible,
  activeArchiveTab,
  activeCredentialTab,
  onNavigateSection,
}: SectionNavProps) {
  const [observedId, setObservedId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const targets = OBSERVED_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setObservedId(entry.target.id);
        }
      },
      { rootMargin: '-32% 0px -56% 0px' }
    );
    targets.forEach((el) => observer.observe(el));

    const syncEdges = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) setObservedId('contact');
    };
    window.addEventListener('scroll', syncEdges, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', syncEdges);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  if (items.length === 0) return null;

  // Map container section IDs onto the active tab ID so navbar highlight always reflects the live tab
  const activeId =
    observedId === 'projects'
      ? activeArchiveTab
      : observedId === 'organizations'
        ? activeCredentialTab
        : observedId;

  const navCore = items.filter((item) => item.id !== 'contact');
  const splitAt = Math.ceil(navCore.length / 2);
  const leftLinks = navCore.slice(0, splitAt);
  const rightLinks = navCore.slice(splitAt);
  const activeLabel = items.find((i) => i.id === activeId)?.label ?? 'Projects';
  const showBar = reduceMotion ? true : visible;
  const indicatorTransition = reduceMotion ? { duration: 0 } : INDICATOR_SPRING;

  const handleNavClick = (id: string) => {
    onNavigateSection?.(id);
    setObservedId(
      id === 'awards' ? 'projects' : id === 'volunteer' ? 'organizations' : id
    );
  };

  const renderDesktopLink = (item: NavItem) => {
    const current = item.id === activeId;
    return (
      <li key={item.id} className="relative">
        <a
          href={`#${item.id}`}
          aria-current={current ? 'location' : undefined}
          onClick={() => handleNavClick(item.id)}
          className={cn(
            'nav-roll-link relative inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 text-[12px] tracking-[0.06em] uppercase transition-colors duration-300 xl:px-3.5 xl:text-[12.5px]',
            current ? 'font-bold text-ink' : 'font-medium text-ink-muted hover:text-ink',
            FOCUS_RING
          )}
        >
          {current && (
            <motion.span
              layoutId="portfolio-nav-dot"
              aria-hidden="true"
              transition={indicatorTransition}
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-red"
            />
          )}
          <span className="inline-grid">
            <span
              aria-hidden="true"
              className="invisible col-start-1 row-start-1 font-bold select-none"
            >
              {item.label}
            </span>
            <span className="nav-roll col-start-1 row-start-1">
              <span>{item.label}</span>
              <span aria-hidden="true">{item.label}</span>
            </span>
          </span>
        </a>
      </li>
    );
  };

  return (
    <motion.div
      initial={false}
      animate={
        showBar
          ? { opacity: 1, y: 0, pointerEvents: 'auto' as const }
          : { opacity: 0, y: -14, pointerEvents: 'none' as const }
      }
      transition={reduceMotion ? { duration: 0 } : { duration: 0.55, ease: EASE }}
      className="sticky top-0 z-40 w-full border-b border-line bg-[#080a0f]/95 backdrop-blur-md"
    >
      <LayoutGroup id="portfolio-nav">
        <nav
          aria-label="Portfolio sections"
          className="relative mx-auto grid w-full max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-3 sm:px-6 lg:h-[82px] lg:px-10 lg:py-0"
        >
          <span
            aria-hidden="true"
            className="scroll-progress pointer-events-none absolute inset-x-4 bottom-0 h-[2px] rounded-full sm:inset-x-6 lg:inset-x-10"
            style={{ background: 'linear-gradient(90deg, #4285f4 0%, #ea4335 100%)' }}
          />

          {/* Mobile/Tablet: section selector on left */}
          <div ref={menuRef} className="relative justify-self-start lg:hidden">
            <button
              ref={buttonRef}
              type="button"
              aria-expanded={open}
              aria-controls="section-menu"
              onClick={() => setOpen((v) => !v)}
              className={cn(
                'inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line-strong bg-[#0b0e15] px-3.5 text-xs font-medium tracking-[0.06em] text-ink uppercase',
                FOCUS_RING
              )}
            >
              <span>{activeLabel}</span>
              <ChevronDown
                className={cn('h-3.5 w-3.5 transition-transform', open && 'rotate-180')}
                aria-hidden="true"
              />
            </button>

            {open && (
              <ul
                id="section-menu"
                className="menu-pop absolute left-0 top-[calc(100%+0.6rem)] z-50 min-w-[14rem] rounded-2xl border border-line-strong bg-[#0b0e15] p-1.5 shadow-[0_20px_48px_-16px_rgba(0,0,0,0.95)]"
              >
                {items.map((item) => {
                  const current = item.id === activeId;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        aria-current={current ? 'location' : undefined}
                        onClick={() => {
                          handleNavClick(item.id);
                          setOpen(false);
                        }}
                        className={cn(
                          'flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm transition-colors',
                          current
                            ? 'bg-white/[0.08] font-bold text-ink'
                            : 'text-ink-muted hover:bg-line hover:text-ink',
                          FOCUS_RING
                        )}
                      >
                        {item.label}
                        {current && (
                          <span className="font-mono text-[11px] text-accent-red">here</span>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Desktop: left link group mirroring the hero navbar */}
          <ul className="hidden items-center justify-end gap-1 justify-self-end pr-4 lg:flex xl:gap-2 xl:pr-8">
            {leftLinks.map(renderDesktopLink)}
          </ul>

          {/* Center wordmark identical to the landing hero */}
          <a
            href="#top"
            aria-label="Back to top, 'Azmi"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
              if (window.location.hash) {
                window.history.replaceState(
                  null,
                  '',
                  window.location.pathname + window.location.search
                );
              }
            }}
            className={cn(
              'justify-self-center font-display text-[24px] leading-none font-black tracking-[-0.045em] text-accent uppercase transition-opacity hover:opacity-85 sm:text-[28px]',
              FOCUS_RING
            )}
          >
            &apos;AZMI
          </a>

          {/* Desktop: right link group + Contact CTA */}
          <div className="flex items-center justify-end gap-3 justify-self-end lg:w-full lg:justify-between lg:pl-4 xl:pl-8">
            <ul className="hidden items-center gap-1 lg:flex xl:gap-2">
              {rightLinks.map(renderDesktopLink)}
            </ul>

            <a
              href="#contact"
              aria-label="Contact"
              onClick={() => handleNavClick('contact')}
              className="dark-cta shrink-0 max-sm:gap-0 max-sm:p-1"
            >
              <span className="max-sm:sr-only">Contact</span>
              <span aria-hidden="true" className="dark-cta-mark">
                <ArrowUpRight className="dark-cta-arrow dark-cta-arrow-out" strokeWidth={2} />
                <ArrowUpRight className="dark-cta-arrow dark-cta-arrow-in" strokeWidth={2} />
              </span>
            </a>
          </div>
        </nav>
      </LayoutGroup>
    </motion.div>
  );
}

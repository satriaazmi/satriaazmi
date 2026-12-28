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

const EASE = [0.16, 1, 0.3, 1] as const;
const INDICATOR_SPRING = { type: 'spring', stiffness: 360, damping: 32, mass: 0.78 } as const;

/**
 * Floating Liquid-Glass pill navigation that adapts between dark smoked glass
 * over Zone 1 (#080a0f) and bright frosted glass over Zone 2 & 3 (#ffffff / #f8fafc),
 * advancing strictly monotonically left-to-right on scroll:
 * Education -> Experience -> Organizations/Volunteer -> Projects -> Awards -> Skills.
 */
export function SectionNav({
  items,
  visible,
  activeArchiveTab,
  activeCredentialTab,
  onNavigateSection,
}: SectionNavProps) {
  const [observedId, setObservedId] = useState<string>('education');
  const [overLightSurface, setOverLightSurface] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const syncScrollState = () => {
      const lightZone = document.getElementById('portfolio-content');
      if (lightZone) {
        const rect = lightZone.getBoundingClientRect();
        setOverLightSurface(rect.top <= 72);
      }

      const probeY = window.scrollY + window.innerHeight * 0.36;
      const eduEl = document.getElementById('education');
      const expEl = document.getElementById('experience');
      const orgEl = document.getElementById('organizations');
      const projEl = document.getElementById('projects');
      const skillsEl = document.getElementById('skills');

      const getTop = (el: HTMLElement | null) =>
        el ? el.getBoundingClientRect().top + window.scrollY : Infinity;

      const eduTop = getTop(eduEl);
      const expTop = getTop(expEl);
      const orgTop = getTop(orgEl);
      const projTop = getTop(projEl);
      const skillsTop = getTop(skillsEl);

      // On desktop, Education and Experience sit side-by-side in the same row.
      // Split that row smoothly at its midpoint so scrolling advances Education -> Experience cleanly.
      const isSideBySide =
        eduEl && expEl && Math.abs(eduTop - expTop) < 40;
      const expThreshold = isSideBySide
        ? eduTop + Math.max(160, (expEl.offsetHeight || 420) * 0.42)
        : expTop;

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

      if (atBottom || probeY >= skillsTop - 120) {
        setObservedId('skills');
      } else if (probeY >= projTop) {
        setObservedId('projects');
      } else if (probeY >= orgTop) {
        setObservedId('organizations');
      } else if (probeY >= expThreshold) {
        setObservedId('experience');
      } else {
        setObservedId('education');
      }
    };

    syncScrollState();
    window.addEventListener('scroll', syncScrollState, { passive: true });
    window.addEventListener('resize', syncScrollState);

    return () => {
      window.removeEventListener('scroll', syncScrollState);
      window.removeEventListener('resize', syncScrollState);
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
  const activeLabel = items.find((i) => i.id === activeId)?.label ?? 'Education';
  const showBar = reduceMotion ? true : visible;
  const indicatorTransition = reduceMotion ? { duration: 0 } : INDICATOR_SPRING;

  const focusRing = overLightSurface
    ? 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8]'
    : 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

  const handleNavClick = (id: string) => {
    onNavigateSection?.(id);
    if (id === 'awards') setObservedId('projects');
    else if (id === 'volunteer') setObservedId('organizations');
    else if (id === 'contact') setObservedId('skills');
    else setObservedId(id);
  };

  const renderDesktopLink = (item: NavItem) => {
    const current = item.id === activeId;
    const linkTone = overLightSurface
      ? current
        ? 'font-bold text-[#111318]'
        : 'font-medium text-[#525866] hover:text-[#111318]'
      : current
        ? 'font-bold text-white'
        : 'font-medium text-white/70 hover:text-white';

    return (
      <li key={item.id} className="relative">
        <a
          href={`#${item.id}`}
          aria-current={current ? 'location' : undefined}
          onClick={() => handleNavClick(item.id)}
          className={cn(
            'nav-roll-link relative inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-2.5 text-[11.5px] tracking-[0.06em] uppercase transition-colors duration-300 xl:px-3 xl:text-[12px]',
            linkTone,
            focusRing
          )}
        >
          {current && (
            <motion.span
              layoutId="portfolio-nav-dot"
              aria-hidden="true"
              transition={indicatorTransition}
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ea4335]"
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
          : { opacity: 0, y: -22, pointerEvents: 'none' as const }
      }
      transition={reduceMotion ? { duration: 0 } : { duration: 0.55, ease: EASE }}
      className="pointer-events-none fixed inset-x-0 top-3.5 z-50 flex justify-center px-3 sm:top-4 sm:px-5"
    >
      <LayoutGroup id="portfolio-nav">
        <nav
          aria-label="Portfolio sections"
          className={cn(
            'pointer-events-auto relative flex w-full max-w-[1160px] items-center justify-between gap-2 rounded-full px-3 py-1.5 backdrop-blur-2xl backdrop-saturate-150 transition-all duration-500 sm:px-4 lg:grid lg:w-auto lg:grid-cols-[1fr_auto_1fr] lg:gap-4 lg:px-5 lg:py-2',
            overLightSurface
              ? 'border border-[#111318]/12 bg-white/62 text-[#111318] shadow-[0_14px_38px_-14px_rgba(17,19,24,0.18),inset_0_1px_0_rgba(255,255,255,0.92)]'
              : 'border border-white/18 bg-[#0c111d]/52 text-white shadow-[0_16px_42px_-14px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.22)]'
          )}
        >
          {/* Mobile/Tablet: section selector pill */}
          <div ref={menuRef} className="relative justify-self-start lg:hidden">
            <button
              ref={buttonRef}
              type="button"
              aria-expanded={open}
              aria-controls="section-menu"
              onClick={() => setOpen((v) => !v)}
              className={cn(
                'inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold tracking-[0.06em] uppercase transition-colors',
                overLightSurface
                  ? 'border-[#111318]/15 bg-white/75 text-[#111318]'
                  : 'border-white/20 bg-white/10 text-white',
                focusRing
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
                className={cn(
                  'menu-pop absolute left-0 top-[calc(100%+0.65rem)] z-50 min-w-[14rem] rounded-2xl border p-1.5 backdrop-blur-2xl',
                  overLightSurface
                    ? 'border-[#111318]/15 bg-white/92 shadow-[0_20px_48px_-16px_rgba(17,19,24,0.25)]'
                    : 'border-white/20 bg-[#0b0e15]/94 shadow-[0_20px_48px_-16px_rgba(0,0,0,0.92)]'
                )}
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
                          'flex min-h-[44px] items-center justify-between rounded-xl px-3 text-sm transition-colors',
                          overLightSurface
                            ? current
                              ? 'bg-[#111318]/8 font-bold text-[#111318]'
                              : 'text-[#525866] hover:bg-[#111318]/5 hover:text-[#111318]'
                            : current
                              ? 'bg-white/12 font-bold text-white'
                              : 'text-white/75 hover:bg-white/8 hover:text-white',
                          focusRing
                        )}
                      >
                        {item.label}
                        {current && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#ea4335]" aria-hidden="true" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Desktop: left link group */}
          <ul className="hidden items-center justify-end gap-0.5 justify-self-end pr-2 lg:flex xl:gap-1 xl:pr-4">
            {leftLinks.map(renderDesktopLink)}
          </ul>

          {/* Center wordmark */}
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
              'justify-self-center font-display text-[20px] leading-none font-black tracking-[-0.045em] uppercase transition-colors duration-300 sm:text-[23px]',
              overLightSurface
                ? 'text-[#1a73e8] hover:text-[#1557b0]'
                : 'text-[#8ab4f8] hover:text-white',
              focusRing
            )}
          >
            &apos;AZMI
          </a>

          {/* Desktop: right link group + adaptive red-disc Contact pill */}
          <div className="flex items-center justify-end gap-2 justify-self-end lg:pl-2 xl:gap-3 xl:pl-4">
            <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1">
              {rightLinks.map(renderDesktopLink)}
            </ul>

            <a
              href="#contact"
              aria-label="Contact"
              onClick={() => handleNavClick('contact')}
              className={cn(
                'group inline-flex h-[38px] shrink-0 items-center gap-2.5 rounded-full border pl-3.5 pr-1 text-[11px] font-semibold tracking-[0.07em] uppercase transition-colors duration-300 max-sm:w-[38px] max-sm:justify-center max-sm:gap-0 max-sm:p-0',
                overLightSurface
                  ? 'border-[#111318]/20 bg-white/80 text-[#111318] hover:border-[#111318]'
                  : 'border-white/25 bg-white/10 text-white hover:border-white/60',
                focusRing
              )}
            >
              <span className="max-sm:sr-only">Contact</span>
              <span
                aria-hidden="true"
                className="inline-flex h-[28px] w-[28px] items-center justify-center rounded-full bg-[#ea4335] text-white transition-transform duration-300 group-hover:scale-105"
              >
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
              </span>
            </a>
          </div>
        </nav>
      </LayoutGroup>
    </motion.div>
  );
}

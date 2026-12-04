'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface NavItem {
  id: string;
  label: string;
}

interface SectionNavProps {
  items: NavItem[];
}

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

/**
 * Sticky section index inside the dark portfolio panel.
 * No theme toggle: the landing hero is fixed white and the scrolled body is fixed dark.
 */
export function SectionNav({ items }: SectionNavProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const targets = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: '-38% 0px -56% 0px' }
    );
    targets.forEach((el) => observer.observe(el));

    const syncEdges = () => {
      if (window.scrollY < targets[0].offsetTop - window.innerHeight * 0.45) {
        setActiveId(null);
        return;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) setActiveId(targets[targets.length - 1].id);
    };
    window.addEventListener('scroll', syncEdges, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', syncEdges);
    };
  }, [items]);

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

  const activeLabel = items.find((i) => i.id === activeId)?.label ?? 'Projects';

  return (
    <div className="sticky top-3 z-40 mb-6 sm:mb-8">
      <nav
        aria-label="Portfolio sections"
        className="relative flex items-center gap-2 overflow-visible rounded-2xl border border-line-strong bg-[#0b0e15]/98 p-1.5 pl-3 shadow-[0_12px_32px_-18px_rgba(0,0,0,0.85)]"
      >
        {/* Reading progress rule bridging Google Blue and Google Red */}
        <span
          aria-hidden="true"
          className="scroll-progress pointer-events-none absolute inset-x-3 bottom-0 h-[2px] rounded-full"
          style={{ background: 'linear-gradient(90deg, #4285f4 0%, #ea4335 100%)' }}
        />

        <a
          href="#top"
          className={cn(
            'mr-1 hidden min-h-[40px] shrink-0 items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.14em] text-ink uppercase md:inline-flex',
            FOCUS_RING
          )}
        >
          <span className="text-accent">SATRIA</span>
          <span className="text-accent-red">/</span>
          <span>AZMI</span>
        </a>

        {/* lg and up: inline section index */}
        <ul className="hidden flex-1 items-center justify-center gap-0.5 lg:flex">
          {items.map((item) => {
            const current = item.id === activeId;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={current ? 'location' : undefined}
                  className={cn(
                    'relative inline-flex min-h-[40px] items-center rounded-lg px-2.5 text-[13px] transition-colors',
                    current ? 'font-semibold text-ink' : 'text-ink-soft hover:text-ink',
                    FOCUS_RING
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-2.5 bottom-1 h-[2px] rounded-full bg-accent transition-opacity',
                      current ? 'opacity-100' : 'opacity-0'
                    )}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* below lg: section dropdown */}
        <div ref={menuRef} className="relative flex-1 lg:hidden">
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls="section-menu"
            onClick={() => setOpen((v) => !v)}
            className={cn(
              'inline-flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl px-2 text-sm text-ink md:w-auto md:justify-start',
              FOCUS_RING
            )}
          >
            <span>
              <span className="font-mono text-xs text-ink-muted">Go to </span>
              <span className="font-semibold">{activeLabel}</span>
            </span>
            <ChevronDown
              className={cn('h-4 w-4 transition-transform', open && 'rotate-180')}
              aria-hidden="true"
            />
          </button>

          {open && (
            <ul
              id="section-menu"
              className="menu-pop absolute left-0 right-0 top-[calc(100%+0.6rem)] z-50 rounded-2xl border border-line-strong bg-[#0b0e15] p-1.5 shadow-[0_20px_48px_-16px_rgba(0,0,0,0.95)] md:right-auto md:min-w-[15rem]"
            >
              {items.map((item) => {
                const current = item.id === activeId;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={current ? 'location' : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm',
                        current
                          ? 'font-semibold text-ink'
                          : 'text-ink-soft hover:bg-line hover:text-ink',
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

        <a
          href="#top"
          aria-label="Back to landing hero"
          className={cn(
            'inline-flex min-h-[40px] min-w-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-line px-3 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent',
            FOCUS_RING
          )}
        >
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Top</span>
        </a>
      </nav>
    </div>
  );
}

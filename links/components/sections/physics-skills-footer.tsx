'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUp, Check, Copy, Download, Shuffle } from 'lucide-react';
import { ProfileIcon } from '@/components/profile-icon';
import type { TechToken } from '@/lib/moments-data';
import type { ProfileLink } from '@/lib/site-data';
import { cn } from '@/lib/utils';

interface PhysicsSkillsFooterProps {
  name: string;
  affiliation: string;
  location: string;
  email: string;
  pdfUrl: string;
  profiles: ProfileLink[];
  tokens: TechToken[];
}

interface Body {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  angle: number;
  vAngle: number;
  phase: number;
}

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8]';

const LIGHT_FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

export function PhysicsSkillsFooter({
  name,
  affiliation,
  location,
  email,
  pdfUrl,
  profiles,
  tokens,
}: PhysicsSkillsFooterProps) {
  const [copied, setCopied] = useState(false);
  const [selectedToken, setSelectedToken] = useState<TechToken | null>(null);
  const [shuffleTrigger, setShuffleTrigger] = useState(0);

  const reduceMotion = useReducedMotion();
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const tokenElsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const bodiesRef = useRef<Body[]>([]);
  const rafRef = useRef<number | null>(null);
  const dragRef = useRef<{
    index: number;
    pointerId: number;
    offsetX: number;
    offsetY: number;
    lastX: number;
    lastY: number;
    lastTime: number;
  } | null>(null);

  const socialLinks = profiles.filter((p) => p.id !== 'email');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleBackToTop = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    if (window.location.hash) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }
  };

  const initFloatingBodies = useCallback(
    (width: number, height: number) => {
      const compact = width < 640;
      const radius = compact ? 27 : 37;
      const topSafe = compact ? 108 : 74;
      const bottomSafe = 18;
      const usableH = Math.max(radius * 2.4, height - topSafe - bottomSafe);
      const cols = compact ? 4 : 6;
      const rows = Math.ceil(tokens.length / cols);
      const stepX = (width - radius * 2 - 24) / Math.max(1, cols - 1);
      const stepY = rows > 1 ? (usableH - radius * 2) / (rows - 1) : 0;

      bodiesRef.current = tokens.map((_, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const angleRad = ((i * 137.5) % 360) * (Math.PI / 180);
        const speed = 0.42 + (i % 4) * 0.14;
        const jitterX = (((i * 29) % 15) - 7) * 1.8;
        const jitterY = (((i * 43) % 15) - 7) * 1.6;
        return {
          x: Math.min(
            width - radius - 12,
            Math.max(radius + 12, 12 + radius + col * stepX + jitterX)
          ),
          y: Math.min(
            height - radius - bottomSafe,
            Math.max(topSafe + radius, topSafe + radius + row * stepY + jitterY)
          ),
          vx: Math.cos(angleRad) * speed,
          vy: Math.sin(angleRad) * speed,
          r: radius,
          angle: (((i * 31) % 20) - 10) * 0.8,
          vAngle: (((i * 19) % 7) - 3) * 0.08,
          phase: i * 0.75,
        };
      });
    },
    [tokens]
  );

  // Zero-gravity floating constellation physics: weightless drift, soft harmonic buoyancy, elastic collisions
  useEffect(() => {
    if (reduceMotion) return;
    const arena = arenaRef.current;
    if (!arena) return;

    let width = arena.clientWidth;
    let height = arena.clientHeight;
    initFloatingBodies(width, height);

    let tick = 0;

    const applyTransforms = () => {
      const bodies = bodiesRef.current;
      for (let i = 0; i < bodies.length; i++) {
        const el = tokenElsRef.current[i];
        const b = bodies[i];
        if (!el || !b) continue;
        el.style.width = `${b.r * 2}px`;
        el.style.height = `${b.r * 2}px`;
        el.style.transform = `translate3d(${(b.x - b.r).toFixed(1)}px, ${(b.y - b.r).toFixed(1)}px, 0) rotate(${b.angle.toFixed(1)}deg)`;
      }
    };

    const step = () => {
      if (document.hidden) {
        rafRef.current = window.requestAnimationFrame(step);
        return;
      }

      tick += 0.016;
      const bodies = bodiesRef.current;
      const drag = dragRef.current;
      const compact = width < 640;
      const topSafe = compact ? 104 : 70;
      const margin = 12;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        if (drag && drag.index === i) continue;

        // Gentle zero-gravity harmonic buoyancy drift
        b.vx += Math.cos(tick * 0.7 + b.phase) * 0.0045;
        b.vy += Math.sin(tick * 0.85 + b.phase * 1.3) * 0.0045;

        // Smooth speed regulation so tokens keep floating serenely even after hard tosses
        const speed = Math.hypot(b.vx, b.vy);
        if (speed > 1.35) {
          b.vx *= 0.965;
          b.vy *= 0.965;
        } else if (speed < 0.24) {
          const boost = 0.28 / Math.max(0.05, speed);
          b.vx *= boost;
          b.vy *= boost;
        }

        b.x += b.vx;
        b.y += b.vy;
        b.angle += b.vAngle;
        if (Math.abs(b.angle) > 14) b.vAngle *= -0.92;

        // Elastic arena walls
        if (b.x - b.r < margin) {
          b.x = margin + b.r;
          b.vx = Math.abs(b.vx) * 0.94;
        } else if (b.x + b.r > width - margin) {
          b.x = width - margin - b.r;
          b.vx = -Math.abs(b.vx) * 0.94;
        }

        if (b.y - b.r < topSafe) {
          b.y = topSafe + b.r;
          b.vy = Math.abs(b.vy) * 0.94;
        } else if (b.y + b.r > height - margin) {
          b.y = height - margin - b.r;
          b.vy = -Math.abs(b.vy) * 0.94;
        }
      }

      // Crisp elastic pairwise circle-circle collisions (4 passes, zero overlap)
      for (let pass = 0; pass < 4; pass++) {
        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            const a = bodies[i];
            const b = bodies[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const distSq = dx * dx + dy * dy;
            const minDist = a.r + b.r + 6;

            if (distSq < minDist * minDist) {
              const dist = Math.max(0.5, Math.sqrt(distSq));
              const nx = dx / dist;
              const ny = dy / dist;
              const overlap = (minDist - dist) * 0.52;

              const aDragged = drag && drag.index === i;
              const bDragged = drag && drag.index === j;

              if (!aDragged) {
                a.x -= nx * overlap;
                a.y -= ny * overlap;
              }
              if (!bDragged) {
                b.x += nx * overlap;
                b.y += ny * overlap;
              }

              const rvx = b.vx - a.vx;
              const rvy = b.vy - a.vy;
              const velAlongNormal = rvx * nx + rvy * ny;
              if (velAlongNormal < 0) {
                const impulse = -1.92 * velAlongNormal * 0.5;
                if (!aDragged) {
                  a.vx -= impulse * nx;
                  a.vy -= impulse * ny;
                }
                if (!bDragged) {
                  b.vx += impulse * nx;
                  b.vy += impulse * ny;
                }
              }
            }
          }
        }
      }

      applyTransforms();
      rafRef.current = window.requestAnimationFrame(step);
    };

    const onResize = () => {
      if (!arenaRef.current) return;
      const nextW = arenaRef.current.clientWidth;
      const nextH = arenaRef.current.clientHeight;
      if (Math.abs(nextW - width) > 80) {
        width = nextW;
        height = nextH;
        initFloatingBodies(width, height);
        return;
      }
      width = nextW;
      height = nextH;
    };

    window.addEventListener('resize', onResize);
    rafRef.current = window.requestAnimationFrame(step);

    return () => {
      window.removeEventListener('resize', onResize);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [reduceMotion, shuffleTrigger, initFloatingBodies]);

  const handleShuffle = () => {
    if (bodiesRef.current.length === 0) {
      setShuffleTrigger((n) => n + 1);
      return;
    }
    bodiesRef.current.forEach((b, i) => {
      const ang = ((i * 71 + shuffleTrigger * 43) % 360) * (Math.PI / 180);
      b.vx = Math.cos(ang) * 4.2;
      b.vy = Math.sin(ang) * 4.2;
    });
    setShuffleTrigger((n) => n + 1);
  };

  const handlePointerDown = (index: number, e: React.PointerEvent<HTMLButtonElement>) => {
    if (reduceMotion) return;
    const arena = arenaRef.current;
    const body = bodiesRef.current[index];
    if (!arena || !body) return;

    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      index,
      pointerId: e.pointerId,
      offsetX: body.x - px,
      offsetY: body.y - py,
      lastX: px,
      lastY: py,
      lastTime: e.timeStamp,
    };
    body.vx = 0;
    body.vy = 0;
    setSelectedToken(tokens[index]);
  };

  const handlePointerMove = (index: number, e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    const arena = arenaRef.current;
    const body = bodiesRef.current[index];
    if (!drag || drag.index !== index || !arena || !body) return;

    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const now = e.timeStamp;
    const dt = Math.max(8, now - drag.lastTime);

    body.vx = Math.max(-14, Math.min(14, ((px - drag.lastX) / dt) * 16));
    body.vy = Math.max(-14, Math.min(14, ((py - drag.lastY) / dt) * 16));
    body.x = Math.min(rect.width - body.r - 12, Math.max(body.r + 12, px + drag.offsetX));
    body.y = Math.min(rect.height - body.r - 12, Math.max(68 + body.r, py + drag.offsetY));

    drag.lastX = px;
    drag.lastY = py;
    drag.lastTime = now;
  };

  const handlePointerUp = (index: number, e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.index !== index) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#e2e8f0] bg-[#ffffff] text-[#111318]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 pt-16 pb-10 sm:px-6 sm:pt-20 sm:pb-12 lg:px-10">
        {/* Clean Direct Contact Row */}
        <div className="flex flex-col gap-8 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="contact-heading"
              className="font-display text-[2rem] leading-none font-black tracking-[-0.035em] text-[#111318] sm:text-[2.75rem]"
            >
              Contact
            </h2>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${email}`}
                className={cn(
                  'break-all font-display text-2xl font-bold tracking-[-0.025em] text-[#111318] underline decoration-[#cbd5e1] decoration-2 underline-offset-[6px] transition-colors hover:decoration-[#1a73e8] sm:text-3xl',
                  FOCUS_RING
                )}
              >
                {email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
                className={cn(
                  'inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#cbd5e1] bg-[#f8fafc] px-3.5 text-xs font-semibold text-[#111318] transition-colors hover:border-[#1a73e8] hover:text-[#1967d2]',
                  FOCUS_RING
                )}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#1967d2]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied' : ''}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {socialLinks.map((profile) => (
              <a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#cbd5e1] bg-white px-4 text-sm font-semibold text-[#111318] transition-colors hover:border-[#1a73e8] hover:text-[#1967d2]',
                  FOCUS_RING
                )}
              >
                <ProfileIcon id={profile.id} className="text-[#525866]" />
                <span>{profile.title}</span>
              </a>
            ))}

            <a
              href={pdfUrl}
              download="Satria_Musthofa_Azmi_Portfolio_2026.pdf"
              className={cn(
                'inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#d93025] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#b3261e]',
                FOCUS_RING
              )}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Portfolio PDF</span>
            </a>
          </div>
        </div>

        {/* Zero-Gravity Floating Tech-Stack Banner (#skills) */}
        <motion.section
          id="skills"
          aria-labelledby="skills-banner-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24"
        >
          <div
            ref={arenaRef}
            className="relative min-h-[360px] w-full overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1a73e8] via-[#1765cc] to-[#114ca1] text-white shadow-[0_28px_64px_-28px_rgba(26,115,232,0.55)] select-none sm:min-h-[400px]"
          >
            {/* Top utility bar inside the banner */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-5 pt-5 sm:px-7 sm:pt-6">
              <div className="min-w-0">
                <h3 id="skills-banner-heading" className="sr-only">
                  Technical Skills Playground
                </h3>
                <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/25 bg-[#080a0f]/25 px-3.5 py-1.5 backdrop-blur-sm">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#f28b82]" aria-hidden="true" />
                  <p className="truncate text-xs font-medium text-white">
                    {selectedToken
                      ? `${selectedToken.label} · ${selectedToken.evidence}`
                      : 'Skills & Tools · Grab, toss, or click any floating badge'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {!reduceMotion && (
                  <button
                    type="button"
                    onClick={handleShuffle}
                    aria-label="Scatter floating tool badges"
                    className={cn(
                      'inline-flex h-10 items-center gap-1.5 rounded-full border border-white/30 bg-white/12 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-white/22',
                      LIGHT_FOCUS_RING
                    )}
                  >
                    <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Float</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleBackToTop}
                  aria-label="Back to top"
                  className={cn(
                    'inline-flex h-10 items-center gap-1.5 rounded-full border border-white/30 bg-[#080a0f]/25 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#080a0f]/45',
                    LIGHT_FOCUS_RING
                  )}
                >
                  <span>Top</span>
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Giant background wordmark echoing the landing hero */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-[-0.14em] z-0 flex justify-center overflow-hidden font-display text-[clamp(112px,22vw,260px)] leading-[0.82] font-black tracking-[-0.055em] text-white/95 uppercase"
            >
              &apos;AZMI
            </div>

            {/* Floating Zero-Gravity Tokens (or Static Grid under prefers-reduced-motion) */}
            {reduceMotion ? (
              <div className="relative z-10 mx-auto grid max-w-4xl grid-cols-3 gap-3 px-5 pt-8 pb-20 sm:grid-cols-6 sm:px-7">
                {tokens.map((token) => (
                  <button
                    key={token.id}
                    type="button"
                    onClick={() => setSelectedToken(token)}
                    className={cn(
                      'flex h-16 flex-col items-center justify-center rounded-2xl border border-white/20 bg-white text-[#111318] shadow-md transition-transform hover:-translate-y-0.5',
                      LIGHT_FOCUS_RING
                    )}
                  >
                    <span className="font-display text-xs font-extrabold text-[#1967d2]">
                      {token.short}
                    </span>
                    <span className="mt-0.5 text-[11px] font-semibold">{token.label}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="absolute inset-0 z-10">
                {tokens.map((token, idx) => {
                  const active = selectedToken?.id === token.id;
                  const ringAccent =
                    token.accent === 'red'
                      ? 'border-[#d93025] text-[#b3261e]'
                      : token.accent === 'blue'
                        ? 'border-[#1a73e8] text-[#1967d2]'
                        : 'border-[#111318] text-[#111318]';

                  return (
                    <button
                      key={token.id}
                      ref={(el) => {
                        tokenElsRef.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => setSelectedToken(token)}
                      onFocus={() => setSelectedToken(token)}
                      onPointerDown={(e) => handlePointerDown(idx, e)}
                      onPointerMove={(e) => handlePointerMove(idx, e)}
                      onPointerUp={(e) => handlePointerUp(idx, e)}
                      onPointerCancel={(e) => handlePointerUp(idx, e)}
                      aria-label={`${token.label}: ${token.evidence}`}
                      style={{
                        transform: `translate3d(${40 + (idx % 6) * 90}px, ${110 + Math.floor(idx / 6) * 96}px, 0)`,
                        touchAction: 'none',
                      }}
                      className={cn(
                        'absolute top-0 left-0 flex cursor-grab flex-col items-center justify-center rounded-full border-2 bg-white/95 text-center shadow-[0_14px_28px_-12px_rgba(8,10,15,0.42)] backdrop-blur-xs active:cursor-grabbing',
                        ringAccent,
                        active && 'ring-4 ring-[#f28b82]',
                        LIGHT_FOCUS_RING
                      )}
                    >
                      <span className="font-display text-xs leading-none font-extrabold sm:text-sm">
                        {token.short}
                      </span>
                      <span className="mt-0.5 max-w-[54px] truncate text-[11px] leading-none font-semibold text-[#111318]">
                        {token.label.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </motion.section>

        {/* Minimal colophon */}
        <div className="mt-6 flex flex-col items-start justify-between gap-2 text-xs font-medium text-[#525866] sm:flex-row sm:items-center">
          <span>
            {name} · {affiliation} · {location}
          </span>
          <a
            href="#top"
            onClick={handleBackToTop}
            className={cn(
              'inline-flex min-h-[36px] items-center font-semibold text-[#111318] underline-offset-4 hover:text-[#1967d2] hover:underline',
              FOCUS_RING
            )}
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

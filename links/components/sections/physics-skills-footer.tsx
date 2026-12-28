'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUp, Check, Copy, Download, RotateCcw } from 'lucide-react';
import { ProfileIcon } from '@/components/profile-icon';
import { SKILL_STICKER_VISUALS } from '@/components/sections/skill-sticker-icons';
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
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  r: number;
  angle: number;
  homeAngle: number;
  vAngle: number;
}

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8]';

const LIGHT_FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

// Curated resting offsets (fraction of arena width/height + hand-placed sticker tilt)
const DESKTOP_SLOTS: { fx: number; fy: number; tilt: number }[] = [
  { fx: 0.11, fy: 0.34, tilt: -7 },
  { fx: 0.27, fy: 0.27, tilt: 4 },
  { fx: 0.43, fy: 0.33, tilt: -5 },
  { fx: 0.59, fy: 0.27, tilt: 6 },
  { fx: 0.75, fy: 0.34, tilt: -4 },
  { fx: 0.89, fy: 0.28, tilt: 7 },
  { fx: 0.18, fy: 0.62, tilt: 5 },
  { fx: 0.34, fy: 0.58, tilt: -6 },
  { fx: 0.5, fy: 0.63, tilt: 4 },
  { fx: 0.66, fy: 0.57, tilt: -7 },
  { fx: 0.81, fy: 0.63, tilt: 5 },
  { fx: 0.92, fy: 0.57, tilt: -5 },
];

const MOBILE_SLOTS: { fx: number; fy: number; tilt: number }[] = [
  { fx: 0.16, fy: 0.38, tilt: -6 },
  { fx: 0.39, fy: 0.37, tilt: 5 },
  { fx: 0.62, fy: 0.39, tilt: -4 },
  { fx: 0.84, fy: 0.37, tilt: 6 },
  { fx: 0.15, fy: 0.57, tilt: 4 },
  { fx: 0.38, fy: 0.56, tilt: -6 },
  { fx: 0.62, fy: 0.58, tilt: 5 },
  { fx: 0.85, fy: 0.56, tilt: -5 },
  { fx: 0.17, fy: 0.77, tilt: -5 },
  { fx: 0.4, fy: 0.75, tilt: 6 },
  { fx: 0.63, fy: 0.77, tilt: -4 },
  { fx: 0.84, fy: 0.75, tilt: 5 },
];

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
  const [hasMoved, setHasMoved] = useState(false);

  const reduceMotion = useReducedMotion();
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const tokenElsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const bodiesRef = useRef<Body[]>([]);
  const rafRef = useRef<number | null>(null);
  const resettingRef = useRef(false);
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

  const applyTransforms = useCallback(() => {
    const bodies = bodiesRef.current;
    for (let i = 0; i < bodies.length; i++) {
      const el = tokenElsRef.current[i];
      const b = bodies[i];
      if (!el || !b) continue;
      el.style.width = `${b.r * 2}px`;
      el.style.height = `${b.r * 2}px`;
      el.style.transform = `translate3d(${(b.x - b.r).toFixed(1)}px, ${(b.y - b.r).toFixed(1)}px, 0) rotate(${b.angle.toFixed(1)}deg)`;
    }
  }, []);

  const layoutRestingBodies = useCallback(
    (width: number, height: number) => {
      const compact = width < 640;
      const radius = compact ? 25 : 37;
      const slots = compact ? MOBILE_SLOTS : DESKTOP_SLOTS;
      const topSafe = compact ? 122 : 76;
      const margin = 16;

      bodiesRef.current = tokens.map((_, i) => {
        const slot = slots[i % slots.length];
        const x = Math.min(width - radius - margin, Math.max(radius + margin, width * slot.fx));
        const y = Math.min(height - radius - margin, Math.max(topSafe + radius, height * slot.fy));
        return {
          x,
          y,
          homeX: x,
          homeY: y,
          vx: 0,
          vy: 0,
          r: radius,
          angle: slot.tilt,
          homeAngle: slot.tilt,
          vAngle: 0,
        };
      });

      applyTransforms();
    },
    [tokens, applyTransforms]
  );

  // Place stickers calmly at rest on mount & resize (zero idle rAF loop)
  useEffect(() => {
    if (reduceMotion) return;
    const arena = arenaRef.current;
    if (!arena) return;

    let width = arena.clientWidth;
    let height = arena.clientHeight;
    layoutRestingBodies(width, height);

    const onResize = () => {
      if (!arenaRef.current) return;
      const nextW = arenaRef.current.clientWidth;
      const nextH = arenaRef.current.clientHeight;
      if (Math.abs(nextW - width) > 24 || Math.abs(nextH - height) > 24) {
        width = nextW;
        height = nextH;
        if (rafRef.current !== null) {
          window.cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
        resettingRef.current = false;
        layoutRestingBodies(width, height);
        setHasMoved(false);
      }
    };

    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [reduceMotion, layoutRestingBodies]);

  // Wake damped 2D physics ONLY when a sticker is dragged/tossed or reset
  const wakePhysics = useCallback(() => {
    if (rafRef.current !== null) return;

    const step = () => {
      const arena = arenaRef.current;
      if (!arena) {
        rafRef.current = null;
        return;
      }

      const width = arena.clientWidth;
      const height = arena.clientHeight;
      const compact = width < 640;
      const topSafe = compact ? 122 : 76;
      const margin = 14;
      const bodies = bodiesRef.current;
      const drag = dragRef.current;

      if (resettingRef.current) {
        let stillResetting = false;
        for (let i = 0; i < bodies.length; i++) {
          const b = bodies[i];
          const dx = b.homeX - b.x;
          const dy = b.homeY - b.y;
          const da = b.homeAngle - b.angle;
          if (Math.abs(dx) > 0.4 || Math.abs(dy) > 0.4 || Math.abs(da) > 0.2) {
            b.x += dx * 0.16;
            b.y += dy * 0.16;
            b.angle += da * 0.16;
            stillResetting = true;
          } else {
            b.x = b.homeX;
            b.y = b.homeY;
            b.angle = b.homeAngle;
            b.vx = 0;
            b.vy = 0;
            b.vAngle = 0;
          }
        }
        applyTransforms();
        if (stillResetting) {
          rafRef.current = window.requestAnimationFrame(step);
        } else {
          resettingRef.current = false;
          setHasMoved(false);
          rafRef.current = null;
        }
        return;
      }

      let anyMoving = drag !== null;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        if (drag && drag.index === i) continue;

        b.vx *= 0.925;
        b.vy *= 0.925;
        b.vAngle *= 0.9;

        const speed = Math.hypot(b.vx, b.vy);
        if (speed < 0.08 && Math.abs(b.vAngle) < 0.05) {
          b.vx = 0;
          b.vy = 0;
          b.vAngle = 0;
        } else {
          anyMoving = true;
        }

        b.x += b.vx;
        b.y += b.vy;
        b.angle += b.vAngle;

        if (b.x - b.r < margin) {
          b.x = margin + b.r;
          b.vx = Math.abs(b.vx) * 0.65;
        } else if (b.x + b.r > width - margin) {
          b.x = width - margin - b.r;
          b.vx = -Math.abs(b.vx) * 0.65;
        }

        if (b.y - b.r < topSafe) {
          b.y = topSafe + b.r;
          b.vy = Math.abs(b.vy) * 0.65;
        } else if (b.y + b.r > height - margin) {
          b.y = height - margin - b.r;
          b.vy = -Math.abs(b.vy) * 0.65;
        }
      }

      // Pairwise tactile bump collisions when dragged or tossed into neighbors
      for (let pass = 0; pass < 4; pass++) {
        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            const a = bodies[i];
            const b = bodies[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const distSq = dx * dx + dy * dy;
            const minDist = a.r + b.r + 8;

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
                const impulse = -1.65 * velAlongNormal * 0.5;
                if (!aDragged) {
                  a.vx -= impulse * nx;
                  a.vy -= impulse * ny;
                  a.vAngle += (nx * rvy - ny * rvx) * 0.06;
                }
                if (!bDragged) {
                  b.vx += impulse * nx;
                  b.vy += impulse * ny;
                  b.vAngle -= (nx * rvy - ny * rvx) * 0.06;
                }
                anyMoving = true;
              }
            }
          }
        }
      }

      applyTransforms();

      if (anyMoving) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(step);
  }, [applyTransforms]);

  const handleReset = () => {
    if (reduceMotion) return;
    dragRef.current = null;
    resettingRef.current = true;
    wakePhysics();
  };

  const handlePointerDown = (index: number, e: React.PointerEvent<HTMLButtonElement>) => {
    if (reduceMotion) return;
    const arena = arenaRef.current;
    const body = bodiesRef.current[index];
    if (!arena || !body) return;

    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    resettingRef.current = false;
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
    body.vAngle = 0;
    setSelectedToken(tokens[index]);
    wakePhysics();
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

    const moved = Math.hypot(px - drag.lastX, py - drag.lastY);
    if (moved > 2 && !hasMoved) setHasMoved(true);

    body.vx = Math.max(-16, Math.min(16, ((px - drag.lastX) / dt) * 16));
    body.vy = Math.max(-16, Math.min(16, ((py - drag.lastY) / dt) * 16));
    body.x = Math.min(rect.width - body.r - 14, Math.max(body.r + 14, px + drag.offsetX));
    body.y = Math.min(
      rect.height - body.r - 14,
      Math.max((rect.width < 640 ? 122 : 76) + body.r, py + drag.offsetY)
    );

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
    wakePhysics();
  };

  return (
    <footer
      aria-labelledby="contact-heading"
      className="border-t border-[#e2e8f0] bg-[#ffffff] text-[#111318]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 pt-16 pb-10 sm:px-6 sm:pt-20 sm:pb-12 lg:px-10">
        {/* Clean Direct Contact Row */}
        <div
          id="contact"
          className="scroll-mt-24 flex flex-col gap-8 pb-12 lg:flex-row lg:items-end lg:justify-between"
        >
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

        {/* Calm Drag-Only Vector Icon Sticker Banner (#skills) */}
        <motion.section
          id="skills"
          aria-labelledby="skills-banner-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 26, scale: 0.975 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.16 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24"
        >
          <div
            ref={arenaRef}
            className="relative min-h-[420px] w-full overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1a73e8] via-[#1765cc] to-[#10499e] text-white shadow-[0_28px_64px_-28px_rgba(26,115,232,0.52)] select-none sm:min-h-[410px]"
          >
            {/* Subtle contour arcs echoing the archival blueprint language */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 420"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.14]"
            >
              <circle cx="140" cy="40" r="240" fill="none" stroke="#ffffff" strokeWidth="1.2" />
              <circle cx="140" cy="40" r="370" fill="none" stroke="#ffffff" strokeWidth="1" />
              <circle cx="1020" cy="390" r="280" fill="none" stroke="#ffffff" strokeWidth="1.2" />
              <circle cx="1020" cy="390" r="420" fill="none" stroke="#ffffff" strokeWidth="1" />
            </svg>

            {/* Top utility bar */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-5 pt-5 sm:px-7 sm:pt-6">
              <div className="min-w-0">
                <h3 id="skills-banner-heading" className="sr-only">
                  Technical Skills &amp; Tools
                </h3>
                <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/25 bg-[#080a0f]/25 px-3.5 py-1.5 backdrop-blur-sm">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#f28b82]" aria-hidden="true" />
                  <p className="truncate text-xs font-medium text-white">
                    {selectedToken
                      ? `${selectedToken.label} · ${selectedToken.evidence}`
                      : 'Core Stack · Hover to inspect, drag any icon to move'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {!reduceMotion && (
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Reset icon positions"
                    className={cn(
                      'inline-flex h-10 items-center gap-1.5 rounded-full border border-white/30 bg-white/12 px-3.5 text-xs font-semibold text-white transition-all hover:bg-white/22',
                      !hasMoved && 'opacity-70',
                      LIGHT_FOCUS_RING
                    )}
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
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

            {/* Calm Icon-Only Die-Cut Stickers (move ONLY when dragged) */}
            {reduceMotion ? (
              <div className="relative z-10 mx-auto grid max-w-4xl grid-cols-4 gap-4 px-5 pt-8 pb-20 sm:grid-cols-6 sm:px-7">
                {tokens.map((token) => {
                  const visual = SKILL_STICKER_VISUALS[token.id];
                  const isCircle = visual?.shape === 'circle';
                  return (
                    <button
                      key={token.id}
                      type="button"
                      onClick={() => setSelectedToken(token)}
                      onMouseEnter={() => setSelectedToken(token)}
                      aria-label={`${token.label}: ${token.evidence}`}
                      className={cn(
                        'mx-auto flex h-16 w-16 items-center justify-center bg-white p-1.5 shadow-[0_12px_26px_-10px_rgba(8,10,15,0.45)] transition-transform hover:-translate-y-1',
                        isCircle ? 'rounded-full' : 'rounded-[18px]',
                        LIGHT_FOCUS_RING
                      )}
                    >
                      <span
                        style={{ backgroundColor: visual?.bg ?? '#111318' }}
                        className={cn(
                          'flex h-full w-full items-center justify-center',
                          isCircle ? 'rounded-full' : 'rounded-[13px]'
                        )}
                      >
                        {visual?.renderIcon()}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="absolute inset-0 z-10">
                {tokens.map((token, idx) => {
                  const visual = SKILL_STICKER_VISUALS[token.id];
                  const active = selectedToken?.id === token.id;
                  const shape = visual?.shape ?? 'squircle';
                  const hexClip =
                    shape === 'hex'
                      ? 'polygon(50% 2%, 94% 25%, 94% 75%, 50% 98%, 6% 75%, 6% 25%)'
                      : undefined;

                  return (
                    <button
                      key={token.id}
                      ref={(el) => {
                        tokenElsRef.current[idx] = el;
                      }}
                      type="button"
                      title={token.label}
                      onClick={() => setSelectedToken(token)}
                      onMouseEnter={() => setSelectedToken(token)}
                      onFocus={() => setSelectedToken(token)}
                      onPointerDown={(e) => handlePointerDown(idx, e)}
                      onPointerMove={(e) => handlePointerMove(idx, e)}
                      onPointerUp={(e) => handlePointerUp(idx, e)}
                      onPointerCancel={(e) => handlePointerUp(idx, e)}
                      aria-label={`${token.label}: ${token.evidence}`}
                      style={{
                        touchAction: 'none',
                      }}
                      className={cn(
                        'group absolute top-0 left-0 flex cursor-grab items-center justify-center p-0 active:cursor-grabbing',
                        shape === 'circle' ? 'rounded-full' : 'rounded-[20px]',
                        LIGHT_FOCUS_RING
                      )}
                    >
                      <span
                        style={hexClip ? { clipPath: hexClip } : undefined}
                        className={cn(
                          'flex h-full w-full items-center justify-center bg-white p-[5px] shadow-[0_14px_28px_-10px_rgba(8,10,15,0.48)] transition-transform duration-200 group-hover:scale-108',
                          shape === 'circle' && 'rounded-full',
                          shape === 'squircle' && 'rounded-[20px]',
                          active && 'ring-3 ring-[#f28b82]'
                        )}
                      >
                        <span
                          style={{
                            backgroundColor: visual?.bg ?? '#111318',
                            ...(hexClip ? { clipPath: hexClip } : {}),
                          }}
                          className={cn(
                            'flex h-full w-full items-center justify-center',
                            shape === 'circle' && 'rounded-full',
                            shape === 'squircle' && 'rounded-[15px]'
                          )}
                        >
                          {visual?.renderIcon()}
                        </span>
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

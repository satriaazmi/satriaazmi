'use client';

import { useEffect, useRef } from 'react';

export interface ParticleCanvasProps {
  pointerSize?: number;
  pointerColor?: string;
  particles?: number;
  particleBaseLight?: number;
  particleAddedLight?: number;
  sourceBaseDist?: number;
  sourceVariedDist?: number;
  enableTrails?: boolean;
  className?: string;
}

const TAU = Math.PI * 2;

export function ParticleCanvas({
  pointerSize = 4,
  pointerColor = '#8ab4f8',
  particles = 520,
  particleBaseLight = 46,
  particleAddedLight = 36,
  sourceBaseDist = 280,
  sourceVariedDist = 110,
  enableTrails = false,
  className = 'w-full h-full block',
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;

    const ctx = c.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let scaleDim = 0;
    let spreadRadius = 0;
    let rafId: number | undefined;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduceMotion = reducedMotionQuery.matches;

    const opts = {
      particles,
      particleMinSize: 1.35,
      particleBaseSize: 3.8,
      particleAddedSize: 1.4,
      particleMaxSize: 5.6,
      particleBaseLight,
      particleAddedLight,
      particleBaseBaseAngSpeed: 0.0009,
      particleAddedBaseAngSpeed: 0.0009,
      particleBaseVariedAngSpeed: 0.00045,
      particleAddedVariedAngSpeed: 0.00045,
      sourceBaseAngSpeed: -0.008,
      sourceVariedAngSpeed: 0.004,
      sourceBaseDist,
      sourceVariedDist,
      repaintColor: 'rgba(8, 10, 15, 0.28)',
      enableTrails,
    };

    class ParticleItem {
      dist: number;
      rad: number;
      baseAngSpeed: number;
      variedAngSpeed: number;
      size: number;
      hue: number;

      constructor() {
        this.dist = Math.sqrt(Math.random()) * spreadRadius;
        this.rad = Math.random() * TAU;
        this.baseAngSpeed =
          opts.particleBaseBaseAngSpeed +
          opts.particleAddedBaseAngSpeed * Math.random();
        this.variedAngSpeed =
          opts.particleBaseVariedAngSpeed +
          opts.particleAddedVariedAngSpeed * Math.random();
        this.size = opts.particleBaseSize + opts.particleAddedSize * Math.random();
        // Harmonize orbital particle hues to Google Blue (212-222) and Google Red (356-8)
        const isRed = Math.random() < 0.34;
        this.hue = isRed ? (356 + Math.random() * 12) % 360 : 212 + Math.random() * 12;
      }

      step(tick: number, srcX: number, srcY: number, move: boolean) {
        if (move) {
          const angSpeed =
            this.baseAngSpeed +
            this.variedAngSpeed * Math.sin(this.rad * 7 + tick / 100);
          this.rad += angSpeed;
        }
        const x = this.dist * Math.cos(this.rad);
        const y = this.dist * Math.sin(this.rad);
        const dx = x - srcX;
        const dy = y - srcY;
        const squareDist = dx * dx + dy * dy;
        const sizeProp = Math.sqrt(scaleDim) / Math.sqrt(squareDist + 1);
        const proximity = Math.min(1, sizeProp * 2.4);
        const light = Math.min(
          84,
          opts.particleBaseLight + proximity * opts.particleAddedLight
        );
        const alpha = 0.65 + proximity * 0.35;
        const radius = Math.max(
          opts.particleMinSize,
          Math.min(this.size * sizeProp * 1.75, opts.particleMaxSize)
        );

        ctx!.fillStyle = `hsla(${this.hue.toFixed(1)}, 90%, ${light.toFixed(1)}%, ${alpha.toFixed(2)})`;
        ctx!.beginPath();
        ctx!.arc(x, y, radius, 0, TAU);
        ctx!.fill();
      }
    }

    const source = {
      x: 0,
      y: 0,
      rad: Math.random() * TAU,
      mouseControlled: false,
      step(tick: number, move: boolean) {
        if (!this.mouseControlled && move) {
          const angSpeed =
            opts.sourceBaseAngSpeed +
            Math.sin(this.rad * 6 + tick / 100) * opts.sourceVariedAngSpeed;
          this.rad += angSpeed;
          const dist =
            opts.sourceBaseDist +
            Math.sin(this.rad * 5 + tick / 100) * opts.sourceVariedDist;
          // Slightly wider horizontal sweep so light also touches the dark side margins
          this.x = dist * 1.35 * Math.cos(this.rad);
          this.y = dist * 0.85 * Math.sin(this.rad);
        }

        ctx!.fillStyle = pointerColor;
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, pointerSize, 0, TAU);
        ctx!.fill();
      },
    };

    const particlesArr: ParticleItem[] = [];
    let tick = 0;

    const populateParticles = () => {
      particlesArr.length = 0;
      for (let i = 0; i < opts.particles; i++) {
        particlesArr.push(new ParticleItem());
      }
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      c.width = Math.round(width * dpr);
      c.height = Math.round(height * dpr);
      c.style.width = `${width}px`;
      c.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scaleDim = Math.min(width, height);
      spreadRadius = Math.max(width, height) * 0.58;

      populateParticles();

      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#080a0f';
      ctx.fillRect(0, 0, width, height);
    };

    resizeCanvas();

    const drawStaticFrame = () => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#080a0f';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';
      ctx.save();
      ctx.translate(width / 2, height / 2);
      source.step(tick, false);
      for (let i = 0; i < particlesArr.length; i++) {
        particlesArr[i].step(tick, source.x, source.y, false);
      }
      ctx.restore();
    };

    const anim = () => {
      if (reduceMotion) {
        drawStaticFrame();
        rafId = undefined;
        return;
      }

      rafId = window.requestAnimationFrame(anim);
      tick++;
      if (!opts.enableTrails) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = '#080a0f';
        ctx.fillRect(0, 0, width, height);
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = opts.repaintColor;
        ctx.fillRect(0, 0, width, height);
      }
      ctx.globalCompositeOperation = 'lighter';

      ctx.save();
      ctx.translate(width / 2, height / 2);
      source.step(tick, true);
      for (let i = 0; i < particlesArr.length; i++) {
        particlesArr[i].step(tick, source.x, source.y, true);
      }
      ctx.restore();
    };

    const startLoop = () => {
      if (rafId !== undefined) return;
      if (reduceMotion) {
        drawStaticFrame();
      } else {
        rafId = window.requestAnimationFrame(anim);
      }
    };

    const stopLoop = () => {
      if (rafId !== undefined) {
        window.cancelAnimationFrame(rafId);
        rafId = undefined;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const bbox = c.getBoundingClientRect();
      if (e.clientY < bbox.top || e.clientY > bbox.bottom) return;
      source.x = e.clientX - bbox.left - width / 2;
      source.y = e.clientY - bbox.top - height / 2;
      source.mouseControlled = true;
    };

    const handleMouseLeave = () => {
      source.rad = Math.atan2(source.y, source.x);
      source.mouseControlled = false;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      stopLoop();
      startLoop();
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);

    startLoop();

    return () => {
      stopLoop();
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange);
    };
  }, [
    pointerSize,
    pointerColor,
    particles,
    particleBaseLight,
    particleAddedLight,
    sourceBaseDist,
    sourceVariedDist,
    enableTrails,
  ]);

  return <canvas ref={canvasRef} className={className} />;
}

export default ParticleCanvas;

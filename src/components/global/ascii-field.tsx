'use client';

import { useEffect, useRef } from 'react';

import { cn } from '@/lib/utils';

const CELL_W = 7;
const CELL_H = 14;
const PERIOD_SECONDS = 12;
const FRAME_MS = 66;
const GLYPHS = ['+', '-', '·'] as const;

type Props = {
  className?: string;
  /** Overall opacity of the field. */
  strength?: number;
};

function createRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Rows of code-shaped runs. The gaps make the field look like lines of code.
function buildMask(cols: number, rows: number) {
  const random = createRandom(0x4b3a5a);
  const mask = new Uint8Array(cols * rows);
  for (let row = 0; row < rows; row++) {
    let col = Math.floor(random() * 9);
    while (col < cols) {
      const length = 14 + Math.floor(random() * 45);
      mask.fill(1, row * cols + col, row * cols + Math.min(cols, col + length));
      col += length + 6 + Math.floor(random() * 21);
    }
  }
  return mask;
}

function smoothstep(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

function waveAt(x: number, y: number, phase: number) {
  const ux = x * 1.6;
  const uy = y + 0.05 * Math.sin(8 * ux - phase);
  const f =
    0.5 +
    0.5 *
      Math.sin(5 * (ux + uy + Math.cos(3 * ux + 5 * uy)) - phase + Math.sin(14 * (ux + uy) - 2 * phase));
  const vignette = Math.min(1, 1.6 * Math.pow(Math.sin(Math.PI * x), 0.6) * Math.pow(Math.sin(Math.PI * y), 0.4));
  return f * vignette;
}

function createAtlas(font: string, dpr: number) {
  return GLYPHS.map((glyph) => {
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(CELL_W * dpr);
    canvas.height = Math.ceil(CELL_H * dpr);
    const ctx = canvas.getContext('2d')!;
    ctx.scale(dpr, dpr);
    ctx.font = font;
    ctx.fillStyle = '#f2f1ee';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillText(glyph, CELL_W / 2, CELL_H / 2 + 0.5);
    return canvas;
  });
}

export function AsciiField({ className, strength = 1 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let atlas: HTMLCanvasElement[] = [];
    let mask = new Uint8Array(0);
    let cols = 0;
    let rows = 0;
    let dpr = 1;
    let frame = 0;
    let lastDraw = 0;
    let visible = true;
    let cancelled = false;

    function draw(seconds: number) {
      if (!ctx || atlas.length === 0) return;
      const phase = (seconds * Math.PI * 2) / PERIOD_SECONDS;
      ctx.clearRect(0, 0, canvas!.width, canvas!.height);
      for (let row = 0; row < rows; row++) {
        const y = (row + 0.5) / rows;
        for (let col = 0; col < cols; col++) {
          if (!mask[row * cols + col]) continue;
          const f = waveAt((col + 0.5) / cols, y, phase);
          const plus = smoothstep(0.66, 0.78, f);
          const minus = smoothstep(0.36, 0.48, f) * (1 - plus);
          const dot = smoothstep(0.12, 0.24, f) * (1 - smoothstep(0.36, 0.48, f));
          const alpha = plus * 0.56 + minus * 0.28 + dot * 0.13;
          if (alpha < 0.02) continue;
          const glyph = plus >= minus && plus >= dot ? 0 : minus >= dot ? 1 : 2;
          ctx.globalAlpha = Math.min(1, alpha * strength);
          ctx.drawImage(atlas[glyph], col * CELL_W * dpr, row * CELL_H * dpr);
        }
      }
      ctx.globalAlpha = 1;
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.ceil(rect.width * dpr);
      canvas!.height = Math.ceil(rect.height * dpr);
      cols = Math.ceil(rect.width / CELL_W);
      rows = Math.ceil(rect.height / CELL_H);
      mask = buildMask(cols, rows);
      atlas = createAtlas(`11px ${getComputedStyle(canvas!).fontFamily}`, dpr);
      draw(0);
    }

    function tick(now: number) {
      if (cancelled) return;
      frame = requestAnimationFrame(tick);
      if (!visible || now - lastDraw < FRAME_MS) return;
      lastDraw = now;
      draw(now / 1000);
    }

    document.fonts.load('11px "Geist Mono"').then(() => {
      if (cancelled) return;
      resize();
      if (!reducedMotion) frame = requestAnimationFrame(tick);
    });

    const resizeObserver = new ResizeObserver(() => {
      if (atlas.length > 0) resize();
    });
    resizeObserver.observe(canvas);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    intersectionObserver.observe(canvas);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [strength]);

  return <canvas ref={canvasRef} aria-hidden='true' className={cn('font-mono pointer-events-none size-full', className)} />;
}

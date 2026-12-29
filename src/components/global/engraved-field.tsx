'use client';

import { useEffect, useRef } from 'react';

import { cn } from '@/lib/utils';

const GAP = 22;
const ARM = 3.6;
const LINE_WIDTH = 2.4;
const LIP_OFFSET = 1.3;
const WAVE_MS = 1900;
const FRAME_MS = 60;
const MIN_DEPTH = 0.22;
const PLUS_FROM = 0.68;

function depthAt(across: number, down: number, phase: number) {
  const wave = 0.5 + 0.5 * Math.sin(5 * (across * 1.6 + down + Math.cos(3 * across + 5 * down)) - phase);
  const edge = Math.min(1, across * 2.2) * Math.min(1, down * 5) * Math.min(1, (1 - down) * 4);
  return { wave, depth: wave * edge };
}

function strokeMark(ctx: CanvasRenderingContext2D, x: number, y: number, plus: boolean, color: string) {
  ctx.strokeStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - ARM, y);
  ctx.lineTo(x + ARM, y);
  if (plus) {
    ctx.moveTo(x, y - ARM);
    ctx.lineTo(x, y + ARM);
  }
  ctx.stroke();
}

export function EngravedField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let lastDraw = 0;
    let dpr = 1;

    function draw(now: number) {
      const width = canvas!.clientWidth;
      const height = canvas!.clientHeight;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, width, height);
      ctx!.lineCap = 'round';
      ctx!.lineWidth = LINE_WIDTH;
      for (let y = GAP / 2; y < height; y += GAP) {
        for (let x = GAP / 2; x < width; x += GAP) {
          const { wave, depth } = depthAt(x / width, y / height, now / WAVE_MS);
          if (depth < MIN_DEPTH) continue;
          const plus = wave > PLUS_FROM;
          strokeMark(ctx!, x, y + LIP_OFFSET, plus, `rgba(255, 255, 255, ${0.17 * depth})`);
          strokeMark(ctx!, x, y, plus, `rgba(4, 5, 6, ${depth})`);
        }
      }
    }

    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      if (now - lastDraw < FRAME_MS) return;
      lastDraw = now;
      draw(now);
    }

    const resizeObserver = new ResizeObserver(() => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      draw(lastDraw);
    });
    resizeObserver.observe(canvas);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !reducedMotion) frame = requestAnimationFrame(tick);
    });
    intersectionObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden='true' className={cn('pointer-events-none', className)} />;
}

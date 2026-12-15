'use client';

import { useEffect, useRef } from 'react';

const WORD = 'Kensa';
const PERIOD_SECONDS = 12;
const FRAME_MS = 66;
const GLYPHS = ['+', '-', '·'] as const;
const WHITE = [242, 241, 238] as const;
const GRADIENT = [
  [177, 108, 234],
  [255, 94, 105],
  [255, 168, 75]
] as const;
const TINT_STEPS = 24;
const TINT_MIX = 0.5;
const HALO_COLS = 3;
const HALO_ROWS = 2;
const FADE_ROWS = 1;

function smoothstep(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

function hash(col: number, row: number) {
  let h = Math.imul(col + 1, 374761393) ^ Math.imul(row + 1, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function waveAt(x: number, y: number, phase: number) {
  const ux = x * 1.6;
  const uy = y + 0.05 * Math.sin(8 * ux - phase);
  return (
    0.5 +
    0.5 * Math.sin(5 * (ux + uy + Math.cos(3 * ux + 5 * uy)) - phase + Math.sin(14 * (ux + uy) - 2 * phase))
  );
}

function tintAt(step: number) {
  if (step === 0) return WHITE;
  const t = (step - 1) / (TINT_STEPS - 1);
  const scaled = t * (GRADIENT.length - 1);
  const index = Math.min(GRADIENT.length - 2, Math.floor(scaled));
  const local = scaled - index;
  return [0, 1, 2].map((channel) => {
    const brand = GRADIENT[index][channel] + (GRADIENT[index + 1][channel] - GRADIENT[index][channel]) * local;
    return Math.round(WHITE[channel] + (brand - WHITE[channel]) * TINT_MIX);
  });
}

function createAtlas(font: string, cellW: number, cellH: number, dpr: number) {
  const atlas: HTMLCanvasElement[] = [];
  for (let step = 0; step <= TINT_STEPS; step++) {
    const [r, g, b] = tintAt(step);
    for (const glyph of GLYPHS) {
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(cellW * dpr) + 1;
      canvas.height = Math.ceil(cellH * dpr) + 1;
      const ctx = canvas.getContext('2d')!;
      ctx.scale(dpr, dpr);
      ctx.font = font;
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      ctx.fillText(glyph, cellW / 2, cellH / 2 + 0.5);
      atlas.push(canvas);
    }
  }
  return atlas;
}

type Grid = {
  cols: number;
  rows: number;
  cellW: number;
  cellH: number;
  coverage: Float32Array;
  halo: Float32Array;
};

function sampleWord(width: number, sansFamily: string): Grid {
  const baseCell = width < 520 ? 3.6 : width < 900 ? 6 : 8;
  const cols = Math.round(width / baseCell);
  const cellW = width / cols;
  const cellH = Math.round(cellW * (width < 520 ? 1.8 : 2));

  const probe = document.createElement('canvas').getContext('2d')!;
  probe.font = `700 100px ${sansFamily}`;
  const probeMetrics = probe.measureText(WORD);
  const inkWidth = probeMetrics.actualBoundingBoxLeft + probeMetrics.actualBoundingBoxRight;
  const fontSize = (100 * (width - 2 * HALO_COLS * cellW)) / inkWidth;
  const ascent = (probeMetrics.actualBoundingBoxAscent * fontSize) / 100;
  const rows = Math.ceil(ascent / cellH) + HALO_ROWS + FADE_ROWS + 1;
  const height = rows * cellH;

  const off = document.createElement('canvas');
  off.width = Math.ceil(width);
  off.height = height;
  const ctx = off.getContext('2d', { willReadFrequently: true })!;
  ctx.font = `700 ${fontSize}px ${sansFamily}`;
  ctx.fillStyle = '#fff';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(WORD, HALO_COLS * cellW + (probeMetrics.actualBoundingBoxLeft * fontSize) / 100, height - FADE_ROWS * cellH);
  const pixels = ctx.getImageData(0, 0, off.width, off.height).data;

  const coverage = new Float32Array(cols * rows);
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x0 = Math.floor(col * cellW);
      const x1 = Math.min(off.width, Math.floor((col + 1) * cellW));
      const y0 = row * cellH;
      let sum = 0;
      let count = 0;
      for (let y = y0; y < y0 + cellH; y += 2) {
        for (let x = x0; x < x1; x++) {
          sum += pixels[(y * off.width + x) * 4 + 3];
          count++;
        }
      }
      coverage[row * cols + col] = count ? sum / count / 255 : 0;
    }
  }

  const halo = new Float32Array(cols * rows);
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (coverage[row * cols + col] > 0.05) continue;
      let nearest = Infinity;
      for (let dy = -HALO_ROWS; dy <= HALO_ROWS; dy++) {
        for (let dx = -HALO_COLS; dx <= HALO_COLS; dx++) {
          const r = row + dy;
          const c = col + dx;
          if (r < 0 || r >= rows || c < 0 || c >= cols) continue;
          if (coverage[r * cols + c] > 0.3) nearest = Math.min(nearest, Math.hypot(dx / HALO_COLS, dy / HALO_ROWS));
        }
      }
      if (nearest <= 1) halo[row * cols + col] = 1 - nearest;
    }
  }

  return { cols, rows, cellW, cellH, coverage, halo };
}

export function FooterWordmarkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let atlas: HTMLCanvasElement[] = [];
    let grid: Grid | null = null;
    let dpr = 1;
    let lastWidth = 0;
    let frame = 0;
    let lastDraw = 0;
    let visible = true;
    let cancelled = false;

    function draw(seconds: number) {
      if (!ctx || !grid || atlas.length === 0) return;
      const { cols, rows, cellW, cellH, coverage, halo } = grid;
      const phase = (seconds * Math.PI * 2) / PERIOD_SECONDS;
      ctx.clearRect(0, 0, canvas!.width, canvas!.height);
      for (let row = 0; row < rows; row++) {
        const y = (row + 0.5) / rows;
        const fade = 1 - 0.7 * smoothstep(rows - FADE_ROWS - 4, rows - FADE_ROWS, row);
        for (let col = 0; col < cols; col++) {
          const cov = coverage[row * cols + col];
          const haloAmount = halo[row * cols + col];
          if (cov < 0.08 && haloAmount === 0) continue;
          const x = (col + 0.5) / cols;
          const f = waveAt(x, y, phase);
          let glyph = 2;
          let alpha = 0;
          let bright = 0;
          if (cov >= 0.08) {
            const body = smoothstep(0.08, 0.85, cov);
            const v = (0.6 + 0.4 * f) * (0.3 + 0.7 * body);
            const plus = smoothstep(0.74, 0.86, v);
            const minus = smoothstep(0.34, 0.46, v) * (1 - plus);
            glyph = plus >= minus ? 0 : 1;
            alpha = plus * 1 + minus * 0.78 + (1 - plus - minus) * 0.4;
            alpha *= 0.3 + 0.7 * body;
            bright = plus * f;
          } else if (hash(col, row) < haloAmount * 0.55) {
            alpha = (0.1 + 0.1 * f) * haloAmount;
          }
          alpha *= fade;
          if (alpha < 0.02) continue;
          const step = bright > 0.72 ? 1 + Math.round(x * (TINT_STEPS - 1)) : 0;
          ctx.globalAlpha = Math.min(1, alpha);
          ctx.drawImage(atlas[step * GLYPHS.length + glyph], Math.round(col * cellW * dpr), row * cellH * dpr);
        }
      }
      ctx.globalAlpha = 1;
    }

    function resize() {
      const width = canvas!.clientWidth;
      if (width === 0) return;
      lastWidth = width;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      grid = sampleWord(width, getComputedStyle(document.body).fontFamily);
      const height = grid.rows * grid.cellH;
      canvas!.style.height = `${height}px`;
      canvas!.width = Math.ceil(width * dpr);
      canvas!.height = Math.ceil(height * dpr);
      const monoFontSize = Math.max(6, Math.round(grid.cellH * 0.8));
      atlas = createAtlas(`500 ${monoFontSize}px ${getComputedStyle(canvas!).fontFamily}`, grid.cellW, grid.cellH, dpr);
      draw(0);
    }

    function tick(now: number) {
      if (cancelled) return;
      frame = requestAnimationFrame(tick);
      if (!visible || now - lastDraw < FRAME_MS) return;
      lastDraw = now;
      draw(now / 1000);
    }

    Promise.all([document.fonts.load('700 100px "Geist"'), document.fonts.load('12px "Geist Mono"'), document.fonts.ready]).then(() => {
      if (cancelled) return;
      resize();
      if (!reducedMotion) frame = requestAnimationFrame(tick);
    });

    const resizeObserver = new ResizeObserver(() => {
      if (grid && canvas!.clientWidth !== lastWidth) resize();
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
  }, []);

  return <canvas ref={canvasRef} className='pointer-events-none block aspect-[100/30] w-full font-mono' />;
}

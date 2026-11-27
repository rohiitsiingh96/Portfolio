import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { personalInfo } from '../data/portfolioData';

const TILE_SIZE = 11; // Crisp square pixel block size in CSS px
const CORE_RADIUS = 38;
const OUTER_RADIUS = 88;

function cellHash(col: number, row: number): number {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export const HeroPortraitReveal: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bufferCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const robotImageRef = useRef<HTMLImageElement | null>(null);

  const shouldReduceMotion = useReducedMotion();
  const isCoarsePointerRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);

  const gridRef = useRef<{
    cols: number;
    rows: number;
    width: number;
    height: number;
    dpr: number;
    alphas: Float32Array;
  }>({
    cols: 0,
    rows: 0,
    width: 0,
    height: 0,
    dpr: 1,
    alphas: new Float32Array(0),
  });

  const pointerRef = useRef({
    x: -9999,
    y: -9999,
    inside: false,
  });

  useEffect(() => {
    if (shouldReduceMotion || !personalInfo.robotPortraitUrl) return;

    const coarseQuery = window.matchMedia('(pointer: coarse)');
    isCoarsePointerRef.current = coarseQuery.matches;

    const handlePointerMediaChange = (e: MediaQueryListEvent) => {
      isCoarsePointerRef.current = e.matches;
      if (e.matches) {
        pointerRef.current.inside = false;
      }
    };
    coarseQuery.addEventListener('change', handlePointerMediaChange);

    const syncCanvasAndBuffer = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      const robotImg = robotImageRef.current;
      if (!container || !canvas) return;

      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const cols = Math.ceil(width / TILE_SIZE);
      const rows = Math.ceil(height / TILE_SIZE);

      gridRef.current = {
        cols,
        rows,
        width,
        height,
        dpr,
        alphas: new Float32Array(cols * rows),
      };

      if (!bufferCanvasRef.current) {
        bufferCanvasRef.current = document.createElement('canvas');
      }
      const buffer = bufferCanvasRef.current;
      buffer.width = canvas.width;
      buffer.height = canvas.height;

      if (robotImg && robotImg.complete && robotImg.naturalWidth > 0) {
        const bCtx = buffer.getContext('2d');
        if (bCtx) {
          bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          bCtx.clearRect(0, 0, width, height);

          // Exact object-cover object-center crop calculation
          const imgRatio = robotImg.naturalWidth / robotImg.naturalHeight;
          const boxRatio = width / height;
          let drawW = width;
          let drawH = height;
          let offsetX = 0;
          let offsetY = 0;

          if (imgRatio > boxRatio) {
            drawH = height;
            drawW = height * imgRatio;
            offsetX = (width - drawW) / 2;
          } else {
            drawW = width;
            drawH = width / imgRatio;
            offsetY = (height - drawH) / 2;
          }

          bCtx.drawImage(robotImg, offsetX, offsetY, drawW, drawH);
        }
      }
    };

    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.src = personalInfo.robotPortraitUrl;
    img.onload = () => {
      robotImageRef.current = img;
      syncCanvasAndBuffer();
    };

    syncCanvasAndBuffer();

    const resizeObserver = new ResizeObserver(() => {
      syncCanvasAndBuffer();
    });
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      coarseQuery.removeEventListener('change', handlePointerMediaChange);
      resizeObserver.disconnect();
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [shouldReduceMotion]);

  const stepPixels = () => {
    const canvas = canvasRef.current;
    const buffer = bufferCanvasRef.current;
    const grid = gridRef.current;

    if (!canvas || !buffer || grid.cols === 0 || grid.rows === 0) {
      rafIdRef.current = null;
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      rafIdRef.current = null;
      return;
    }

    const { cols, rows, width, height, dpr, alphas } = grid;
    const { x: px, y: py, inside } = pointerRef.current;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let anyActive = false;

    for (let row = 0; row < rows; row++) {
      const cy = row * TILE_SIZE + TILE_SIZE * 0.5;
      for (let col = 0; col < cols; col++) {
        const idx = row * cols + col;
        let target = 0;

        if (inside) {
          const cx = col * TILE_SIZE + TILE_SIZE * 0.5;
          const dx = cx - px;
          const dy = cy - py;
          const dist = Math.hypot(dx, dy);

          if (dist <= CORE_RADIUS) {
            target = 1;
          } else if (dist <= OUTER_RADIUS) {
            const norm = (dist - CORE_RADIUS) / (OUTER_RADIUS - CORE_RADIUS);
            const h = cellHash(col, row);
            if (h > norm * 0.92) {
              // Quantized stepped pixel alpha for crisp digital blocks
              target = h > 0.62 ? 1 : 0.72;
            }
          }
        }

        let current = alphas[idx];
        if (target > current) {
          current += (target - current) * 0.48;
          if (target - current < 0.02) current = target;
        } else if (current > target) {
          current += (target - current) * 0.2;
          if (current - target < 0.015) current = target;
        }
        alphas[idx] = current;

        if (current > 0.02) {
          anyActive = true;

          const cssX = col * TILE_SIZE;
          const cssY = row * TILE_SIZE;
          const cssW = Math.min(TILE_SIZE, width - cssX);
          const cssH = Math.min(TILE_SIZE, height - cssY);

          const devX = Math.floor(cssX * dpr);
          const devY = Math.floor(cssY * dpr);
          const devW = Math.ceil(cssW * dpr);
          const devH = Math.ceil(cssH * dpr);

          if (devW > 0 && devH > 0) {
            ctx.globalAlpha = current;
            ctx.drawImage(buffer, devX, devY, devW, devH, devX, devY, devW, devH);

            // Subtle crisp tile seam on partial/scatter edge pixels
            if (current < 0.92 && cellHash(col + 3, row + 7) > 0.55) {
              ctx.globalAlpha = current * 0.35;
              ctx.strokeStyle = '#2D5A88';
              ctx.lineWidth = Math.max(1, dpr);
              ctx.strokeRect(devX + 0.5, devY + 0.5, devW - 1, devH - 1);
            }
          }
        }
      }
    }

    ctx.globalAlpha = 1;

    if (inside || anyActive) {
      rafIdRef.current = requestAnimationFrame(stepPixels);
    } else {
      rafIdRef.current = null;
    }
  };

  const ensureLoop = () => {
    if (rafIdRef.current === null) {
      rafIdRef.current = requestAnimationFrame(stepPixels);
    }
  };

  const updatePointer = (clientX: number, clientY: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    pointerRef.current.x = Math.max(0, Math.min(rect.width, clientX - rect.left));
    pointerRef.current.y = Math.max(0, Math.min(rect.height, clientY - rect.top));
  };

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || isCoarsePointerRef.current) return;
    if (event.pointerType !== 'mouse') return;
    updatePointer(event.clientX, event.clientY);
    pointerRef.current.inside = true;
    ensureLoop();
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || isCoarsePointerRef.current) return;
    if (event.pointerType !== 'mouse') return;
    updatePointer(event.clientX, event.clientY);
    pointerRef.current.inside = true;
    ensureLoop();
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    pointerRef.current.inside = false;
    ensureLoop();
  };

  const handlePointerCancel = () => {
    pointerRef.current.inside = false;
    ensureLoop();
  };

  return (
    <div className="w-full max-w-[350px] sm:max-w-[375px] lg:ml-auto lg:mr-0">
      <div
        ref={containerRef}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerCancel}
        className="relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 select-none"
      >
        {/* Base Layer: Original Human Photograph */}
        <img
          src={personalInfo.humanPortraitUrl}
          alt="Portrait of Rohit Raj"
          referrerPolicy="no-referrer"
          draggable={false}
          className="pointer-events-none block h-full w-full object-cover object-center"
        />

        {/* Pixelated Local Robotic Reveal Canvas */}
        {!shouldReduceMotion && personalInfo.robotPortraitUrl && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 block h-full w-full"
          />
        )}
      </div>
    </div>
  );
};

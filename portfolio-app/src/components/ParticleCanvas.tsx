import { useEffect, useRef } from 'react';

export type ParticleVariant = 'hero' | 'diamonds' | 'trails' | 'hexagons' | 'orbits';

interface ParticleCanvasProps {
  variant: ParticleVariant;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
  starKind: 'four' | 'five';
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerR: number,
  innerR: number
) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    const radius = i % 2 === 0 ? outerR : innerR;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function drawFivePointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerR: number,
  innerR: number
) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const radius = i % 2 === 0 ? outerR : innerR;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function ParticleCanvas({ variant, className = '' }: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let animationId = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const isDarkTheme = () => {
      const meta = document.querySelector('meta[name="color-scheme"]')?.getAttribute('content');
      if (meta === 'dark') return true;
      if (meta === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const paletteDark = ['#38BDF8', '#7DD3FC', '#A78BFA', '#818CF8', '#F59E0B'];
    const paletteLight = ['#0284C7', '#2563EB', '#6366F1', '#818CF8', '#D97706'];

    const countMap: Record<ParticleVariant, number> = {
      hero: 140,
      diamonds: 36,
      trails: 26,
      hexagons: 34,
      orbits: 32,
    };

    const count = countMap[variant];
    const items: Particle[] = Array.from({ length: count }, (_, i) => {
      const biasRight =
        variant === 'hero'
          ? i % 5 !== 0
            ? 0.36 + Math.random() * 0.62
            : Math.random() * 0.45
          : Math.random();
      return {
        x: biasRight * (width || 1200),
        y: Math.random() * (height || 700),
        vx: (Math.random() - 0.5) * (variant === 'hero' ? 0.42 : 0.28),
        vy: variant === 'trails' ? 0.55 + Math.random() * 0.75 : (Math.random() - 0.5) * 0.32,
        r: variant === 'hero' ? 2.4 + Math.random() * 4.4 : 5 + Math.random() * 11,
        alpha: variant === 'hero' ? 0.38 + Math.random() * 0.55 : 0.26 + Math.random() * 0.45,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.02 + Math.random() * 0.035,
        starKind: i % 3 === 0 ? 'five' : 'four',
      };
    });

    const onPointerMove = (e: PointerEvent) => {
      if (variant !== 'hero') return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const parent = canvas.parentElement;
    if (variant === 'hero' && parent) {
      parent.addEventListener('pointermove', onPointerMove, { passive: true });
      parent.addEventListener('pointerleave', onPointerLeave);
    }

    window.addEventListener('resize', resize);

    const drawShape = (item: Particle, index: number, dark: boolean) => {
      const palette = dark ? paletteDark : paletteLight;
      const color = palette[index % palette.length];
      const twinkle = variant === 'hero' ? 0.68 + 0.32 * Math.sin(item.twinklePhase) : 1;

      ctx.save();
      ctx.globalAlpha = (dark ? item.alpha : item.alpha * 0.8) * twinkle;
      ctx.strokeStyle = color;
      ctx.fillStyle = color;

      if (variant === 'hero') {
        if (item.r > 4.2) {
          ctx.shadowColor = color;
          ctx.shadowBlur = dark ? 10 : 6;
        }
        if (item.starKind === 'four') {
          drawFourPointStar(ctx, item.x, item.y, item.r, item.r * 0.32);
        } else {
          drawFivePointStar(ctx, item.x, item.y, item.r * 0.92, item.r * 0.4);
        }
      } else if (variant === 'diamonds') {
        ctx.translate(item.x, item.y);
        ctx.rotate(Math.PI / 4);
        ctx.lineWidth = 1.3;
        if (index % 2 === 0) {
          ctx.strokeRect(-item.r / 2, -item.r / 2, item.r, item.r);
        } else {
          ctx.globalAlpha *= 0.5;
          ctx.fillRect(-item.r / 2.5, -item.r / 2.5, item.r / 1.25, item.r / 1.25);
        }
      } else if (variant === 'trails') {
        const grad = ctx.createLinearGradient(item.x, item.y - 48, item.x, item.y);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(1, color);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(item.x, item.y - 48);
        ctx.lineTo(item.x, item.y);
        ctx.stroke();
        drawFourPointStar(ctx, item.x, item.y, 3.2, 1.1);
      } else if (variant === 'hexagons') {
        ctx.translate(item.x, item.y);
        ctx.lineWidth = 1.2;
        if (index % 3 === 0) {
          const s = item.r * 0.58;
          ctx.beginPath();
          ctx.moveTo(-s, 0);
          ctx.lineTo(s, 0);
          ctx.moveTo(0, -s);
          ctx.lineTo(0, s);
          ctx.stroke();
        } else {
          ctx.beginPath();
          for (let a = 0; a < 6; a++) {
            const angle = (Math.PI / 3) * a;
            const px = Math.cos(angle) * item.r * 0.72;
            const py = Math.sin(angle) * item.r * 0.72;
            if (a === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.stroke();
        }
      } else if (variant === 'orbits') {
        ctx.lineWidth = 1.2;
        if (index % 3 === 0) {
          ctx.beginPath();
          ctx.arc(item.x, item.y, item.r * 1.45, 0, Math.PI * 2);
          ctx.stroke();
          drawFourPointStar(ctx, item.x, item.y, 3.4, 1.2);
        } else {
          ctx.beginPath();
          ctx.moveTo(item.x, item.y - item.r * 0.72);
          ctx.lineTo(item.x + item.r * 0.68, item.y + item.r * 0.52);
          ctx.lineTo(item.x - item.r * 0.68, item.y + item.r * 0.52);
          ctx.closePath();
          ctx.globalAlpha *= 0.45;
          ctx.fill();
        }
      }
      ctx.restore();
    };

    const renderFrame = () => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      const dark = isDarkTheme();

      if (variant === 'hero') {
        for (let i = 0; i < items.length; i++) {
          const a = items[i];
          if (!reducedMotion) {
            a.twinklePhase += a.twinkleSpeed;
            if (pointer.active) {
              const dx = a.x - pointer.x;
              const dy = a.y - pointer.y;
              const dist = Math.hypot(dx, dy);
              if (dist > 0 && dist < 155) {
                const force = (155 - dist) / 155;
                a.x += (dx / dist) * force * 2.8;
                a.y += (dy / dist) * force * 2.8;
              }
            }
            a.x += a.vx;
            a.y += a.vy;
            if (a.x < 0) a.x = width;
            if (a.x > width) a.x = 0;
            if (a.y < 0) a.y = height;
            if (a.y > height) a.y = 0;
          }

          for (let j = i + 1; j < items.length; j++) {
            const b = items[j];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < 92) {
              ctx.save();
              ctx.strokeStyle = dark ? 'rgba(125, 211, 252, 0.16)' : 'rgba(59, 130, 246, 0.18)';
              ctx.lineWidth = 0.8;
              ctx.globalAlpha = (1 - d / 92) * 0.72;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
              ctx.restore();
            }
          }
          drawShape(a, i, dark);
        }
      } else {
        for (let i = 0; i < items.length; i++) {
          const a = items[i];
          if (!reducedMotion) {
            a.x += a.vx;
            a.y += a.vy;
            if (a.x < -30) a.x = width + 30;
            if (a.x > width + 30) a.x = -30;
            if (a.y < -52) a.y = height + 52;
            if (a.y > height + 52) a.y = -52;
          }
          drawShape(a, i, dark);
        }
      }

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      if (variant === 'hero' && parent) {
        parent.removeEventListener('pointermove', onPointerMove);
        parent.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}

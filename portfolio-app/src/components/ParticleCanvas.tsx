import { useEffect, useRef } from 'react';

export type ParticleVariant = 'hero' | 'diamonds' | 'trails' | 'hexagons' | 'orbits';

interface ParticleCanvasProps {
  variant: ParticleVariant;
  className?: string;
}

interface Star3D {
  // Base 3D anchor in normalized centered space
  baseX: number;
  baseY: number;
  baseZ: number;
  // Current displaced 3D position
  x: number;
  y: number;
  z: number;
  // Scatter velocity
  vx: number;
  vy: number;
  vz: number;
  // Intrinsic drift
  driftAngle: number;
  driftSpeed: number;
  driftRadius: number;
  rotation: number;
  rotSpeed: number;
  size: number;
  alpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
  starKind: 'four' | 'five';
  colorIndex: number;
}

interface AmbientParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerR: number,
  innerR: number,
  rotation = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    const radius = i % 2 === 0 ? outerR : innerR;
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawFivePointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerR: number,
  innerR: number,
  rotation = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const radius = i % 2 === 0 ? outerR : innerR;
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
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
    let inViewport = true;

    const pointer = { x: -9999, y: -9999, normX: 0, normY: 0, active: false };
    const cameraTilt = { x: 0, y: 0 };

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

    const paletteDark = ['#38BDF8', '#7DD3FC', '#A78BFA', '#818CF8', '#FBBF24'];
    const paletteLight = ['#0284C7', '#2563EB', '#4F46E5', '#6366F1', '#D97706'];

    // 3D Starfield for Hero
    const focalLength = 420;
    const starCount = 155;
    const stars3D: Star3D[] =
      variant === 'hero'
        ? Array.from({ length: starCount }, (_, i) => {
            const spreadW = (width || 1200) * 1.15;
            const spreadH = (height || 700) * 1.15;
            // Bias slightly richer toward center-right behind the portrait while covering full hero
            const bx =
              i % 4 !== 0
                ? (Math.random() - 0.35) * spreadW * 0.9
                : (Math.random() - 0.5) * spreadW;
            const by = (Math.random() - 0.5) * spreadH;
            const bz = 80 + Math.random() * 680;
            return {
              baseX: bx,
              baseY: by,
              baseZ: bz,
              x: bx,
              y: by,
              z: bz,
              vx: 0,
              vy: 0,
              vz: 0,
              driftAngle: Math.random() * Math.PI * 2,
              driftSpeed: 0.006 + Math.random() * 0.012,
              driftRadius: 6 + Math.random() * 14,
              rotation: Math.random() * Math.PI * 2,
              rotSpeed: (Math.random() - 0.5) * 0.018,
              size: 3.4 + Math.random() * 6.2,
              alpha: 0.45 + Math.random() * 0.55,
              twinklePhase: Math.random() * Math.PI * 2,
              twinkleSpeed: 0.025 + Math.random() * 0.04,
              starKind: i % 3 === 0 ? 'five' : 'four',
              colorIndex: i,
            };
          })
        : [];

    // Ambient particles for other sections
    const ambientCountMap: Record<Exclude<ParticleVariant, 'hero'>, number> = {
      diamonds: 32,
      trails: 24,
      hexagons: 30,
      orbits: 28,
    };

    const ambientItems: AmbientParticle[] =
      variant !== 'hero'
        ? Array.from({ length: ambientCountMap[variant] }, () => ({
            x: Math.random() * (width || 1200),
            y: Math.random() * (height || 700),
            vx: (Math.random() - 0.5) * 0.28,
            vy: variant === 'trails' ? 0.55 + Math.random() * 0.75 : (Math.random() - 0.5) * 0.3,
            r: 5 + Math.random() * 10,
            alpha: 0.24 + Math.random() * 0.42,
          }))
        : [];

    const onPointerMove = (e: PointerEvent) => {
      if (variant !== 'hero') return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.normX = (pointer.x / Math.max(1, width) - 0.5) * 2;
      pointer.normY = (pointer.y / Math.max(1, height) - 0.5) * 2;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.normX = 0;
      pointer.normY = 0;
    };

    const parent = canvas.parentElement;
    if (variant === 'hero' && parent) {
      parent.addEventListener('pointermove', onPointerMove, { passive: true });
      parent.addEventListener('pointerleave', onPointerLeave);
    }

    window.addEventListener('resize', resize);

    const drawAmbientShape = (item: AmbientParticle, index: number, dark: boolean) => {
      const palette = dark ? paletteDark : paletteLight;
      const color = palette[index % palette.length];

      ctx.save();
      ctx.globalAlpha = dark ? item.alpha : item.alpha * 0.75;
      ctx.strokeStyle = color;
      ctx.fillStyle = color;

      if (variant === 'diamonds') {
        ctx.translate(item.x, item.y);
        ctx.rotate(Math.PI / 4);
        ctx.lineWidth = 1.3;
        if (index % 2 === 0) {
          ctx.strokeRect(-item.r / 2, -item.r / 2, item.r, item.r);
        } else {
          ctx.globalAlpha *= 0.45;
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
      if (!width || !height || !inViewport) return;
      ctx.clearRect(0, 0, width, height);
      const dark = isDarkTheme();
      const palette = dark ? paletteDark : paletteLight;

      if (variant === 'hero') {
        const cx = width / 2;
        const cy = height / 2;

        // Smooth 3D camera parallax tilt toward pointer
        cameraTilt.x += (pointer.normX * 36 - cameraTilt.x) * 0.06;
        cameraTilt.y += (pointer.normY * 26 - cameraTilt.y) * 0.06;

        const projected: Array<{
          star: Star3D;
          sx: number;
          sy: number;
          scale: number;
          depthAlpha: number;
        }> = [];

        for (let i = 0; i < stars3D.length; i++) {
          const s = stars3D[i];

          if (!reducedMotion) {
            s.twinklePhase += s.twinkleSpeed;
            s.driftAngle += s.driftSpeed;
            s.rotation += s.rotSpeed;

            // Gentle 3D orbital drift around home anchor
            const targetX = s.baseX + Math.cos(s.driftAngle) * s.driftRadius;
            const targetY = s.baseY + Math.sin(s.driftAngle * 0.85) * s.driftRadius;
            const targetZ = s.baseZ + Math.sin(s.driftAngle * 0.6) * 24;

            // Project current position to check 2D cursor proximity
            const currScale = focalLength / (focalLength + Math.max(40, s.z));
            const currSx = cx + (s.x - cameraTilt.x * (1 - currScale)) * currScale;
            const currSy = cy + (s.y - cameraTilt.y * (1 - currScale)) * currScale;

            // Strong 3D cursor scatter/burst physics
            if (pointer.active) {
              const dx = currSx - pointer.x;
              const dy = currSy - pointer.y;
              const dist = Math.hypot(dx, dy);
              const blastRadius = 175;
              if (dist > 0.001 && dist < blastRadius) {
                const strength = Math.pow((blastRadius - dist) / blastRadius, 1.4);
                const nx = dx / dist;
                const ny = dy / dist;
                // Radial burst + slight tangential swirl + 3D Z scatter
                s.vx += (nx * 5.8 - ny * 1.4) * strength / Math.max(0.35, currScale);
                s.vy += (ny * 5.8 + nx * 1.4) * strength / Math.max(0.35, currScale);
                s.vz += (s.colorIndex % 2 === 0 ? -1 : 1) * 8.5 * strength;
                s.rotSpeed += (s.colorIndex % 2 === 0 ? 0.012 : -0.012) * strength;
              }
            }

            // Spring return to home 3D anchor + viscous damping
            s.vx += (targetX - s.x) * 0.022;
            s.vy += (targetY - s.y) * 0.022;
            s.vz += (targetZ - s.z) * 0.025;

            s.vx *= 0.89;
            s.vy *= 0.89;
            s.vz *= 0.88;
            s.rotSpeed *= 0.985;
            if (Math.abs(s.rotSpeed) < 0.004) {
              s.rotSpeed = (s.colorIndex % 2 === 0 ? 1 : -1) * 0.006;
            }

            s.x += s.vx;
            s.y += s.vy;
            s.z = Math.max(45, Math.min(920, s.z + s.vz));
          }

          const scale = focalLength / (focalLength + s.z);
          const parallaxFactor = 1 - scale * 0.6;
          const sx = cx + s.x * scale - cameraTilt.x * parallaxFactor;
          const sy = cy + s.y * scale - cameraTilt.y * parallaxFactor;
          const depthAlpha = Math.min(1, Math.max(0.18, scale * 1.25));

          if (sx > -40 && sx < width + 40 && sy > -40 && sy < height + 40) {
            projected.push({ star: s, sx, sy, scale, depthAlpha });
          }
        }

        // Depth-sort back-to-front for authentic 3D layering
        projected.sort((a, b) => b.star.z - a.star.z);

        // Draw subtle 3D depth-aware constellation filaments between nearby stars
        for (let i = 0; i < projected.length; i++) {
          const a = projected[i];
          for (let j = i + 1; j < projected.length; j++) {
            const b = projected[j];
            if (Math.abs(a.star.z - b.star.z) > 150) continue;
            const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
            if (d < 98) {
              ctx.save();
              ctx.strokeStyle = dark
                ? 'rgba(125, 211, 252, 0.22)'
                : 'rgba(37, 99, 235, 0.2)';
              ctx.lineWidth = 0.85 * Math.min(a.scale, b.scale);
              ctx.globalAlpha = (1 - d / 98) * 0.65 * Math.min(a.depthAlpha, b.depthAlpha);
              ctx.beginPath();
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(b.sx, b.sy);
              ctx.stroke();
              ctx.restore();
            }
          }
        }

        // Render 3D volumetric star shapes
        for (let i = 0; i < projected.length; i++) {
          const { star, sx, sy, scale, depthAlpha } = projected[i];
          const color = palette[star.colorIndex % palette.length];
          const twinkle = 0.72 + 0.28 * Math.sin(star.twinklePhase);
          const outerR = Math.max(1.8, star.size * scale * 1.55);

          ctx.save();
          ctx.globalAlpha = (dark ? star.alpha : star.alpha * 0.88) * depthAlpha * twinkle;
          ctx.fillStyle = color;

          // Soft 3D depth halo for foreground stars
          if (outerR > 3.8) {
            ctx.shadowColor = color;
            ctx.shadowBlur = dark ? 14 * scale : 8 * scale;
          }

          if (star.starKind === 'four') {
            drawFourPointStar(ctx, sx, sy, outerR, outerR * 0.28, star.rotation);
          } else {
            drawFivePointStar(ctx, sx, sy, outerR * 0.95, outerR * 0.38, star.rotation);
          }

          // Bright specular inner core to give 3D faceted crystal/star depth
          if (outerR > 3.2) {
            ctx.shadowBlur = 0;
            ctx.globalAlpha *= 0.85;
            ctx.fillStyle = dark ? '#FFFFFF' : '#F8FAFC';
            drawFourPointStar(ctx, sx, sy, outerR * 0.42, outerR * 0.14, star.rotation);
          }

          ctx.restore();
        }
      } else {
        for (let i = 0; i < ambientItems.length; i++) {
          const a = ambientItems[i];
          if (!reducedMotion) {
            a.x += a.vx;
            a.y += a.vy;
            if (a.x < -30) a.x = width + 30;
            if (a.x > width + 30) a.x = -30;
            if (a.y < -52) a.y = height + 52;
            if (a.y > height + 52) a.y = -52;
          }
          drawAmbientShape(a, i, dark);
        }
      }

      if (!reducedMotion && inViewport) {
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      if (!entry || entry.isIntersecting === inViewport) return;
      inViewport = entry.isIntersecting;
      if (inViewport) {
        if (!reducedMotion && !animationId) renderFrame();
      } else if (animationId) {
        window.cancelAnimationFrame(animationId);
        animationId = 0;
      }
    }, { rootMargin: '0px' });
    visibilityObserver.observe(canvas.parentElement ?? canvas);

    renderFrame();

    return () => {
      visibilityObserver.disconnect();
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

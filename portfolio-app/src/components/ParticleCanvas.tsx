import { useEffect, useRef } from 'react';

export type ParticleVariant = 'hero' | 'diamonds' | 'trails' | 'hexagons' | 'orbits';

interface ParticleCanvasProps {
  variant: ParticleVariant;
  className?: string;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface MorphStarParticle {
  starNorm: Vec3;
  cloudNorm: Vec3;
  dx: number;
  dy: number;
  dz: number;
  vx: number;
  vy: number;
  vz: number;
  floatPhase: number;
  floatSpeed: number;
  floatAmp: number;
  radius: number;
  baseAlpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
  colorIndex: number;
  isAmbientDust: boolean;
}

interface AmbientParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  rot: number;
  rotSpeed: number;
}

/**
 * Generates normalized 3D coordinates along the edges, ridges, and core
 * of a faceted 5-point 3D star (stellated decahedron).
 */
function build3DStarGeometryPoints(): Vec3[] {
  const outerR = 1.0;
  const innerR = 0.43;
  const apexZ = 0.36;
  const frontApex: Vec3 = { x: 0, y: 0, z: apexZ };
  const backApex: Vec3 = { x: 0, y: 0, z: -apexZ };

  const ring: Vec3[] = [];
  for (let i = 0; i < 10; i++) {
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    ring.push({
      x: Math.cos(angle) * r,
      y: Math.sin(angle) * r,
      z: 0,
    });
  }

  const edges: Array<[Vec3, Vec3]> = [];
  for (let i = 0; i < 10; i++) {
    const curr = ring[i];
    const next = ring[(i + 1) % 10];
    edges.push([curr, next]);
    edges.push([curr, frontApex]);
    edges.push([curr, backApex]);
  }

  const points: Vec3[] = [];
  const samplesPerEdge = 6;
  for (const [a, b] of edges) {
    for (let s = 0; s < samplesPerEdge; s++) {
      const t = s / samplesPerEdge;
      points.push({
        x: a.x + (b.x - a.x) * t + (Math.random() - 0.5) * 0.03,
        y: a.y + (b.y - a.y) * t + (Math.random() - 0.5) * 0.03,
        z: a.z + (b.z - a.z) * t + (Math.random() - 0.5) * 0.03,
      });
    }
  }

  for (let i = 0; i < 10; i++) {
    const v = ring[i];
    points.push({ x: v.x * 0.62, y: v.y * 0.62, z: (Math.random() - 0.5) * 0.14 });
  }
  points.push(frontApex, backApex, { x: 0, y: 0, z: 0 });

  return points;
}

function rotate3D(p: Vec3, rx: number, ry: number, rz: number): Vec3 {
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y1 = p.y * cosX - p.z * sinX;
  const z1 = p.y * sinX + p.z * cosX;

  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x2 = p.x * cosY + z1 * sinY;
  const z2 = -p.x * sinY + z1 * cosY;

  const cosZ = Math.cos(rz);
  const sinZ = Math.sin(rz);
  const x3 = x2 * cosZ - y1 * sinZ;
  const y3 = x2 * sinZ + y1 * cosZ;

  return { x: x3, y: y3, z: z2 };
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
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
    let elapsed = 0;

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

    // Soft yet distinct sky-aqua, lavender-indigo & warm amber-gold palettes
    const paletteDark = ['#7DD3FC', '#38BDF8', '#C4B5FD', '#FDE68A', '#FBBF24', '#E0F2FE'];
    const paletteLight = ['#0284C7', '#0EA5E9', '#4F46E5', '#D97706', '#F59E0B', '#2563EB'];

    const heroParticles: MorphStarParticle[] = [];
    if (variant === 'hero') {
      const starPoints = build3DStarGeometryPoints();
      const isCompact = (width || 1200) < 768;
      const starParticles = isCompact ? starPoints.filter((_, i) => i % 2 === 0) : starPoints;

      for (let i = 0; i < starParticles.length; i++) {
        const sp = starParticles[i];
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const cloudR = 1.15 + Math.random() * 1.25;
        heroParticles.push({
          starNorm: sp,
          cloudNorm: {
            x: Math.sin(phi) * Math.cos(theta) * cloudR * 1.25,
            y: Math.sin(phi) * Math.sin(theta) * cloudR * 0.9,
            z: Math.cos(phi) * cloudR * 0.85,
          },
          dx: 0,
          dy: 0,
          dz: 0,
          vx: 0,
          vy: 0,
          vz: 0,
          floatPhase: Math.random() * Math.PI * 2,
          floatSpeed: 0.014 + Math.random() * 0.016,
          floatAmp: 3 + Math.random() * 5.5,
          radius: 1.7 + Math.random() * 2.2,
          baseAlpha: 0.56 + Math.random() * 0.34,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.02 + Math.random() * 0.03,
          colorIndex: i,
          isAmbientDust: false,
        });
      }

      const dustCount = isCompact ? 26 : 48;
      for (let i = 0; i < dustCount; i++) {
        const rx = (Math.random() - 0.5) * 4.2;
        const ry = (Math.random() - 0.5) * 2.6;
        const rz = (Math.random() - 0.5) * 1.8;
        heroParticles.push({
          starNorm: { x: rx, y: ry, z: rz },
          cloudNorm: { x: rx * 1.1, y: ry * 1.1, z: rz },
          dx: 0,
          dy: 0,
          dz: 0,
          vx: 0,
          vy: 0,
          vz: 0,
          floatPhase: Math.random() * Math.PI * 2,
          floatSpeed: 0.009 + Math.random() * 0.012,
          floatAmp: 8 + Math.random() * 14,
          radius: 1.4 + Math.random() * 2.0,
          baseAlpha: 0.3 + Math.random() * 0.3,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.015 + Math.random() * 0.025,
          colorIndex: i + 2,
          isAmbientDust: true,
        });
      }
    }

    // Crisp, visible ambient particles for all content sections
    const ambientCountMap: Record<Exclude<ParticleVariant, 'hero'>, number> = {
      diamonds: 34,
      trails: 26,
      hexagons: 30,
      orbits: 28,
    };

    const ambientItems: AmbientParticle[] =
      variant !== 'hero'
        ? Array.from({ length: ambientCountMap[variant] }, () => ({
            x: Math.random() * (width || 1200),
            y: Math.random() * (height || 700),
            vx: (Math.random() - 0.5) * 0.32,
            vy: variant === 'trails' ? 0.55 + Math.random() * 0.65 : (Math.random() - 0.5) * 0.3,
            r: 5.5 + Math.random() * 9.5,
            alpha: 0.34 + Math.random() * 0.32,
            rot: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.01,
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
      ctx.globalAlpha = dark ? item.alpha : item.alpha * 0.85;
      ctx.strokeStyle = color;
      ctx.fillStyle = color;

      if (variant === 'diamonds') {
        ctx.translate(item.x, item.y);
        ctx.rotate(Math.PI / 4 + item.rot);
        ctx.lineWidth = 1.4;
        if (index % 2 === 0) {
          ctx.strokeRect(-item.r / 2, -item.r / 2, item.r, item.r);
        } else {
          ctx.globalAlpha *= 0.48;
          ctx.fillRect(-item.r / 2.4, -item.r / 2.4, item.r / 1.2, item.r / 1.2);
        }
      } else if (variant === 'trails') {
        const grad = ctx.createLinearGradient(item.x, item.y - 44, item.x, item.y);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(1, color);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(item.x, item.y - 44);
        ctx.lineTo(item.x, item.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(item.x, item.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      } else if (variant === 'hexagons') {
        ctx.translate(item.x, item.y);
        ctx.rotate(item.rot);
        ctx.lineWidth = 1.35;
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
        if (index % 3 === 0) {
          ctx.globalAlpha *= 0.25;
          ctx.fill();
        }
      } else if (variant === 'orbits') {
        ctx.lineWidth = 1.35;
        ctx.beginPath();
        ctx.arc(item.x, item.y, item.r * 1.25, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(item.x, item.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const renderFrame = () => {
      if (!width || !height || !inViewport) return;
      ctx.clearRect(0, 0, width, height);
      const dark = isDarkTheme();
      const palette = dark ? paletteDark : paletteLight;

      if (variant === 'hero') {
        if (!reducedMotion) {
          elapsed += 0.016;
        }

        const isDesktop = width >= 1024;
        // Place the 3D star formation right BETWEEN the left text column and the right portrait image
        const anchorX = isDesktop ? width * 0.54 : width * 0.5;
        const anchorY = isDesktop ? height * 0.48 : height * 0.56;
        const starScale = isDesktop
          ? Math.min(width * 0.14, height * 0.30, 178)
          : Math.min(width * 0.28, height * 0.22, 130);
        const focalLength = 520;

        const targetTiltX = pointer.active ? pointer.normX * 26 : 0;
        const targetTiltY = pointer.active ? pointer.normY * 18 : 0;
        cameraTilt.x += (targetTiltX - cameraTilt.x) * 0.055;
        cameraTilt.y += (targetTiltY - cameraTilt.y) * 0.055;

        const intro = reducedMotion ? 1 : Math.min(1, elapsed / 2.0);
        const cycle = reducedMotion ? 1 : 0.89 + 0.11 * Math.cos(elapsed * 0.45);
        const morphFactor = easeInOutCubic(intro) * cycle;

        const rotY = reducedMotion ? 0.35 : elapsed * 0.36 + cameraTilt.x * 0.008;
        const rotX = reducedMotion ? 0.22 : Math.sin(elapsed * 0.28) * 0.28 - cameraTilt.y * 0.008;
        const rotZ = reducedMotion ? 0.08 : Math.sin(elapsed * 0.2) * 0.14;

        const projected: Array<{
          p: MorphStarParticle;
          sx: number;
          sy: number;
          zDepth: number;
          persp: number;
        }> = [];

        for (let i = 0; i < heroParticles.length; i++) {
          const p = heroParticles[i];

          if (!reducedMotion) {
            p.floatPhase += p.floatSpeed;
            p.twinklePhase += p.twinkleSpeed;
          }

          const blended: Vec3 = p.isAmbientDust
            ? p.cloudNorm
            : {
                x: p.cloudNorm.x + (p.starNorm.x - p.cloudNorm.x) * morphFactor,
                y: p.cloudNorm.y + (p.starNorm.y - p.cloudNorm.y) * morphFactor,
                z: p.cloudNorm.z + (p.starNorm.z - p.cloudNorm.z) * morphFactor,
              };

          const rotated = p.isAmbientDust
            ? rotate3D(blended, rotX * 0.35, rotY * 0.22, rotZ * 0.2)
            : rotate3D(blended, rotX, rotY, rotZ);

          const floatX = Math.cos(p.floatPhase) * p.floatAmp;
          const floatY = Math.sin(p.floatPhase * 0.85) * p.floatAmp;
          const floatZ = Math.sin(p.floatPhase * 0.6) * (p.floatAmp * 0.75);

          const targetWorldX = rotated.x * starScale + floatX;
          const targetWorldY = rotated.y * starScale + floatY;
          const targetWorldZ = rotated.z * starScale + floatZ;

          const worldZ = targetWorldZ + p.dz;
          const persp = focalLength / (focalLength + Math.max(-220, worldZ) + 280);
          const preSx = anchorX + (targetWorldX + p.dx - cameraTilt.x * (1 - persp * 0.5)) * persp;
          const preSy = anchorY + (targetWorldY + p.dy - cameraTilt.y * (1 - persp * 0.5)) * persp;

          if (!reducedMotion && pointer.active) {
            const diffX = preSx - pointer.x;
            const diffY = preSy - pointer.y;
            const dist = Math.hypot(diffX, diffY);
            const scatterRadius = isDesktop ? 145 : 100;

            if (dist > 0.001 && dist < scatterRadius) {
              const force = Math.pow((scatterRadius - dist) / scatterRadius, 1.45);
              const nx = diffX / dist;
              const ny = diffY / dist;
              p.vx += (nx * 4.5 - ny * 1.1) * force;
              p.vy += (ny * 4.5 + nx * 1.1) * force;
              p.vz += (p.colorIndex % 2 === 0 ? -1 : 1) * 3.6 * force;
            }
          }

          if (!reducedMotion) {
            p.vx += -p.dx * 0.036;
            p.vy += -p.dy * 0.036;
            p.vz += -p.dz * 0.036;
            p.vx *= 0.88;
            p.vy *= 0.88;
            p.vz *= 0.88;
            p.dx += p.vx;
            p.dy += p.vy;
            p.dz += p.vz;
          }

          const finalX = targetWorldX + p.dx;
          const finalY = targetWorldY + p.dy;
          const finalZ = targetWorldZ + p.dz;
          const finalPersp = focalLength / (focalLength + Math.max(-220, finalZ) + 280);

          const sx = anchorX + finalX * finalPersp - cameraTilt.x * (1 - finalPersp * 0.5);
          const sy = anchorY + finalY * finalPersp - cameraTilt.y * (1 - finalPersp * 0.5);

          if (sx > -30 && sx < width + 30 && sy > -30 && sy < height + 30) {
            projected.push({ p, sx, sy, zDepth: finalZ, persp: finalPersp });
          }
        }

        projected.sort((a, b) => a.zDepth - b.zDepth);

        const themeAlphaScale = dark ? 0.96 : 0.82;
        const viewportAlphaScale = isDesktop ? 1 : 0.72;

        for (let i = 0; i < projected.length; i++) {
          const { p, sx, sy, persp } = projected[i];
          const color = palette[p.colorIndex % palette.length];
          const twinkle = 0.78 + 0.22 * Math.sin(p.twinklePhase);
          const depthOpacity = Math.min(1, Math.max(0.32, persp * 1.15));

          // Softly fade only over the left text region so text stays ultra-readable while the star shines in the middle gap
          const leftReadabilityFade =
            isDesktop && sx < width * 0.36
              ? Math.max(0.22, sx / (width * 0.36))
              : 1;

          const r = Math.max(1.2, p.radius * persp * 1.2);
          const alpha =
            p.baseAlpha * depthOpacity * twinkle * themeAlphaScale * viewportAlphaScale * leftReadabilityFade;

          ctx.save();
          ctx.fillStyle = color;

          ctx.globalAlpha = alpha * 0.26;
          ctx.beginPath();
          ctx.arc(sx, sy, r * 2.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(sx, sy, r, 0, Math.PI * 2);
          ctx.fill();

          if (r > 1.8 && !p.isAmbientDust) {
            ctx.globalAlpha = alpha * 0.55;
            ctx.fillStyle = dark ? '#FFFFFF' : '#F8FAFC';
            ctx.beginPath();
            ctx.arc(sx, sy, r * 0.42, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        }
      } else {
        for (let i = 0; i < ambientItems.length; i++) {
          const a = ambientItems[i];
          if (!reducedMotion) {
            a.x += a.vx;
            a.y += a.vy;
            a.rot += a.rotSpeed;
            if (a.x < -30) a.x = width + 30;
            if (a.x > width + 30) a.x = -30;
            if (a.y < -44) a.y = height + 44;
            if (a.y > height + 44) a.y = -44;
          }
          drawAmbientShape(a, i, dark);
        }
      }

      if (!reducedMotion && inViewport) {
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry || entry.isIntersecting === inViewport) return;
        inViewport = entry.isIntersecting;
        if (inViewport) {
          if (!reducedMotion && !animationId) renderFrame();
        } else if (animationId) {
          window.cancelAnimationFrame(animationId);
          animationId = 0;
        }
      },
      { rootMargin: '0px' }
    );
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

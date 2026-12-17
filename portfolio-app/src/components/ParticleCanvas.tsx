import { useEffect, useRef } from 'react';

export type ParticleVariant =
  | 'hero'
  | 'diamonds'
  | 'trails'
  | 'sparkles'
  | 'hexagons'
  | 'orbits'
  | 'triangles'
  | 'bokeh';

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
  phase: number;
}

/**
 * Generates normalized 3D coordinates along the edges, ridges, and core
 * of a faceted 5-point 3D star (stellated decahedron).
 */
function build3DStarGeometryPoints(): Vec3[] {
  const outerR = 1.0;
  const innerR = 0.42;
  const apexZ = 0.38;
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
  const samplesPerEdge = 7;
  for (const [a, b] of edges) {
    for (let s = 0; s < samplesPerEdge; s++) {
      const t = s / samplesPerEdge;
      points.push({
        x: a.x + (b.x - a.x) * t + (Math.random() - 0.5) * 0.028,
        y: a.y + (b.y - a.y) * t + (Math.random() - 0.5) * 0.028,
        z: a.z + (b.z - a.z) * t + (Math.random() - 0.5) * 0.028,
      });
    }
  }

  for (let i = 0; i < 10; i++) {
    const v = ring[i];
    points.push({ x: v.x * 0.58, y: v.y * 0.58, z: (Math.random() - 0.5) * 0.14 });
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

function drawFourPointSparkle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerR: number,
  innerR: number,
  rot: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const r = i % 2 === 0 ? outerR : innerR;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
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

    // Soft light-colored star particles for Hero (pale sky, soft pearl, pastel lavender, warm soft gold)
    const heroLightColorsDark = ['#E0F2FE', '#BAE6FD', '#FDE68A', '#DDD6FE', '#FEF3C7', '#A5F3FC'];
    const heroLightColorsLight = ['#38BDF8', '#60A5FA', '#FBBF24', '#A78BFA', '#7DD3FC', '#F59E0B'];

    // Crisp visible palettes for sections
    const sectionPaletteDark = ['#38BDF8', '#7DD3FC', '#A78BFA', '#FBBF24', '#34D399'];
    const sectionPaletteLight = ['#0284C7', '#2563EB', '#6366F1', '#D97706', '#059669'];

    const heroParticles: MorphStarParticle[] = [];
    if (variant === 'hero') {
      const starPoints = build3DStarGeometryPoints();
      const isCompact = (width || 1200) < 768;
      const starParticles = isCompact ? starPoints.filter((_, i) => i % 2 === 0) : starPoints;

      for (let i = 0; i < starParticles.length; i++) {
        const sp = starParticles[i];
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const cloudR = 1.1 + Math.random() * 1.1;
        heroParticles.push({
          starNorm: sp,
          cloudNorm: {
            x: Math.sin(phi) * Math.cos(theta) * cloudR * 1.15,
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
          floatSpeed: 0.015 + Math.random() * 0.016,
          floatAmp: 2.4 + Math.random() * 4.5,
          radius: 1.8 + Math.random() * 2.0,
          baseAlpha: 0.72 + Math.random() * 0.28,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.025 + Math.random() * 0.03,
          colorIndex: i,
          isAmbientDust: false,
        });
      }

      const dustCount = isCompact ? 24 : 42;
      for (let i = 0; i < dustCount; i++) {
        const rx = (Math.random() - 0.5) * 4.6;
        const ry = (Math.random() - 0.5) * 2.8;
        const rz = (Math.random() - 0.5) * 1.6;
        heroParticles.push({
          starNorm: { x: rx, y: ry, z: rz },
          cloudNorm: { x: rx, y: ry, z: rz },
          dx: 0,
          dy: 0,
          dz: 0,
          vx: 0,
          vy: 0,
          vz: 0,
          floatPhase: Math.random() * Math.PI * 2,
          floatSpeed: 0.009 + Math.random() * 0.012,
          floatAmp: 7 + Math.random() * 12,
          radius: 1.4 + Math.random() * 1.9,
          baseAlpha: 0.36 + Math.random() * 0.32,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.015 + Math.random() * 0.025,
          colorIndex: i + 1,
          isAmbientDust: true,
        });
      }
    }

    const ambientCountMap: Record<Exclude<ParticleVariant, 'hero'>, number> = {
      diamonds: 44,
      trails: 34,
      sparkles: 42,
      hexagons: 38,
      orbits: 26,
      triangles: 36,
      bokeh: 28,
    };

    const ambientItems: AmbientParticle[] =
      variant !== 'hero'
        ? Array.from({ length: ambientCountMap[variant] }, () => ({
            x: Math.random() * (width || 1200),
            y: Math.random() * (height || 700),
            vx: (Math.random() - 0.5) * 0.36,
            vy:
              variant === 'trails'
                ? 0.75 + Math.random() * 0.85
                : (Math.random() - 0.5) * 0.34,
            r: variant === 'bokeh' ? 14 + Math.random() * 22 : 7 + Math.random() * 11,
            alpha: variant === 'bokeh' ? 0.22 + Math.random() * 0.22 : 0.42 + Math.random() * 0.34,
            rot: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.014,
            phase: Math.random() * Math.PI * 2,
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
      const palette = dark ? sectionPaletteDark : sectionPaletteLight;
      const color = palette[index % palette.length];
      const pulse = 0.8 + 0.2 * Math.sin(item.phase);

      ctx.save();
      ctx.globalAlpha = (dark ? item.alpha : item.alpha * 0.88) * pulse;
      ctx.strokeStyle = color;
      ctx.fillStyle = color;

      if (variant === 'diamonds') {
        ctx.translate(item.x, item.y);
        ctx.rotate(Math.PI / 4 + item.rot);
        ctx.lineWidth = 1.6;
        if (index % 2 === 0) {
          ctx.strokeRect(-item.r / 2, -item.r / 2, item.r, item.r);
          ctx.globalAlpha *= 0.25;
          ctx.fillRect(-item.r / 3, -item.r / 3, (item.r * 2) / 3, (item.r * 2) / 3);
        } else {
          ctx.globalAlpha *= 0.55;
          ctx.fillRect(-item.r / 2.2, -item.r / 2.2, item.r / 1.1, item.r / 1.1);
        }
      } else if (variant === 'trails') {
        const len = 54;
        const grad = ctx.createLinearGradient(item.x, item.y - len, item.x, item.y);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(1, color);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(item.x, item.y - len);
        ctx.lineTo(item.x, item.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(item.x, item.y, 2.8, 0, Math.PI * 2);
        ctx.fill();
      } else if (variant === 'sparkles') {
        const outer = item.r * 0.62;
        drawFourPointSparkle(ctx, item.x, item.y, outer, outer * 0.28, item.rot);
      } else if (variant === 'hexagons') {
        ctx.translate(item.x, item.y);
        ctx.rotate(item.rot);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let a = 0; a < 6; a++) {
          const angle = (Math.PI / 3) * a;
          const px = Math.cos(angle) * item.r * 0.78;
          const py = Math.sin(angle) * item.r * 0.78;
          if (a === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.globalAlpha *= 0.22;
        ctx.fill();
      } else if (variant === 'orbits') {
        const orbitR = item.r * 1.35;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(item.x, item.y, orbitR, 0, Math.PI * 2);
        ctx.stroke();
        // Orbiting satellite dot
        const satX = item.x + Math.cos(item.rot * 2) * orbitR;
        const satY = item.y + Math.sin(item.rot * 2) * orbitR;
        ctx.beginPath();
        ctx.arc(satX, satY, 2.6, 0, Math.PI * 2);
        ctx.fill();
      } else if (variant === 'triangles') {
        ctx.translate(item.x, item.y);
        ctx.rotate(item.rot);
        ctx.lineWidth = 1.6;
        const s = item.r * 0.8;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.lineTo(s * 0.866, s * 0.5);
        ctx.lineTo(-s * 0.866, s * 0.5);
        ctx.closePath();
        ctx.stroke();
        if (index % 2 === 0) {
          ctx.globalAlpha *= 0.28;
          ctx.fill();
        }
      } else if (variant === 'bokeh') {
        const grad = ctx.createRadialGradient(item.x, item.y, 0, item.x, item.y, item.r);
        grad.addColorStop(0, color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(item.x, item.y, item.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const renderFrame = () => {
      if (!width || !height || !inViewport) return;
      ctx.clearRect(0, 0, width, height);
      const dark = isDarkTheme();

      if (variant === 'hero') {
        const palette = dark ? heroLightColorsDark : heroLightColorsLight;
        if (!reducedMotion) {
          elapsed += 0.016;
        }

        const isDesktop = width >= 1024;
        // Center the 3D star squarely in the open corridor BETWEEN left text and right portrait
        const anchorX = isDesktop ? width * 0.555 : width * 0.5;
        const anchorY = isDesktop ? height * 0.49 : height * 0.56;
        const starScale = isDesktop
          ? Math.min(width * 0.115, height * 0.26, 148)
          : Math.min(width * 0.26, height * 0.21, 120);
        const focalLength = 520;

        const targetTiltX = pointer.active ? pointer.normX * 24 : 0;
        const targetTiltY = pointer.active ? pointer.normY * 18 : 0;
        cameraTilt.x += (targetTiltX - cameraTilt.x) * 0.055;
        cameraTilt.y += (targetTiltY - cameraTilt.y) * 0.055;

        const intro = reducedMotion ? 1 : Math.min(1, elapsed / 1.9);
        const cycle = reducedMotion ? 1 : 0.9 + 0.1 * Math.cos(elapsed * 0.45);
        const morphFactor = easeInOutCubic(intro) * cycle;

        const rotY = reducedMotion ? 0.35 : elapsed * 0.38 + cameraTilt.x * 0.008;
        const rotX = reducedMotion ? 0.22 : Math.sin(elapsed * 0.28) * 0.3 - cameraTilt.y * 0.008;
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
            const scatterRadius = isDesktop ? 135 : 95;

            if (dist > 0.001 && dist < scatterRadius) {
              const force = Math.pow((scatterRadius - dist) / scatterRadius, 1.45);
              const nx = diffX / dist;
              const ny = diffY / dist;
              p.vx += (nx * 4.2 - ny * 1.0) * force;
              p.vy += (ny * 4.2 + nx * 1.0) * force;
              p.vz += (p.colorIndex % 2 === 0 ? -1 : 1) * 3.4 * force;
            }
          }

          if (!reducedMotion) {
            p.vx += -p.dx * 0.038;
            p.vy += -p.dy * 0.038;
            p.vz += -p.dz * 0.038;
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

        const themeAlphaScale = dark ? 1 : 0.92;
        const viewportAlphaScale = isDesktop ? 1 : 0.78;

        for (let i = 0; i < projected.length; i++) {
          const { p, sx, sy, persp } = projected[i];
          const color = palette[p.colorIndex % palette.length];
          const twinkle = 0.8 + 0.2 * Math.sin(p.twinklePhase);
          const depthOpacity = Math.min(1, Math.max(0.38, persp * 1.18));

          const leftReadabilityFade =
            isDesktop && sx < width * 0.36
              ? Math.max(0.28, sx / (width * 0.36))
              : 1;

          const r = Math.max(1.3, p.radius * persp * 1.24);
          const alpha =
            p.baseAlpha * depthOpacity * twinkle * themeAlphaScale * viewportAlphaScale * leftReadabilityFade;

          ctx.save();
          ctx.fillStyle = color;

          // Soft luminous circular halo
          ctx.globalAlpha = alpha * 0.32;
          ctx.beginPath();
          ctx.arc(sx, sy, r * 2.6, 0, Math.PI * 2);
          ctx.fill();

          // Smooth soft-colored circular particle
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(sx, sy, r, 0, Math.PI * 2);
          ctx.fill();

          if (r > 1.7 && !p.isAmbientDust) {
            ctx.globalAlpha = alpha * 0.72;
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.arc(sx, sy, r * 0.45, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        }
      } else {
        // Subtle diamond-to-diamond filaments in Projects for extra distinctiveness
        if (variant === 'diamonds') {
          const palette = dark ? sectionPaletteDark : sectionPaletteLight;
          for (let i = 0; i < ambientItems.length; i++) {
            const a = ambientItems[i];
            for (let j = i + 1; j < ambientItems.length; j++) {
              const b = ambientItems[j];
              const dist = Math.hypot(a.x - b.x, a.y - b.y);
              if (dist < 130) {
                ctx.save();
                ctx.strokeStyle = palette[i % palette.length];
                ctx.lineWidth = 0.85;
                ctx.globalAlpha = (1 - dist / 130) * (dark ? 0.25 : 0.2);
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
                ctx.restore();
              }
            }
          }
        }

        for (let i = 0; i < ambientItems.length; i++) {
          const a = ambientItems[i];
          if (!reducedMotion) {
            a.x += a.vx;
            a.y += a.vy;
            a.rot += a.rotSpeed;
            a.phase += 0.03;
            if (a.x < -36) a.x = width + 36;
            if (a.x > width + 36) a.x = -36;
            if (a.y < -60) a.y = height + 60;
            if (a.y > height + 60) a.y = -60;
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

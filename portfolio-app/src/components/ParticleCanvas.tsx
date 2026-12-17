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

interface StarCloudParticle {
  nx: number;
  ny: number;
  nz: number;
  edge: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  baseSize: number;
  baseAlpha: number;
  colorIdx: number;
  isSparkle: boolean;
  phase: number;
  driftSpeed: number;
  driftAmp: number;
}

interface HeroAmbientOrb {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  colorIdx: number;
  isSparkle: boolean;
  phase: number;
  driftX: number;
  driftY: number;
  depth: number;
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

const DARK_HERO_PALETTE: Array<[number, number, number]> = [
  [180, 197, 228], // Soft periwinkle
  [142, 164, 200], // Cool slate
  [186, 230, 253], // Soft sky mist
  [214, 184, 156], // Warm champagne gold
];

const LIGHT_HERO_PALETTE: Array<[number, number, number]> = [
  [56, 139, 200],  // Soft sky blue
  [74, 100, 145],  // Muted periwinkle slate
  [99, 128, 178],  // Soft steel blue
  [180, 130, 82],  // Soft warm amber
];

function createOrbSprite(rgb: [number, number, number]): HTMLCanvasElement {
  const size = 64;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  if (!octx) return off;
  const g = octx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0.0, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.92)`);
  g.addColorStop(0.32, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.48)`);
  g.addColorStop(0.68, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.14)`);
  g.addColorStop(1.0, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0)`);
  octx.fillStyle = g;
  octx.fillRect(0, 0, size, size);
  return off;
}

function createSparkleSprite(rgb: [number, number, number]): HTMLCanvasElement {
  const size = 64;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const sctx = off.getContext('2d');
  if (!sctx) return off;
  const c = size / 2;

  const g = sctx.createRadialGradient(c, c, 0, c, c, c * 0.85);
  g.addColorStop(0, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.48)`);
  g.addColorStop(1, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0)`);
  sctx.fillStyle = g;
  sctx.fillRect(0, 0, size, size);

  const r = size * 0.35;
  sctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.95)`;
  sctx.beginPath();
  sctx.moveTo(c, c - r);
  sctx.quadraticCurveTo(c, c, c + r, c);
  sctx.quadraticCurveTo(c, c, c, c + r);
  sctx.quadraticCurveTo(c, c, c - r, c);
  sctx.quadraticCurveTo(c, c, c, c - r);
  sctx.closePath();
  sctx.fill();
  return off;
}

const STAR_POINTS = 5;
const STAR_VERTS = Array.from({ length: STAR_POINTS * 2 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / STAR_POINTS;
  const r = i % 2 === 0 ? 1.0 : 0.42;
  return { x: Math.cos(a) * r, y: Math.sin(a) * r };
});

function sampleStarPoint3D() {
  const wedge = Math.floor(Math.random() * (STAR_POINTS * 2));
  const v1 = STAR_VERTS[wedge];
  const v2 = STAR_VERTS[(wedge + 1) % (STAR_POINTS * 2)];
  let u = Math.random();
  let v = Math.random();

  // Edges par thodi zyada density taaki crisp 5-point star shape dikhe
  if (Math.random() < 0.46) {
    const t = Math.random();
    u = t * 0.95;
    v = (1 - t) * 0.95;
  } else if (u + v > 1) {
    u = 1 - u;
    v = 1 - v;
  }

  const x2d = u * v1.x + v * v2.x;
  const y2d = u * v1.y + v * v2.y;
  const dist = Math.hypot(x2d, y2d);
  const jitter = 0.015 + Math.pow(dist, 1.8) * 0.03;
  const maxZ = Math.max(0.05, (1 - dist * 0.72) * 0.34);
  const zRand = (Math.random() + Math.random() + Math.random()) / 3 - 0.5;
  return {
    nx: x2d + (Math.random() - 0.5) * 2 * jitter,
    ny: y2d + (Math.random() - 0.5) * 2 * jitter,
    nz: zRand * 2 * maxZ,
    edge: Math.min(1, dist),
  };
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
    let centerX = 0;
    let centerY = 0;
    let starRadius = 0;
    let animationId = 0;
    let inViewport = true;
    let lastFrame = performance.now();
    let time = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      normX: 0,
      normY: 0,
      smoothNormX: 0,
      smoothNormY: 0,
      active: false,
      radius: 175,
      burst: 0,
    };

    const isDarkTheme = () => {
      const meta = document.querySelector('meta[name="color-scheme"]')?.getAttribute('content');
      if (meta === 'dark') return true;
      if (meta === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    };

    let cachedDark = isDarkTheme();
    let orbSprites: HTMLCanvasElement[] = [];
    let sparkleSprites: HTMLCanvasElement[] = [];

    const rebuildSprites = () => {
      cachedDark = isDarkTheme();
      const pal = cachedDark ? DARK_HERO_PALETTE : LIGHT_HERO_PALETTE;
      orbSprites = pal.map(createOrbSprite);
      sparkleSprites = pal.map(createSparkleSprite);
    };

    const starParticles: StarCloudParticle[] = [];
    const heroAmbient: HeroAmbientOrb[] = [];

    const initHeroParticles = () => {
      starParticles.length = 0;
      heroAmbient.length = 0;

      const isSmall = Math.min(width, height) < 640;
      const count = isSmall ? 240 : 380;

      for (let i = 0; i < count; i++) {
        const pt = sampleStarPoint3D();
        const isSparkle = Math.random() < 0.22;
        const colorIdx = Math.floor(Math.random() * 4);
        const edgeFade = 1 - Math.pow(pt.edge, 3) * 0.18;

        starParticles.push({
          nx: pt.nx,
          ny: pt.ny,
          nz: pt.nz,
          edge: pt.edge,
          ox: 0,
          oy: 0,
          vx: 0,
          vy: 0,
          baseSize: (isSparkle ? 16 + Math.random() * 14 : 10 + Math.random() * 16) * edgeFade,
          baseAlpha: (isSparkle ? 0.52 + Math.random() * 0.28 : 0.4 + Math.random() * 0.32) * edgeFade,
          colorIdx,
          isSparkle,
          phase: Math.random() * Math.PI * 2,
          driftSpeed: 0.35 + Math.random() * 0.45,
          driftAmp: 1.5 + Math.random() * 2.5,
        });
      }

      // Puri hero screen par yahan-wahan bikhre hue floating orbs aur sparkles
      const ambientCount = isSmall ? 130 : 260;
      for (let i = 0; i < ambientCount; i++) {
        const isSparkle = Math.random() < 0.26;
        heroAmbient.push({
          x: Math.random(),
          y: Math.random(),
          ox: 0,
          oy: 0,
          vx: 0,
          vy: 0,
          size: isSparkle ? 9 + Math.random() * 12 : 5 + Math.random() * 13,
          alpha: 0.22 + Math.random() * 0.36,
          colorIdx: Math.floor(Math.random() * 4),
          isSparkle,
          phase: Math.random() * Math.PI * 2,
          driftX: (Math.random() - 0.5) * 0.00025,
          driftY: (Math.random() - 0.5) * 0.00025,
          depth: 0.35 + Math.random() * 0.95,
        });
      }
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

      const isDesktop = width >= 1024;
      centerX = isDesktop ? width * 0.54 : width * 0.5;
      centerY = isDesktop ? height * 0.5 : height * 0.54;
      // Bada star size (almost full hero height cover karega)
      starRadius = isDesktop
        ? Math.min(width * 0.35, height * 0.56)
        : Math.min(width, height) * 0.46;

      if (variant === 'hero' && starParticles.length === 0) {
        initHeroParticles();
      }
    };

    if (variant === 'hero') {
      rebuildSprites();
    }
    resize();

    const sectionPaletteDark = ['#7DD3FC', '#93C5FD', '#C4B5FD', '#FDE68A', '#6EE7B7'];
    const sectionPaletteLight = ['#0EA5E9', '#3B82F6', '#6366F1', '#D97706', '#10B981'];

    const ambientCountMap: Record<Exclude<ParticleVariant, 'hero'>, number> = {
      diamonds: 42,
      trails: 32,
      sparkles: 44,
      hexagons: 38,
      orbits: 28,
      triangles: 36,
      bokeh: 32,
    };

    const ambientItems: AmbientParticle[] =
      variant !== 'hero'
        ? Array.from({ length: ambientCountMap[variant] }, () => ({
            x: Math.random() * (width || 1200),
            y: Math.random() * (height || 700),
            vx: (Math.random() - 0.5) * 0.34,
            vy:
              variant === 'trails'
                ? 0.65 + Math.random() * 0.75
                : (Math.random() - 0.5) * 0.3,
            r: variant === 'bokeh' ? 18 + Math.random() * 26 : 7 + Math.random() * 10,
            alpha: variant === 'bokeh' ? 0.26 + Math.random() * 0.2 : 0.38 + Math.random() * 0.24,
            rot: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.012,
            phase: Math.random() * Math.PI * 2,
          }))
        : [];

    const setPointer = (clientX: number, clientY: number) => {
      if (variant !== 'hero') return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
      pointer.active = pointer.y >= 0 && pointer.y <= height && pointer.x >= 0 && pointer.x <= width;
      if (pointer.active && width > 0 && height > 0) {
        pointer.normX = (pointer.x / width - 0.5) * 2;
        pointer.normY = (pointer.y / height - 0.5) * 2;
      }
    };

    const onPointerMove = (e: PointerEvent) => setPointer(e.clientX, e.clientY);
    const onPointerLeave = () => {
      pointer.active = false;
      pointer.normX = 0;
      pointer.normY = 0;
    };
    const onPointerDown = (e: PointerEvent) => {
      setPointer(e.clientX, e.clientY);
      pointer.burst = 1;
    };

    const parent = canvas.parentElement;
    if (variant === 'hero' && parent) {
      parent.addEventListener('pointermove', onPointerMove, { passive: true });
      parent.addEventListener('pointerleave', onPointerLeave);
      parent.addEventListener('pointerdown', onPointerDown, { passive: true });
    }

    const themeMeta = document.querySelector('meta[name="color-scheme"]');
    const themeObserver =
      variant === 'hero' && themeMeta
        ? new MutationObserver(() => rebuildSprites())
        : null;
    if (themeObserver && themeMeta) {
      themeObserver.observe(themeMeta, { attributes: true, attributeFilter: ['content'] });
    }

    window.addEventListener('resize', resize);

    const drawAmbientShape = (item: AmbientParticle, index: number, dark: boolean) => {
      const palette = dark ? sectionPaletteDark : sectionPaletteLight;
      const color = palette[index % palette.length];
      const pulse = 0.85 + 0.15 * Math.sin(item.phase);

      const baseOpacity = (dark ? item.alpha : item.alpha * 0.85) * pulse;
      const borderOpacity = baseOpacity * 0.52;

      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;

      if (variant === 'diamonds') {
        ctx.translate(item.x, item.y);
        ctx.rotate(Math.PI / 4 + item.rot);
        ctx.lineWidth = 0.9;
        ctx.globalAlpha = baseOpacity * 0.55;
        ctx.fillRect(-item.r / 2, -item.r / 2, item.r, item.r);
        ctx.globalAlpha = borderOpacity;
        ctx.strokeRect(-item.r / 2, -item.r / 2, item.r, item.r);
      } else if (variant === 'trails') {
        const len = 52;
        const grad = ctx.createLinearGradient(item.x, item.y - len, item.x, item.y);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(1, color);
        ctx.globalAlpha = baseOpacity * 0.95;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(item.x, item.y - len);
        ctx.lineTo(item.x, item.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(item.x, item.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      } else if (variant === 'sparkles') {
        ctx.globalAlpha = baseOpacity * 0.88;
        const outer = item.r * 0.62;
        drawFourPointSparkle(ctx, item.x, item.y, outer, outer * 0.28, item.rot);
      } else if (variant === 'hexagons') {
        ctx.translate(item.x, item.y);
        ctx.rotate(item.rot);
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        for (let a = 0; a < 6; a++) {
          const angle = (Math.PI / 3) * a;
          const px = Math.cos(angle) * item.r * 0.78;
          const py = Math.sin(angle) * item.r * 0.78;
          if (a === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.globalAlpha = baseOpacity * 0.45;
        ctx.fill();
        ctx.globalAlpha = borderOpacity;
        ctx.stroke();
      } else if (variant === 'orbits') {
        const orbitR = item.r * 1.3;
        ctx.lineWidth = 0.85;
        ctx.globalAlpha = borderOpacity;
        ctx.beginPath();
        ctx.arc(item.x, item.y, orbitR, 0, Math.PI * 2);
        ctx.stroke();
        const satX = item.x + Math.cos(item.rot * 2) * orbitR;
        const satY = item.y + Math.sin(item.rot * 2) * orbitR;
        ctx.globalAlpha = baseOpacity * 0.95;
        ctx.beginPath();
        ctx.arc(satX, satY, 2.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (variant === 'triangles') {
        ctx.translate(item.x, item.y);
        ctx.rotate(item.rot);
        ctx.lineWidth = 0.9;
        const s = item.r * 0.82;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.lineTo(s * 0.866, s * 0.5);
        ctx.lineTo(-s * 0.866, s * 0.5);
        ctx.closePath();
        ctx.globalAlpha = baseOpacity * 0.45;
        ctx.fill();
        ctx.globalAlpha = borderOpacity;
        ctx.stroke();
      } else if (variant === 'bokeh') {
        ctx.globalAlpha = baseOpacity;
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

    const renderFrame = (now: number) => {
      if (!width || !height || !inViewport) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
      const dtNorm = dt * 60;
      lastFrame = now;
      if (!reducedMotion) {
        time += dt;
      }

      ctx.clearRect(0, 0, width, height);
      const dark = isDarkTheme();

      if (variant === 'hero') {
        if (dark !== cachedDark) rebuildSprites();

        pointer.smoothNormX += (pointer.normX - pointer.smoothNormX) * 0.05 * dtNorm;
        pointer.smoothNormY += (pointer.normY - pointer.smoothNormY) * 0.05 * dtNorm;

        const damping = Math.pow(0.88, dtNorm);
        const burstStrength = pointer.burst;
        pointer.burst = 0;

        // Soft ambient glow behind the star
        const auraRadius = starRadius * 1.25;
        const auraX = centerX + pointer.smoothNormX * 14;
        const auraY = centerY + pointer.smoothNormY * 10;
        const auraGrad = ctx.createRadialGradient(auraX, auraY, 0, auraX, auraY, auraRadius);
        if (dark) {
          auraGrad.addColorStop(0, 'rgba(142, 164, 200, 0.12)');
          auraGrad.addColorStop(0.55, 'rgba(180, 197, 228, 0.04)');
          auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        } else {
          auraGrad.addColorStop(0, 'rgba(56, 139, 200, 0.09)');
          auraGrad.addColorStop(0.55, 'rgba(99, 128, 178, 0.03)');
          auraGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        }
        ctx.fillStyle = auraGrad;
        ctx.fillRect(auraX - auraRadius, auraY - auraRadius, auraRadius * 2, auraRadius * 2);

        if (dark) ctx.globalCompositeOperation = 'lighter';

        // 1. Puri Hero screen par bikhre hue floating orbs & sparkles
        const ambientDim = dark ? 0.88 : 0.74;
        for (let i = 0; i < heroAmbient.length; i++) {
          const a = heroAmbient[i];
          if (!reducedMotion) {
            a.x = (a.x + a.driftX * dtNorm + 1) % 1;
            a.y = (a.y + a.driftY * dtNorm + 1) % 1;

            const parallaxX = -pointer.smoothNormX * 18 * a.depth;
            const parallaxY = -pointer.smoothNormY * 14 * a.depth;
            const baseAx = a.x * width + parallaxX;
            const baseAy = a.y * height + parallaxY;

            if (pointer.active || burstStrength > 0) {
              const dx = baseAx + a.ox - pointer.x;
              const dy = baseAy + a.oy - pointer.y;
              const distSq = dx * dx + dy * dy;
              const rad = burstStrength > 0 ? 250 : 120;
              if (distSq < rad * rad && distSq > 0.001) {
                const dist = Math.sqrt(distSq);
                const power = burstStrength > 0 ? 6.0 : 2.0;
                const f = Math.pow(1 - dist / rad, 2) * power * dtNorm;
                a.vx += (dx / dist) * f;
                a.vy += (dy / dist) * f;
              }
            }
            a.vx += -a.ox * 0.022 * dtNorm;
            a.vy += -a.oy * 0.022 * dtNorm;
            a.vx *= damping;
            a.vy *= damping;
            a.ox += a.vx * dtNorm;
            a.oy += a.vy * dtNorm;

            const twinkle = 0.68 + 0.32 * Math.sin(time * 1.1 + a.phase);
            ctx.globalAlpha = a.alpha * twinkle * ambientDim;
            const sprite = a.isSparkle ? sparkleSprites[a.colorIdx] : orbSprites[a.colorIdx];
            if (sprite) {
              ctx.drawImage(
                sprite,
                baseAx + a.ox - a.size / 2,
                baseAy + a.oy - a.size / 2,
                a.size,
                a.size
              );
            }
          }
        }

        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;

        // 2. Rigid 3D Star: Uniform rotation (shape bilkul nahi bigdegi) & gentle sway (pura nahi ghoomega)
        const swayY = reducedMotion
          ? 0.08
          : Math.sin(time * 0.32) * 0.22 + pointer.smoothNormX * 0.16;
        const swayX = reducedMotion
          ? 0.06
          : Math.sin(time * 0.26) * 0.14 - pointer.smoothNormY * 0.14;
        const breath = reducedMotion ? 1 : 1 + Math.sin(time * 0.6) * 0.025;
        const floatY = reducedMotion ? 0 : Math.sin(time * 0.45) * 6;

        const cosY = Math.cos(swayY);
        const sinY = Math.sin(swayY);
        const cosX = Math.cos(swayX);
        const sinX = Math.sin(swayX);

        const fov = 820;
        const radius = starRadius * breath;

        const projected = new Array<{
          x: number;
          y: number;
          z: number;
          size: number;
          alpha: number;
          sprite: HTMLCanvasElement;
        }>(starParticles.length);

        for (let i = 0; i < starParticles.length; i++) {
          const p = starParticles[i];
          const w = reducedMotion
            ? 0
            : Math.sin(time * p.driftSpeed + p.phase) * (p.driftAmp / Math.max(radius, 1));
          const x0 = p.nx + w * 0.2;
          const y0 =
            p.ny +
            (reducedMotion
              ? 0
              : Math.cos(time * p.driftSpeed * 0.8 + p.phase) *
                (p.driftAmp / Math.max(radius, 1)) *
                0.2);
          const z0 = p.nz;

          // Uniform rigid-body rotation for every particle so the star keeps its exact shape
          const x1 = x0 * cosY - z0 * sinY;
          const z1 = x0 * sinY + z0 * cosY;
          const y2 = y0 * cosX - z1 * sinX;
          const z2 = y0 * sinX + z1 * cosX;

          const persp = fov / (fov + (z2 + 2.2) * radius * 0.38);
          const homeX = centerX + x1 * radius * persp;
          const homeY = centerY + floatY + y2 * radius * persp;

          const curX = homeX + p.ox;
          const curY = homeY + p.oy;

          if (!reducedMotion && (pointer.active || burstStrength > 0)) {
            const dx = curX - pointer.x;
            const dy = curY - pointer.y;
            const distSq = dx * dx + dy * dy;
            const rad = burstStrength > 0 ? 280 : pointer.radius;
            if (distSq < rad * rad && distSq > 0.001) {
              const dist = Math.sqrt(distSq);
              const power = burstStrength > 0 ? 10.5 : 3.2;
              const f = Math.pow(1 - dist / rad, 2) * power * dtNorm;
              p.vx += (dx / dist) * f;
              p.vy += (dy / dist) * f;
            }
          }

          if (!reducedMotion) {
            p.vx += -p.ox * 0.025 * dtNorm;
            p.vy += -p.oy * 0.025 * dtNorm;
            p.vx *= damping;
            p.vy *= damping;
            p.ox += p.vx * dtNorm;
            p.oy += p.vy * dtNorm;
          }

          const finalX = homeX + p.ox;
          const finalY = homeY + p.oy;
          const textReadabilityFade =
            width >= 1024 && finalX < width * 0.34
              ? Math.max(0.32, finalX / (width * 0.34))
              : 1;

          const twinkle = p.isSparkle ? 0.78 + 0.22 * Math.sin(time * 2.0 + p.phase) : 1;

          projected[i] = {
            x: finalX,
            y: finalY,
            z: z2,
            size: Math.max(p.isSparkle ? 11 : 6, p.baseSize * persp * 1.15 * (radius / 360)),
            alpha:
              Math.max(
                0.14,
                Math.min(0.84, p.baseAlpha * twinkle * (0.5 + 0.62 * Math.max(0, Math.min(1, 0.58 - z2))))
              ) * textReadabilityFade,
            sprite: p.isSparkle ? sparkleSprites[p.colorIdx] : orbSprites[p.colorIdx],
          };
        }

        projected.sort((a, b) => b.z - a.z);

        // Subtle constellation lines
        const lineRgb = dark ? '180, 197, 228' : '74, 100, 145';
        const maxDist = Math.max(46, Math.min(76, radius * 0.19));
        const maxDistSq = maxDist * maxDist;
        ctx.lineWidth = 0.65;
        for (let i = 0; i < projected.length; i++) {
          const a = projected[i];
          let links = 0;
          for (let j = i + 1; j < projected.length && links < 3; j++) {
            const b = projected[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < maxDistSq) {
              const alpha = (1 - Math.sqrt(dSq) / maxDist) * (dark ? 0.11 : 0.085);
              if (alpha > 0.012) {
                ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
                links++;
              }
            }
          }
        }

        if (dark) ctx.globalCompositeOperation = 'lighter';
        const starFade = dark ? 0.84 : 0.74;
        for (let i = 0; i < projected.length; i++) {
          const item = projected[i];
          if (!item.sprite) continue;
          ctx.globalAlpha = item.alpha * starFade;
          ctx.drawImage(
            item.sprite,
            item.x - item.size / 2,
            item.y - item.size / 2,
            item.size,
            item.size
          );
        }
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
      } else {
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
                ctx.lineWidth = 0.7;
                ctx.globalAlpha = (1 - dist / 130) * (dark ? 0.22 : 0.18);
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
            a.x += a.vx * dtNorm;
            a.y += a.vy * dtNorm;
            a.rot += a.rotSpeed * dtNorm;
            a.phase += 0.025 * dtNorm;
            if (a.x < -36) a.x = width + 36;
            if (a.x > width + 36) a.x = -36;
            if (a.y < -56) a.y = height + 56;
            if (a.y > height + 56) a.y = -56;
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
          lastFrame = performance.now();
          if (!reducedMotion && !animationId) {
            animationId = window.requestAnimationFrame(renderFrame);
          }
        } else if (animationId) {
          window.cancelAnimationFrame(animationId);
          animationId = 0;
        }
      },
      { rootMargin: '0px' }
    );
    visibilityObserver.observe(canvas.parentElement ?? canvas);

    animationId = window.requestAnimationFrame(renderFrame);

    return () => {
      visibilityObserver.disconnect();
      themeObserver?.disconnect();
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      if (variant === 'hero' && parent) {
        parent.removeEventListener('pointermove', onPointerMove);
        parent.removeEventListener('pointerleave', onPointerLeave);
        parent.removeEventListener('pointerdown', onPointerDown);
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
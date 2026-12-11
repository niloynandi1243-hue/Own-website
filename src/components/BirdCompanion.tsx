import { useEffect, useRef, useState } from 'react';
import { useApp } from '../contexts/AppContext';
import type { RouteView } from '../types/portfolio';
import { BirdSvg, getBirdPalette } from './BirdSvg';

type BirdMode = 'touring' | 'handoff' | 'flying' | 'pecking' | 'idle';

interface SparkParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  isHeart?: boolean;
}

interface PeckRipple {
  id: number;
  x: number;
  y: number;
  color: string;
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function catmullRom(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  );
}

function sampleSpline(points: Array<{ x: number; y: number }>, progress: number) {
  const n = points.length - 1;
  if (n <= 0) return points[0] ?? { x: 120, y: 120 };
  const scaled = clamp(progress, 0, 1) * n;
  const seg = Math.min(n - 1, Math.floor(scaled));
  const localT = scaled - seg;
  const p0 = points[Math.max(0, seg - 1)];
  const p1 = points[seg];
  const p2 = points[Math.min(n, seg + 1)];
  const p3 = points[Math.min(n, seg + 2)];
  return {
    x: catmullRom(p0.x, p1.x, p2.x, p3.x, localT),
    y: catmullRom(p0.y, p1.y, p2.y, p3.y, localT),
  };
}

/** Parametric Heart Shape (t in [-PI, PI], apex at bottom ±PI, top cleft at t = 0) */
function heartPoint(cx: number, cy: number, scale: number, angle: number) {
  const s = Math.sin(angle);
  const x = cx + scale * (16 * s * s * s);
  const y =
    cy -
    scale *
      (13 * Math.cos(angle) -
        5 * Math.cos(2 * angle) -
        2 * Math.cos(3 * angle) -
        Math.cos(4 * angle));
  return { x, y };
}

/**
 * Always perches safely on outer card borders, portrait frame rims, or screen margins — NEVER on text.
 */
function computeSafePerchForElement(
  el: HTMLElement,
  vw: number,
  vh: number
): { x: number; y: number } {
  const r = el.getBoundingClientRect();
  const mode = el.dataset.birdPerchPos || 'card-top-right';
  if (mode === 'frame-top-right') {
    return {
      x: clamp(r.right - 20, 44, vw - 34),
      y: clamp(r.top - 10, 82, vh - 46),
    };
  }
  if (mode === 'card-top-left') {
    return {
      x: clamp(r.left + 26, 36, vw - 44),
      y: clamp(r.top - 12, 82, vh - 46),
    };
  }
  return {
    x: clamp(r.right - 26, 44, vw - 34),
    y: clamp(r.top - 12, 82, vh - 46),
  };
}

function findPrimarySafePerch(vw: number, vh: number): { x: number; y: number; key: string } {
  const anchors = Array.from(document.querySelectorAll<HTMLElement>('[data-bird-perch]'));
  const target = anchors.find((el) => el.dataset.birdPerchPrimary === 'true') ?? anchors[0];
  if (target) {
    const r = target.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && r.top < vh * 0.92) {
      const pt = computeSafePerchForElement(target, vw, vh);
      return { ...pt, key: target.dataset.birdPerch || 'primary' };
    }
  }
  return {
    x: clamp(vw - 44, 60, vw - 32),
    y: clamp(104, 86, vh - 70),
    key: 'safe-edge',
  };
}

export function BirdCompanion() {
  const { birdEnabled, showWelcomeGate, birdTourSeq, route, prevRoute, theme, content, pickText } =
    useApp();

  const [mode, setMode] = useState<BirdMode>('idle');
  const [facing, setFacing] = useState<'right' | 'left'>('left');
  const [isBlinking, setIsBlinking] = useState(false);
  const [headTilt, setHeadTilt] = useState(0);
  const [wingFlutter, setWingFlutter] = useState(false);
  const [sparks, setSparks] = useState<SparkParticle[]>([]);
  const [ripples, setRipples] = useState<PeckRipple[]>([]);
  const [reflectionText, setReflectionText] = useState<string>('');

  // Outgoing bird during Heart-Shaped Page Handoff
  const [handoffOutRoute, setHandoffOutRoute] = useState<RouteView | null>(null);
  const [handoffOutFacing, setHandoffOutFacing] = useState<'right' | 'left'>('right');
  const [handoffOutOpacity, setHandoffOutOpacity] = useState(1);

  const birdWrapRef = useRef<HTMLDivElement | null>(null);
  const bodyTiltRef = useRef<HTMLDivElement | null>(null);
  const wingRef = useRef<SVGGElement | null>(null);

  const outWrapRef = useRef<HTMLDivElement | null>(null);
  const outTiltRef = useRef<HTMLDivElement | null>(null);
  const outWingRef = useRef<SVGGElement | null>(null);

  const posRef = useRef({ x: 100, y: 110 });
  const rafRef = useRef<number>(0);
  const modeRef = useRef<BirdMode>('idle');
  const lastTapAtRef = useRef<number>(0);
  const lastScrollPerchRef = useRef<string>('');
  const lastHandoffRoutePairRef = useRef<string>('');
  const sparkIdRef = useRef(1);
  const rippleIdRef = useRef(1);
  const lastSparkAtRef = useRef(0);
  const reducedMotionRef = useRef(false);
  const peckTimeoutRef = useRef<number | null>(null);
  const hoverCooldownRef = useRef<number>(0);

  const pal = getBirdPalette(route, theme);

  const setModeSynced = (next: BirdMode) => {
    modeRef.current = next;
    setMode(next);
  };

  const applyPrimaryTransform = (x: number, y: number, bodyDeg = 0, wingDeg = 0) => {
    posRef.current = { x, y };
    if (birdWrapRef.current) {
      birdWrapRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    }
    if (bodyTiltRef.current) {
      bodyTiltRef.current.style.transform = `rotate(${bodyDeg.toFixed(1)}deg)`;
    }
    if (wingRef.current) {
      wingRef.current.style.transform = `rotate(${wingDeg.toFixed(1)}deg)`;
    }
  };

  const applyOutgoingTransform = (x: number, y: number, bodyDeg = 0, wingDeg = 0) => {
    if (outWrapRef.current) {
      outWrapRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    }
    if (outTiltRef.current) {
      outTiltRef.current.style.transform = `rotate(${bodyDeg.toFixed(1)}deg)`;
    }
    if (outWingRef.current) {
      outWingRef.current.style.transform = `rotate(${wingDeg.toFixed(1)}deg)`;
    }
  };

  const emitSpark = (x: number, y: number, color: string, size = 7, isHeart = false) => {
    const id = sparkIdRef.current++;
    setSparks((prev) => [...prev.slice(-22), { id, x, y, size, color, isHeart }]);
    window.setTimeout(() => {
      setSparks((prev) => prev.filter((s) => s.id !== id));
    }, isHeart ? 900 : 620);
  };

  const emitPeckEffect = (x: number, y: number, color: string) => {
    const rid = rippleIdRef.current++;
    setRipples((prev) => [...prev.slice(-5), { id: rid, x, y, color }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== rid));
    }, 680);
    for (let i = 0; i < 4; i++) {
      const ox = (Math.random() - 0.5) * 22;
      const oy = (Math.random() - 0.5) * 16 - 4;
      emitSpark(x + ox, y + oy, color, 5 + Math.random() * 4);
    }
  };

  const cancelActiveFlight = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (peckTimeoutRef.current) {
      window.clearTimeout(peckTimeoutRef.current);
      peckTimeoutRef.current = null;
    }
    setHandoffOutRoute(null);
    setHandoffOutOpacity(1);
  };

  const triggerPeck = (beakX: number, beakY: number) => {
    setModeSynced('pecking');
    emitPeckEffect(beakX, beakY, pal.spark);
    peckTimeoutRef.current = window.setTimeout(() => {
      emitPeckEffect(beakX, beakY, pal.spark);
    }, 240);
    window.setTimeout(() => {
      if (modeRef.current === 'pecking') {
        setModeSynced('idle');
      }
    }, 540);
  };

  const runFlight = (
    targetX: number,
    targetY: number,
    options?: { peckOnLand?: boolean; exactBeakX?: number; exactBeakY?: number }
  ) => {
    cancelActiveFlight();
    const startX = posRef.current.x;
    const startY = posRef.current.y;
    const dx = targetX - startX;
    const dy = targetY - startY;
    const dist = Math.hypot(dx, dy);

    if (dist < 12 || reducedMotionRef.current) {
      setFacing(dx >= 0 ? 'right' : 'left');
      applyPrimaryTransform(targetX, targetY, 0, 0);
      if (options?.peckOnLand) {
        triggerPeck(options.exactBeakX ?? targetX, options.exactBeakY ?? targetY);
      } else {
        setModeSynced('idle');
      }
      return;
    }

    setFacing(dx >= 0 ? 'right' : 'left');
    setModeSynced('flying');

    const arcLift = clamp(dist * 0.28, 28, 120);
    const ctrlX = (startX + targetX) / 2;
    const ctrlY = Math.min(startY, targetY) - arcLift;
    const duration = clamp(340 + dist * 0.42, 360, 680);
    const t0 = performance.now();

    const step = (now: number) => {
      const raw = clamp((now - t0) / duration, 0, 1);
      const t = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
      const inv = 1 - t;
      const x = inv * inv * startX + 2 * inv * t * ctrlX + t * t * targetX;
      const y = inv * inv * startY + 2 * inv * t * ctrlY + t * t * targetY;

      const vx = 2 * inv * (ctrlX - startX) + 2 * t * (targetX - ctrlX);
      const vy = 2 * inv * (ctrlY - startY) + 2 * t * (targetY - ctrlY);
      const bank = clamp((vy / (Math.abs(vx) + 45)) * 18, -20, 20);
      const flap = Math.sin(now * 0.038) * 34;

      applyPrimaryTransform(x, y, bank, flap);

      if (now - lastSparkAtRef.current > 48) {
        lastSparkAtRef.current = now;
        emitSpark(x, y + 4, pal.spark, 6);
      }

      if (raw < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = 0;
        applyPrimaryTransform(targetX, targetY, 0, 0);
        if (options?.peckOnLand) {
          triggerPeck(options.exactBeakX ?? targetX, options.exactBeakY ?? targetY);
        } else {
          setModeSynced('idle');
        }
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Page Open Tour OR Heart-Shaped Affectionate Handoff (prevRoute -> route)
  useEffect(() => {
    if (!birdEnabled || showWelcomeGate) {
      cancelActiveFlight();
      return;
    }

    const startTimer = window.setTimeout(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const perch = findPrimarySafePerch(vw, vh);
      lastScrollPerchRef.current = perch.key;

      if (reducedMotionRef.current) {
        setFacing('left');
        applyPrimaryTransform(perch.x, perch.y, 0, 0);
        setModeSynced('idle');
        return;
      }

      const routePair = prevRoute ? `${prevRoute}->${route}` : '';
      const shouldHandoff = Boolean(
        prevRoute && prevRoute !== route && routePair !== lastHandoffRoutePairRef.current
      );

      if (shouldHandoff && prevRoute) {
        lastHandoffRoutePairRef.current = routePair;
        cancelActiveFlight();
        setModeSynced('handoff');
        setHandoffOutRoute(prevRoute);
        setHandoffOutOpacity(1);

        const outPal = getBirdPalette(prevRoute, theme);
        const cx = vw * 0.5;
        const cy = clamp(vh * 0.36, 150, vh * 0.48);
        const hScale = vw < 520 ? 5.6 : 9.2;

        const outStart = { ...posRef.current };
        const inStart = { x: outStart.x < cx ? vw + 40 : -40, y: vh * 0.25 };

        const duration = 1480;
        const t0 = performance.now();
        let prevInX = inStart.x;
        let prevInY = inStart.y;
        let prevOutX = outStart.x;
        let prevOutY = outStart.y;
        let heartsBurstFired = false;

        const stepHandoff = (now: number) => {
          const raw = clamp((now - t0) / duration, 0, 1);

          if (raw < 0.7) {
            // Phase A (0 -> 0.70): Trace two halves of a glowing Heart (♥) meeting at the top cleft!
            const p = raw / 0.7;
            const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;

            // Outgoing Bird traces LEFT lobe of Heart (-PI -> 0), blended smoothly from outStart
            const angleLeft = -Math.PI * (1 - eased);
            const targetOut = heartPoint(cx, cy, hScale, angleLeft);
            const blend = clamp(eased * 3.2, 0, 1);
            const ox = outStart.x * (1 - blend) + targetOut.x * blend;
            const oy = outStart.y * (1 - blend) + targetOut.y * blend;

            // Incoming Bird traces RIGHT lobe of Heart (+PI -> 0), blended from inStart
            const angleRight = Math.PI * (1 - eased);
            const targetIn = heartPoint(cx, cy, hScale, angleRight);
            const ix = inStart.x * (1 - blend) + targetIn.x * blend;
            const iy = inStart.y * (1 - blend) + targetIn.y * blend;

            const odx = ox - prevOutX;
            const ody = oy - prevOutY;
            const idx = ix - prevInX;
            const idy = iy - prevInY;

            setHandoffOutFacing(p > 0.85 ? 'right' : odx >= 0 ? 'right' : 'left');
            setFacing(p > 0.85 ? 'left' : idx >= 0 ? 'right' : 'left');

            const flapOut = Math.sin(now * 0.044) * 35;
            const flapIn = Math.sin(now * 0.044 + 0.8) * 35;

            applyOutgoingTransform(ox, oy, clamp(ody * 1.8, -18, 18), flapOut);
            applyPrimaryTransform(ix, iy, clamp(idy * 1.8, -18, 18), flapIn);

            prevOutX = ox;
            prevOutY = oy;
            prevInX = ix;
            prevInY = iy;

            if (now - lastSparkAtRef.current > 38) {
              lastSparkAtRef.current = now;
              emitSpark(ox, oy + 4, outPal.spark, 6.5);
              emitSpark(ix, iy + 4, pal.spark, 6.5);
            }
          } else {
            // Phase B (0.70 -> 1.0): Kiss/Greeting Heart burst at the cleft -> Outgoing fades away, Incoming sweeps to safe perch!
            const p2 = (raw - 0.7) / 0.3;
            const eased2 = 1 - Math.pow(1 - p2, 3);
            const cleft = heartPoint(cx, cy, hScale, 0);

            if (!heartsBurstFired) {
              heartsBurstFired = true;
              for (let k = 0; k < 6; k++) {
                emitSpark(
                  cleft.x + (Math.random() - 0.5) * 44,
                  cleft.y + (Math.random() - 0.5) * 36 - 8,
                  k % 2 === 0 ? '#fb7185' : pal.spark,
                  11,
                  true
                );
              }
            }

            // Outgoing Bird gently drifts slightly upward & fades into sparkles
            const fadeOutX = cleft.x - eased2 * 48;
            const fadeOutY = cleft.y - eased2 * 44;
            setHandoffOutOpacity(clamp(1 - p2 * 1.15, 0, 1));
            applyOutgoingTransform(fadeOutX, fadeOutY, -12, Math.sin(now * 0.03) * 28);

            // Incoming Bird swoops elegantly to the safe card/frame perch
            const ctrlX = (cleft.x + perch.x) * 0.5;
            const ctrlY = Math.min(cleft.y, perch.y) - 64;
            const inv = 1 - eased2;
            const ix = inv * inv * cleft.x + 2 * inv * eased2 * ctrlX + eased2 * eased2 * perch.x;
            const iy = inv * inv * cleft.y + 2 * inv * eased2 * ctrlY + eased2 * eased2 * perch.y;

            const idx = ix - prevInX;
            const idy = iy - prevInY;
            if (Math.abs(idx) > 0.3) setFacing(idx >= 0 ? 'right' : 'left');
            applyPrimaryTransform(ix, iy, clamp(idy * 1.9, -18, 18), Math.sin(now * 0.042) * 34);
            prevInX = ix;
            prevInY = iy;

            if (now - lastSparkAtRef.current > 42) {
              lastSparkAtRef.current = now;
              emitSpark(ix, iy + 5, pal.spark, 6.5);
            }
          }

          if (raw < 1) {
            rafRef.current = requestAnimationFrame(stepHandoff);
          } else {
            rafRef.current = 0;
            setHandoffOutRoute(null);
            setHandoffOutOpacity(1);
            setFacing(perch.x > vw * 0.5 ? 'left' : 'right');
            applyPrimaryTransform(perch.x, perch.y, 0, 0);
            setModeSynced('idle');
            setWingFlutter(true);
            window.setTimeout(() => setWingFlutter(false), 380);
          }
        };

        rafRef.current = requestAnimationFrame(stepHandoff);
        return;
      }

      // Standard Grand Full-Screen Tour (on initial Enter or Lightbox Open)
      cancelActiveFlight();
      setModeSynced('touring');

      const entryFromLeft = birdTourSeq % 2 === 1;
      const waypoints = entryFromLeft
        ? [
            { x: -36, y: vh * 0.24 },
            { x: vw * 0.25, y: vh * 0.14 },
            { x: vw * 0.84, y: vh * 0.32 },
            { x: vw * 0.6, y: vh * 0.72 },
            { x: vw * 0.22, y: vh * 0.44 },
            { x: perch.x, y: perch.y },
          ]
        : [
            { x: vw + 36, y: vh * 0.24 },
            { x: vw * 0.74, y: vh * 0.14 },
            { x: vw * 0.18, y: vh * 0.34 },
            { x: vw * 0.4, y: vh * 0.7 },
            { x: vw * 0.82, y: vh * 0.42 },
            { x: perch.x, y: perch.y },
          ];

      const duration = vw < 500 ? 940 : 1100;
      const t0 = performance.now();
      let prevX = waypoints[0].x;
      let prevY = waypoints[0].y;

      const stepTour = (now: number) => {
        const raw = clamp((now - t0) / duration, 0, 1);
        const eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
        const pt = sampleSpline(waypoints, eased);
        const x = clamp(pt.x, -40, vw + 40);
        const y = clamp(pt.y, 68, vh - 42);

        const dx = x - prevX;
        const dy = y - prevY;
        if (Math.abs(dx) > 0.35) {
          setFacing(dx >= 0 ? 'right' : 'left');
        }
        applyPrimaryTransform(x, y, clamp(dy * 2.0, -20, 20), Math.sin(now * 0.042) * 35);
        prevX = x;
        prevY = y;

        if (now - lastSparkAtRef.current > 38) {
          lastSparkAtRef.current = now;
          emitSpark(x, y + 6, pal.spark, 7);
        }

        if (raw < 1) {
          rafRef.current = requestAnimationFrame(stepTour);
        } else {
          rafRef.current = 0;
          setFacing(perch.x > vw * 0.5 ? 'left' : 'right');
          applyPrimaryTransform(perch.x, perch.y, 0, 0);
          setModeSynced('idle');
          setWingFlutter(true);
          window.setTimeout(() => setWingFlutter(false), 380);
        }
      };

      rafRef.current = requestAnimationFrame(stepTour);
    }, 100);

    return () => {
      window.clearTimeout(startTimer);
      cancelActiveFlight();
    };
  }, [birdEnabled, showWelcomeGate, birdTourSeq, route, prevRoute, theme]);

  // Tap / Click anywhere: fly & peck safely on outer rim/edge — NEVER cover readable text!
  useEffect(() => {
    if (!birdEnabled || showWelcomeGate) return;

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-bird-toggle="true"]')) return;

      lastTapAtRef.current = Date.now();
      setReflectionText('');
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const textOrControl = target.closest(
        'h1, h2, h3, h4, p, li, span, strong, em, button, a, input, textarea, select, label, [role="button"]'
      ) as HTMLElement | null;

      if (textOrControl) {
        const containerCard = target.closest(
          'article, section, [data-bird-perch], .card-depth, .card-depth-soft'
        ) as HTMLElement | null;
        const box = (containerCard ?? textOrControl).getBoundingClientRect();

        // Land cleanly on the TOP outer border rim nearest the user's tap — zero text obscured!
        const goingRight = e.clientX >= posRef.current.x;
        const rimX = clamp(e.clientX, Math.max(36, box.left + 22), Math.min(vw - 36, box.right - 22));
        const rimY = clamp(box.top - 14, 80, vh - 40);
        const beakContactX = rimX + (goingRight ? 16 : -16);
        const beakContactY = rimY + 14;

        runFlight(rimX, rimY, {
          peckOnLand: true,
          exactBeakX: beakContactX,
          exactBeakY: beakContactY,
        });
      } else {
        // Open space / card background edge: land right at tapped spot & peck!
        const goingRight = e.clientX >= posRef.current.x;
        const beakOffsetX = goingRight ? 18 : -18;
        const landX = clamp(e.clientX - beakOffsetX, 34, vw - 34);
        const landY = clamp(e.clientY - 14, 78, vh - 36);

        runFlight(landX, landY, {
          peckOnLand: true,
          exactBeakX: e.clientX,
          exactBeakY: e.clientY,
        });
      }
    };

    document.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [birdEnabled, showWelcomeGate, route, theme]);

  // Button Hover Glance & Colored Shimmer Reaction
  useEffect(() => {
    if (!birdEnabled || showWelcomeGate) return;

    const handleMouseOver = (e: MouseEvent) => {
      if (modeRef.current !== 'idle') return;
      const now = Date.now();
      if (now - hoverCooldownRef.current < 900) return;
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('button, a, [role="button"]') as HTMLElement | null;
      if (!interactive || interactive.closest('[data-bird-toggle="true"]')) return;

      hoverCooldownRef.current = now;
      const r = interactive.getBoundingClientRect();
      const targetCenter = r.left + r.width / 2;
      setFacing(targetCenter >= posRef.current.x ? 'right' : 'left');
      setHeadTilt(r.top > posRef.current.y ? 10 : -8);
      emitSpark(posRef.current.x, posRef.current.y - 6, pal.spark, 5.5);
      window.setTimeout(() => setHeadTilt(0), 650);
    };

    document.addEventListener('mouseover', handleMouseOver, { passive: true });
    return () => document.removeEventListener('mouseover', handleMouseOver);
  }, [birdEnabled, showWelcomeGate, pal.spark]);

  // Scroll-reactive swoop to safe outer borders of newly visible sections
  useEffect(() => {
    if (!birdEnabled || showWelcomeGate) return;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        if (modeRef.current === 'touring' || modeRef.current === 'handoff' || modeRef.current === 'flying')
          return;
        if (Date.now() - lastTapAtRef.current < 2800) return;

        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const anchors = Array.from(document.querySelectorAll<HTMLElement>('[data-bird-perch]'));
        const candidate = anchors.find((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.top >= vh * 0.14 && r.top <= vh * 0.52;
        });

        if (candidate) {
          const key = candidate.dataset.birdPerch || 'sec';
          if (key !== lastScrollPerchRef.current) {
            lastScrollPerchRef.current = key;
            const pt = computeSafePerchForElement(candidate, vw, vh);
            runFlight(pt.x, pt.y, { peckOnLand: false });
          }
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [birdEnabled, showWelcomeGate, route]);

  // Natural lifelike idle behaviors + gentle factual mini-reflection chips
  useEffect(() => {
    if (!birdEnabled || showWelcomeGate || reducedMotionRef.current) return;

    const timer = window.setInterval(() => {
      if (modeRef.current !== 'idle') return;
      const roll = Math.random();

      if (roll < 0.3) {
        setIsBlinking(true);
        window.setTimeout(() => setIsBlinking(false), 150);
      } else if (roll < 0.56) {
        setHeadTilt(Math.random() > 0.5 ? -9 : 11);
        if (Math.random() > 0.55) {
          setFacing((prev) => (prev === 'right' ? 'left' : 'right'));
        }
        window.setTimeout(() => setHeadTilt(0), 750);
      } else if (roll < 0.76) {
        setWingFlutter(true);
        window.setTimeout(() => setWingFlutter(false), 420);
      } else if (roll < 0.88) {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const hopX = clamp(posRef.current.x + (Math.random() - 0.5) * 24, 36, vw - 36);
        const hopY = clamp(posRef.current.y + (Math.random() - 0.5) * 10, 80, vh - 42);
        runFlight(hopX, hopY, { peckOnLand: false });
      } else if (roll < 0.94 && Date.now() - lastTapAtRef.current > 7000) {
        triggerPeck(posRef.current.x + (facing === 'right' ? 16 : -16), posRef.current.y + 12);
      } else if (Date.now() - lastTapAtRef.current > 8500) {
        const pool = [
          pickText(content.notes.note1),
          pickText(content.notes.note2),
          pickText(content.about.values),
        ].filter(Boolean);
        if (pool.length > 0) {
          const msg = pool[Math.floor(Math.random() * pool.length)];
          setReflectionText(msg);
          window.setTimeout(() => setReflectionText(''), 3200);
        }
      }
    }, 2300);

    return () => window.clearInterval(timer);
  }, [birdEnabled, showWelcomeGate, facing, content, pickText]);

  if (!birdEnabled || showWelcomeGate) return null;

  const isInFlight = mode === 'touring' || mode === 'handoff' || mode === 'flying';
  const isPecking = mode === 'pecking';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[60] overflow-hidden select-none"
    >
      {/* Sparkles & Heart Greeting Particles */}
      {sparks.map((s) =>
        s.isHeart ? (
          <span
            key={s.id}
            className="absolute animate-ping font-serif-display font-bold leading-none"
            style={{
              left: `${s.x}px`,
              top: `${s.y}px`,
              fontSize: `${s.size + 4}px`,
              color: s.color,
              marginLeft: '-8px',
              marginTop: '-8px',
              animationDuration: '880ms',
            }}
          >
            ♥
          </span>
        ) : (
          <span
            key={s.id}
            className="absolute rounded-full animate-ping"
            style={{
              left: `${s.x}px`,
              top: `${s.y}px`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              marginLeft: `${-s.size / 2}px`,
              marginTop: `${-s.size / 2}px`,
              backgroundColor: s.color,
              opacity: 0.76,
              animationDuration: '620ms',
            }}
          />
        )
      )}

      {/* Golden Ripple at Beak Peck Coordinates */}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="absolute rounded-full border-2 animate-ping"
          style={{
            left: `${r.x}px`,
            top: `${r.y}px`,
            width: '28px',
            height: '28px',
            marginLeft: '-14px',
            marginTop: '-14px',
            borderColor: r.color,
            animationDuration: '660ms',
          }}
        />
      ))}

      {/* Outgoing Page Bird during Heart-Shaped Handoff */}
      {handoffOutRoute && (
        <div
          ref={outWrapRef}
          className="absolute top-0 left-0 will-change-transform transition-opacity duration-200"
          style={{
            marginLeft: '-26px',
            marginTop: '-24px',
            opacity: handoffOutOpacity,
            transform: `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`,
          }}
        >
          <div ref={outTiltRef}>
            <div
              style={{
                transform: `scaleX(${handoffOutFacing === 'left' ? -1 : 1})`,
                transition: 'transform 140ms ease',
              }}
            >
              <BirdSvg
                route={handoffOutRoute}
                theme={theme}
                uid={`out-${handoffOutRoute}`}
                isInFlight={true}
                wingRef={outWingRef}
              />
            </div>
          </div>
        </div>
      )}

      {/* Primary Active Route Bird */}
      <div
        ref={birdWrapRef}
        className="absolute top-0 left-0 will-change-transform"
        style={{
          marginLeft: '-26px',
          marginTop: '-24px',
          transform: `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`,
        }}
      >
        {/* Gentle Factual Reflection Speech Bubble */}
        {reflectionText && mode === 'idle' && (
          <div className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 dark:bg-[#14233d]/95 text-[#152238] dark:text-[#f3c26b] border border-[var(--border-hairline)] shadow-md animate-[float-text-subtle_2.6s_ease-in-out_infinite]">
            {reflectionText}
          </div>
        )}

        <div ref={bodyTiltRef} className="transition-transform duration-150">
          <div
            className={mode === 'idle' ? 'animate-[float-text-subtle_2.8s_ease-in-out_infinite]' : ''}
            style={{
              transform: `scaleX(${facing === 'left' ? -1 : 1})`,
              transition: 'transform 160ms ease',
            }}
          >
            <BirdSvg
              route={route}
              theme={theme}
              uid={`active-${route}`}
              isInFlight={isInFlight}
              isPecking={isPecking}
              isBlinking={isBlinking}
              headTilt={headTilt}
              wingFlutter={wingFlutter}
              wingRef={wingRef}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

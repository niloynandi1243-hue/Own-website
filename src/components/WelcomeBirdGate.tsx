import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import type { RouteView } from '../types/portfolio';
import { BirdSvg, getBirdPalette } from './BirdSvg';

interface WelcomeBirdActor {
  id: string;
  route: RouteView;
  facing: 'left' | 'right';
}

interface SparkDot {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
}

const WELCOME_LETTERS = ['W', 'E', 'L', 'C', 'O', 'M', 'E'];

const WELCOME_BIRDS: RouteView[] = [
  'home',
  'what-i-do',
  'journey',
  'hobbies',
  'gallery',
  'contact',
];

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

export function WelcomeBirdGate() {
  const { showWelcomeGate, dismissWelcomeGate, theme, t, lang, toggleLang } = useApp();

  const [lettersReady, setLettersReady] = useState(false);
  const [showEnter, setShowEnter] = useState(false);
  const [inFlight, setInFlight] = useState(true);
  const [wingAngles, setWingAngles] = useState<number[]>([0, 0, 0, 0, 0, 0]);
  const [facings, setFacings] = useState<Array<'left' | 'right'>>([
    'right',
    'left',
    'right',
    'left',
    'right',
    'left',
  ]);
  const [sparks, setSparks] = useState<SparkDot[]>([]);
  const [isLeaving, setIsLeaving] = useState(false);

  const birdElRefs = useRef<Array<HTMLDivElement | null>>([]);
  const rafRef = useRef<number>(0);
  const sparkIdRef = useRef(1);
  const lastSparkRef = useRef(0);

  const isDark = theme === 'dark';

  const emitSpark = (x: number, y: number, color: string, size = 7) => {
    const id = sparkIdRef.current++;
    setSparks((prev) => [...prev.slice(-24), { id, x, y, color, size }]);
    window.setTimeout(() => {
      setSparks((prev) => prev.filter((s) => s.id !== id));
    }, 640);
  };

  useEffect(() => {
    if (!showWelcomeGate) return;

    setLettersReady(false);
    setShowEnter(false);
    setIsLeaving(false);
    setInFlight(true);

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isMobile = vw < 640;

    // 4-directional entry waypoints converging cleanly around WELCOME, then settling at safe outer corners
    const entries = [
      { sx: -46, sy: vh * 0.14, mx: vw * 0.34, my: vh * 0.34, ex: clamp(vw * 0.14, 34, 180), ey: clamp(vh * 0.18, 72, 160) },
      { sx: vw + 46, sy: vh * 0.16, mx: vw * 0.64, my: vh * 0.36, ex: clamp(vw * 0.86, vw - 180, vw - 34), ey: clamp(vh * 0.18, 72, 160) },
      { sx: -46, sy: vh * 0.82, mx: vw * 0.38, my: vh * 0.48, ex: clamp(vw * 0.11, 32, 150), ey: clamp(vh * 0.72, vh - 210, vh - 90) },
      { sx: vw + 46, sy: vh * 0.8, mx: vw * 0.62, my: vh * 0.46, ex: clamp(vw * 0.89, vw - 150, vw - 32), ey: clamp(vh * 0.72, vh - 210, vh - 90) },
      { sx: -46, sy: vh * 0.44, mx: vw * 0.48, my: vh * 0.3, ex: clamp(isMobile ? vw * 0.24 : vw * 0.26, 48, vw * 0.34), ey: clamp(vh * 0.24, 96, 190) },
      { sx: vw + 46, sy: vh * 0.45, mx: vw * 0.52, my: vh * 0.32, ex: clamp(isMobile ? vw * 0.76 : vw * 0.74, vw * 0.66, vw - 48), ey: clamp(vh * 0.24, 96, 190) },
    ];

    const letterTimer = window.setTimeout(() => setLettersReady(true), 120);
    // Enter button rises smoothly ~1s after WELCOME finishes forming
    const enterTimer = window.setTimeout(() => setShowEnter(true), 2150);

    const duration = 1480;
    const t0 = performance.now();

    const step = (now: number) => {
      const raw = clamp((now - t0) / duration, 0, 1);
      const t = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
      const inv = 1 - t;

      const nextWings: number[] = [];
      const nextFacings: Array<'left' | 'right'> = [];

      entries.forEach((cfg, idx) => {
        const el = birdElRefs.current[idx];
        const x = inv * inv * cfg.sx + 2 * inv * t * cfg.mx + t * t * cfg.ex;
        const y = inv * inv * cfg.sy + 2 * inv * t * cfg.my + t * t * cfg.ey;
        const vx = 2 * inv * (cfg.mx - cfg.sx) + 2 * t * (cfg.ex - cfg.mx);
        const vy = 2 * inv * (cfg.my - cfg.sy) + 2 * t * (cfg.ey - cfg.my);
        const tilt = clamp((vy / (Math.abs(vx) + 55)) * 18, -20, 20);
        const flap = Math.sin(now * 0.044 + idx * 0.9) * 35;

        nextWings.push(flap);
        nextFacings.push(vx >= 0 ? 'right' : 'left');

        if (el) {
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`;
        }

        if (now - lastSparkRef.current > 68 && Math.random() > 0.4) {
          const pal = getBirdPalette(WELCOME_BIRDS[idx], theme);
          emitSpark(x, y + 4, pal.spark, 6.5);
        }
      });

      if (now - lastSparkRef.current > 68) {
        lastSparkRef.current = now;
      }

      setWingAngles(nextWings);
      setFacings(nextFacings);

      if (raw < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = 0;
        setInFlight(false);
        setWingAngles([0, 0, 0, 0, 0, 0]);
        setFacings(
          entries.map((cfg) => (cfg.ex < vw * 0.5 ? 'right' : 'left'))
        );
      }
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      window.clearTimeout(letterTimer);
      window.clearTimeout(enterTimer);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [showWelcomeGate, theme]);

  const handleEnter = () => {
    if (isLeaving) return;
    setIsLeaving(true);
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    WELCOME_BIRDS.forEach((bRoute, idx) => {
      const pal = getBirdPalette(bRoute, theme);
      emitSpark(vw * (0.2 + idx * 0.12), vh * 0.55, pal.spark, 9);
    });
    window.setTimeout(() => {
      dismissWelcomeGate();
    }, 280);
  };

  const birds: WelcomeBirdActor[] = WELCOME_BIRDS.map((bRoute, i) => ({
    id: `wb-${bRoute}`,
    route: bRoute,
    facing: facings[i] ?? 'right',
  }));

  return (
    <AnimatePresence>
      {showWelcomeGate && (
        <motion.div
          key="welcome-bird-gate"
          initial={{ opacity: 1 }}
          animate={{ opacity: isLeaving ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42, ease: 'easeOut' }}
          className={`fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden select-none px-4 ${
            isDark
              ? 'bg-[#0b1424] text-[#f6f3ed]'
              : 'bg-gradient-to-br from-[#fdf7f2] via-[#f6f9fe] to-[#effaf4] text-[#111d33]'
          }`}
        >
          {/* Day / Night Sky Ambient Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -left-32 w-[460px] h-[460px] rounded-full bg-[#ffd8be]/55 dark:bg-[#f3c26b]/14 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -right-32 w-[460px] h-[460px] rounded-full bg-[#c4e3fd]/55 dark:bg-sky-500/14 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[360px] rounded-full bg-[#fde8ba]/45 dark:bg-emerald-500/10 blur-3xl"
          />

          {/* Sunlit Bokeh Motes (Light) / Starry Fireflies (Dark) */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {[
              { top: '14%', left: '22%', d: '2.4s', lightColor: 'bg-[#e7763e]/45' },
              { top: '24%', left: '78%', d: '3.1s', lightColor: 'bg-[#3c8ed1]/45' },
              { top: '68%', left: '16%', d: '2.9s', lightColor: 'bg-[#2d8f61]/45' },
              { top: '74%', left: '84%', d: '2.2s', lightColor: 'bg-[#e59c30]/50' },
              { top: '42%', left: '12%', d: '3.5s', lightColor: 'bg-[#d85a86]/40' },
              { top: '38%', left: '88%', d: '2.7s', lightColor: 'bg-[#4b65b8]/45' },
            ].map((star, i) => (
              <span
                key={i}
                className={`absolute rounded-full animate-pulse ${
                  isDark
                    ? 'w-1.5 h-1.5 bg-[#f3c26b]/80'
                    : `w-2.5 h-2.5 ${star.lightColor}`
                }`}
                style={{ top: star.top, left: star.left, animationDuration: star.d }}
              />
            ))}
          </div>

          {/* Top Controls: Language + Subtle Skip */}
          <div className="absolute top-5 right-5 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="btn-depth btn-depth-slate h-9 px-3.5 rounded-full text-xs font-semibold cursor-pointer"
            >
              {lang === 'en' ? 'বাংলা' : 'EN'}
            </button>
            <button
              type="button"
              onClick={handleEnter}
              className="btn-depth btn-depth-slate h-9 px-3.5 rounded-full text-xs font-semibold cursor-pointer opacity-80 hover:opacity-100"
            >
              {t.bird.skipIntro}
            </button>
          </div>

          {/* Colorful Flight Sparkles */}
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-10">
            {sparks.map((s) => (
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
                  opacity: 0.78,
                  animationDuration: '640ms',
                }}
              />
            ))}

            {/* 6 Colorful Birds Entering From 4 Directions & Settling on Safe Outer Rim */}
            {birds.map((bird, idx) => (
              <div
                key={bird.id}
                ref={(el) => {
                  birdElRefs.current[idx] = el;
                }}
                className="absolute top-0 left-0 will-change-transform"
                style={{
                  marginLeft: '-24px',
                  marginTop: '-22px',
                  transform: 'translate3d(-60px, -60px, 0)',
                }}
              >
                <div
                  className={inFlight ? '' : 'animate-[float-text-subtle_3s_ease-in-out_infinite]'}
                  style={{
                    transform: `scaleX(${bird.facing === 'left' ? -1 : 1})`,
                    transition: 'transform 180ms ease',
                  }}
                >
                  <BirdSvg
                    route={bird.route}
                    theme={theme}
                    uid={bird.id}
                    isInFlight={inFlight}
                    wingAngle={inFlight ? wingAngles[idx] : undefined}
                    className="w-10 h-9 sm:w-13 sm:h-11"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Centerpiece WELCOME Letters & Delayed Rising Enter Button */}
          <div className="relative z-20 flex flex-col items-center text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-white/85 dark:bg-[#14233d]/85 border border-[var(--border-hairline)] shadow-xs text-[#d9622a] dark:text-[#f3c26b]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Niloy.</span>
            </motion.div>

            {/* Letter-by-letter illuminated WELCOME written by the colorful birds */}
            <h1
              aria-label="WELCOME"
              className="font-serif-display flex items-center justify-center gap-1.5 sm:gap-3 text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[0.08em]"
            >
              {WELCOME_LETTERS.map((ch, idx) => {
                const pal = getBirdPalette(WELCOME_BIRDS[idx % WELCOME_BIRDS.length], theme);
                return (
                  <motion.span
                    key={ch + idx}
                    initial={{ opacity: 0, y: 20, scale: 0.72 }}
                    animate={
                      lettersReady
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0, y: 20, scale: 0.72 }
                    }
                    transition={{
                      duration: 0.44,
                      delay: 0.16 + idx * 0.14,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block drop-shadow-[0_6px_18px_rgba(21,34,56,0.12)]"
                    style={{
                      color: isDark ? pal.breastStart : pal.breastEnd,
                    }}
                  >
                    {ch}
                  </motion.span>
                );
              })}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={lettersReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.5, delay: 1.05 }}
              className="mt-4 text-sm sm:text-lg font-medium text-[#4a5568] dark:text-slate-300 max-w-lg text-balance"
            >
              {t.bird.welcomeSubtitle}
            </motion.p>

            {/* Rising Enter Button (~1s after WELCOME forms) */}
            <div className="mt-9 h-14 flex items-center justify-center">
              <AnimatePresence>
                {showEnter && (
                  <motion.button
                    type="button"
                    onClick={handleEnter}
                    initial={{ opacity: 0, y: 46, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    className="btn-depth btn-depth-terracotta inline-flex items-center gap-3 h-13 px-9 rounded-full text-base font-bold tracking-wide cursor-pointer shadow-xl"
                  >
                    <span>{t.bird.enterSite}</span>
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

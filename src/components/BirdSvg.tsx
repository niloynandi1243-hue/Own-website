import type { Ref } from 'react';
import type { RouteView, ThemeMode } from '../types/portfolio';

export interface BirdPalette {
  breastStart: string;
  breastEnd: string;
  backStart: string;
  backEnd: string;
  wingFill: string;
  spark: string;
  leg: string;
}

export const BIRD_PALETTES: Record<RouteView, { light: BirdPalette; dark: BirdPalette }> = {
  home: {
    light: {
      breastStart: '#f8a36f',
      breastEnd: '#d9622a',
      backStart: '#263d66',
      backEnd: '#152238',
      wingFill: '#2f4c7d',
      spark: '#e7763e',
      leg: '#b85c2a',
    },
    dark: {
      breastStart: '#fde68a',
      breastEnd: '#f59e0b',
      backStart: '#38558a',
      backEnd: '#192b4d',
      wingFill: '#496aa6',
      spark: '#f3c26b',
      leg: '#f3c26b',
    },
  },
  about: {
    light: {
      breastStart: '#fda482',
      breastEnd: '#d9572a',
      backStart: '#30436b',
      backEnd: '#182442',
      wingFill: '#3b5282',
      spark: '#e7763e',
      leg: '#b84c1b',
    },
    dark: {
      breastStart: '#fed7aa',
      breastEnd: '#fb923c',
      backStart: '#41598c',
      backEnd: '#1c2b4a',
      wingFill: '#546fa8',
      spark: '#fdba74',
      leg: '#fdba74',
    },
  },
  'what-i-do': {
    light: {
      breastStart: '#93c5fd',
      breastEnd: '#246eab',
      backStart: '#1e4273',
      backEnd: '#102747',
      wingFill: '#2b5b9c',
      spark: '#3c8ed1',
      leg: '#1d5e96',
    },
    dark: {
      breastStart: '#bae6fd',
      breastEnd: '#38bdf8',
      backStart: '#23528c',
      backEnd: '#112a4a',
      wingFill: '#336eb5',
      spark: '#7dd3fc',
      leg: '#7dd3fc',
    },
  },
  journey: {
    light: {
      breastStart: '#6ee7b7',
      breastEnd: '#1d6f49',
      backStart: '#164a35',
      backEnd: '#0b2b1e',
      wingFill: '#226b4c',
      spark: '#2d8f61',
      leg: '#196640',
    },
    dark: {
      breastStart: '#a7f3d0',
      breastEnd: '#34d399',
      backStart: '#1c5e42',
      backEnd: '#0e3323',
      wingFill: '#277a57',
      spark: '#6ee7b7',
      leg: '#6ee7b7',
    },
  },
  hobbies: {
    light: {
      breastStart: '#f9a8d4',
      breastEnd: '#b53d68',
      backStart: '#5e2144',
      backEnd: '#381028',
      wingFill: '#7a2b58',
      spark: '#d85a86',
      leg: '#a42f59',
    },
    dark: {
      breastStart: '#fbcfe8',
      breastEnd: '#f472b6',
      backStart: '#6e2850',
      backEnd: '#3b132b',
      wingFill: '#8c3567',
      spark: '#f9a8d4',
      leg: '#f9a8d4',
    },
  },
  gallery: {
    light: {
      breastStart: '#fde68a',
      breastEnd: '#c87b16',
      backStart: '#5c3c0e',
      backEnd: '#362105',
      wingFill: '#784f14',
      spark: '#e59c30',
      leg: '#9b5b0a',
    },
    dark: {
      breastStart: '#fef08a',
      breastEnd: '#fbbf24',
      backStart: '#6b4712',
      backEnd: '#3d2707',
      wingFill: '#8a5d1a',
      spark: '#fcd34d',
      leg: '#fcd34d',
    },
  },
  contact: {
    light: {
      breastStart: '#a5b4fc',
      breastEnd: '#344a96',
      backStart: '#25316b',
      backEnd: '#141b42',
      wingFill: '#33438f',
      spark: '#4b65b8',
      leg: '#2e438a',
    },
    dark: {
      breastStart: '#c7d2fe',
      breastEnd: '#818cf8',
      backStart: '#304087',
      backEnd: '#18214f',
      wingFill: '#4256ad',
      spark: '#a5b4fc',
      leg: '#a5b4fc',
    },
  },
  admin: {
    light: {
      breastStart: '#6ee7b7',
      breastEnd: '#1d6f49',
      backStart: '#164a35',
      backEnd: '#0b2b1e',
      wingFill: '#226b4c',
      spark: '#2d8f61',
      leg: '#196640',
    },
    dark: {
      breastStart: '#a7f3d0',
      breastEnd: '#34d399',
      backStart: '#1c5e42',
      backEnd: '#0e3323',
      wingFill: '#277a57',
      spark: '#6ee7b7',
      leg: '#6ee7b7',
    },
  },
};

export function getBirdPalette(route: RouteView, theme: ThemeMode): BirdPalette {
  return theme === 'dark' ? BIRD_PALETTES[route].dark : BIRD_PALETTES[route].light;
}

export function BirdSvg({
  route,
  theme,
  uid,
  isInFlight,
  isPecking = false,
  isBlinking = false,
  headTilt = 0,
  wingFlutter = false,
  wingAngle,
  wingRef,
  className = 'w-11 h-10 sm:w-[54px] sm:h-[48px]',
}: {
  route: RouteView;
  theme: ThemeMode;
  uid: string;
  isInFlight: boolean;
  isPecking?: boolean;
  isBlinking?: boolean;
  headTilt?: number;
  wingFlutter?: boolean;
  wingAngle?: number;
  wingRef?: Ref<SVGGElement>;
  className?: string;
}) {
  const pal = getBirdPalette(route, theme);
  const isDark = theme === 'dark';

  return (
    <svg
      viewBox="0 0 88 76"
      className={`${className} drop-shadow-[0_8px_14px_rgba(21,34,56,0.26)] dark:drop-shadow-[0_8px_16px_rgba(0,0,0,0.62)]`}
    >
      <defs>
        <linearGradient id={`breast-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={pal.breastStart} />
          <stop offset="100%" stopColor={pal.breastEnd} />
        </linearGradient>
        <linearGradient id={`back-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={pal.backStart} />
          <stop offset="100%" stopColor={pal.backEnd} />
        </linearGradient>
      </defs>

      {/* Perched legs (tucked neatly during flight) */}
      <g
        className="transition-all duration-200"
        style={{
          opacity: isInFlight ? 0 : 1,
          transform: isInFlight ? 'translateY(-5px)' : 'translateY(0)',
        }}
      >
        <path
          d="M38 56 L36 66 M36 66 L32 68 M36 66 L41 68"
          stroke={pal.leg}
          strokeWidth="2.1"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M47 56 L47 66 M47 66 L43 68 M47 66 L52 68"
          stroke={pal.leg}
          strokeWidth="2.1"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Tail Feathers */}
      <g
        style={{
          transformOrigin: '26px 46px',
          transform: isInFlight ? 'rotate(-10deg)' : 'rotate(0deg)',
          transition: 'transform 220ms ease',
        }}
      >
        <path d="M26 44 L6 34 L12 43 L4 45 L24 51 Z" fill={`url(#back-${uid})`} />
        <path d="M24 46 L10 47 L22 52 Z" fill={pal.spark} opacity="0.8" />
      </g>

      {/* Plump Body & Colored Breast */}
      <path
        d="M22 45 C22 30, 38 24, 52 32 C60 36, 58 55, 44 57 C32 58, 22 53, 22 45 Z"
        fill={`url(#back-${uid})`}
      />
      <path
        d="M34 36 C44 33, 56 38, 56 48 C55 55, 43 58, 34 55 C28 52, 28 40, 34 36 Z"
        fill={`url(#breast-${uid})`}
      />
      <ellipse cx="44" cy="49" rx="9" ry="6.5" fill="#fff7ee" opacity="0.48" />

      {/* Articulated Head + Eye + Beak */}
      <g
        className={isPecking ? 'animate-bird-peck' : ''}
        style={{
          transformOrigin: '52px 33px',
          transform: isPecking ? undefined : `rotate(${headTilt}deg)`,
          transition: isPecking ? undefined : 'transform 260ms ease',
        }}
      >
        <circle cx="56" cy="27" r="12.5" fill={`url(#back-${uid})`} />
        <path
          d="M48 30 C52 24, 62 24, 66 32 C64 38, 52 39, 48 30 Z"
          fill={`url(#breast-${uid})`}
          opacity="0.92"
        />
        <circle cx="59" cy="31" r="2.7" fill="#fb7185" opacity="0.45" />

        {/* Upper & Lower Beak */}
        <path d="M66 24 L80 26.5 L66 29.5 Z" fill={isDark ? '#fbbf24' : '#f59e0b'} />
        <path
          d="M66 28.5 L77 30 L66 31.5 Z"
          fill={isDark ? '#d97706' : '#b45309'}
          style={{
            transformOrigin: '66px 29px',
            transform: isPecking ? 'rotate(12deg)' : 'rotate(0deg)',
            transition: 'transform 110ms ease',
          }}
        />

        {/* Eye + Eyelid Blink */}
        <g
          style={{
            transformOrigin: '60px 24px',
            transform: `scaleY(${isBlinking ? 0.12 : 1})`,
            transition: 'transform 90ms ease',
          }}
        >
          <circle cx="60" cy="24" r="3" fill="#0b1424" />
          <circle cx="61" cy="23" r="1.05" fill="#ffffff" />
        </g>
      </g>

      {/* Articulated Wing */}
      <g
        ref={wingRef}
        style={{
          transformOrigin: '36px 36px',
          transform:
            wingAngle !== undefined
              ? `rotate(${wingAngle}deg)`
              : wingFlutter
              ? 'rotate(-28deg)'
              : undefined,
          transition: isInFlight || wingAngle !== undefined ? undefined : 'transform 220ms ease',
        }}
      >
        <path
          d="M30 36 C36 24, 50 28, 48 41 C45 48, 31 46, 26 42 Z"
          fill={pal.wingFill}
          stroke={pal.spark}
          strokeWidth="1.25"
          strokeOpacity="0.8"
        />
        <path
          d="M32 39 C38 32, 46 34, 44 42"
          stroke="#ffffff"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.45"
          fill="none"
        />
      </g>
    </svg>
  );
}

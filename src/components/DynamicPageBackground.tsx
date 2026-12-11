import { useEffect, useMemo } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { useApp } from '../contexts/AppContext';
import type { RouteView } from '../types/portfolio';

interface BgPalette {
  canvasWash: string;
  auroraTopRight: string;
  auroraBottomLeft: string;
  auroraCenter: string;
  beamGradient: string;
  motifStroke: string;
  motifStrokeStrong: string;
  motifFill: string;
  motifGlow: string;
  particleColors: [string, string, string];
  gridColor: string;
}

const LIGHT_BG_THEMES: Record<RouteView, BgPalette> = {
  home: {
    canvasWash:
      'linear-gradient(145deg, #fdf8f4 0%, #f5f8fd 48%, #f3faf6 100%)',
    auroraTopRight: 'rgba(249, 134, 72, 0.36)',
    auroraBottomLeft: 'rgba(56, 152, 236, 0.30)',
    auroraCenter: 'rgba(245, 178, 66, 0.24)',
    beamGradient: 'linear-gradient(125deg, rgba(255, 198, 145, 0.26) 0%, rgba(255,255,255,0) 62%)',
    motifStroke: 'rgba(217, 98, 42, 0.34)',
    motifStrokeStrong: 'rgba(36, 110, 171, 0.28)',
    motifFill: 'rgba(253, 214, 186, 0.56)',
    motifGlow: 'rgba(216, 236, 252, 0.62)',
    particleColors: ['#e7763e', '#2d8f61', '#3c8ed1'],
    gridColor: 'rgba(21, 34, 56, 0.065)',
  },
  about: {
    canvasWash:
      'linear-gradient(145deg, #fff6f0 0%, #fdfaf5 52%, #fff3e6 100%)',
    auroraTopRight: 'rgba(240, 128, 72, 0.38)',
    auroraBottomLeft: 'rgba(245, 184, 88, 0.32)',
    auroraCenter: 'rgba(232, 110, 128, 0.20)',
    beamGradient: 'linear-gradient(125deg, rgba(255, 206, 168, 0.3) 0%, rgba(255,255,255,0) 64%)',
    motifStroke: 'rgba(205, 84, 30, 0.36)',
    motifStrokeStrong: 'rgba(229, 142, 38, 0.32)',
    motifFill: 'rgba(253, 212, 185, 0.62)',
    motifGlow: 'rgba(252, 229, 182, 0.56)',
    particleColors: ['#ee854f', '#e59c30', '#d9622a'],
    gridColor: 'rgba(184, 76, 27, 0.065)',
  },
  'what-i-do': {
    canvasWash:
      'linear-gradient(145deg, #f2f8ff 0%, #f8fbff 50%, #eef6fe 100%)',
    auroraTopRight: 'rgba(56, 152, 236, 0.36)',
    auroraBottomLeft: 'rgba(34, 184, 207, 0.28)',
    auroraCenter: 'rgba(99, 134, 244, 0.22)',
    beamGradient: 'linear-gradient(125deg, rgba(165, 216, 255, 0.32) 0%, rgba(255,255,255,0) 64%)',
    motifStroke: 'rgba(33, 108, 178, 0.36)',
    motifStrokeStrong: 'rgba(14, 148, 180, 0.30)',
    motifFill: 'rgba(194, 229, 255, 0.60)',
    motifGlow: 'rgba(196, 238, 250, 0.56)',
    particleColors: ['#3c8ed1', '#0ea5e9', '#4b65b8'],
    gridColor: 'rgba(29, 94, 150, 0.068)',
  },
  journey: {
    canvasWash:
      'linear-gradient(145deg, #f1fbf5 0%, #f7fcf9 50%, #edf9f5 100%)',
    auroraTopRight: 'rgba(42, 168, 110, 0.34)',
    auroraBottomLeft: 'rgba(56, 189, 172, 0.28)',
    auroraCenter: 'rgba(132, 204, 122, 0.22)',
    beamGradient: 'linear-gradient(125deg, rgba(167, 243, 208, 0.30) 0%, rgba(255,255,255,0) 64%)',
    motifStroke: 'rgba(24, 122, 74, 0.38)',
    motifStrokeStrong: 'rgba(20, 140, 118, 0.30)',
    motifFill: 'rgba(190, 238, 212, 0.62)',
    motifGlow: 'rgba(208, 245, 224, 0.58)',
    particleColors: ['#2d8f61', '#10b981', '#0d9488'],
    gridColor: 'rgba(25, 102, 64, 0.068)',
  },
  hobbies: {
    canvasWash:
      'linear-gradient(145deg, #fff3f7 0%, #fdf8fb 50%, #fff4ef 100%)',
    auroraTopRight: 'rgba(228, 92, 142, 0.34)',
    auroraBottomLeft: 'rgba(249, 142, 110, 0.28)',
    auroraCenter: 'rgba(232, 121, 186, 0.22)',
    beamGradient: 'linear-gradient(125deg, rgba(251, 207, 224, 0.34) 0%, rgba(255,255,255,0) 64%)',
    motifStroke: 'rgba(181, 61, 104, 0.36)',
    motifStrokeStrong: 'rgba(217, 98, 42, 0.28)',
    motifFill: 'rgba(250, 205, 222, 0.62)',
    motifGlow: 'rgba(253, 218, 206, 0.54)',
    particleColors: ['#d85a86', '#f43f5e', '#e7763e'],
    gridColor: 'rgba(164, 47, 89, 0.062)',
  },
  gallery: {
    canvasWash:
      'linear-gradient(145deg, #fffaf0 0%, #fefcf6 52%, #fff4e2 100%)',
    auroraTopRight: 'rgba(236, 162, 42, 0.38)',
    auroraBottomLeft: 'rgba(249, 128, 72, 0.28)',
    auroraCenter: 'rgba(251, 191, 36, 0.25)',
    beamGradient: 'linear-gradient(125deg, rgba(253, 224, 145, 0.34) 0%, rgba(255,255,255,0) 64%)',
    motifStroke: 'rgba(196, 116, 14, 0.38)',
    motifStrokeStrong: 'rgba(217, 98, 42, 0.30)',
    motifFill: 'rgba(252, 224, 162, 0.64)',
    motifGlow: 'rgba(253, 232, 190, 0.56)',
    particleColors: ['#e59c30', '#d97706', '#e7763e'],
    gridColor: 'rgba(155, 91, 10, 0.065)',
  },
  contact: {
    canvasWash:
      'linear-gradient(145deg, #f3f5ff 0%, #f8f9fe 52%, #eef4ff 100%)',
    auroraTopRight: 'rgba(84, 110, 212, 0.36)',
    auroraBottomLeft: 'rgba(56, 168, 226, 0.28)',
    auroraCenter: 'rgba(139, 92, 246, 0.20)',
    beamGradient: 'linear-gradient(125deg, rgba(199, 210, 254, 0.34) 0%, rgba(255,255,255,0) 64%)',
    motifStroke: 'rgba(56, 78, 168, 0.36)',
    motifStrokeStrong: 'rgba(36, 110, 171, 0.28)',
    motifFill: 'rgba(208, 218, 252, 0.62)',
    motifGlow: 'rgba(206, 232, 254, 0.56)',
    particleColors: ['#4b65b8', '#6366f1', '#3c8ed1'],
    gridColor: 'rgba(46, 67, 138, 0.068)',
  },
  admin: {
    canvasWash:
      'linear-gradient(145deg, #f2fbf6 0%, #f7fafd 52%, #eef6fb 100%)',
    auroraTopRight: 'rgba(45, 143, 97, 0.32)',
    auroraBottomLeft: 'rgba(60, 142, 209, 0.28)',
    auroraCenter: 'rgba(229, 156, 48, 0.18)',
    beamGradient: 'linear-gradient(125deg, rgba(187, 247, 208, 0.26) 0%, rgba(255,255,255,0) 64%)',
    motifStroke: 'rgba(29, 111, 73, 0.34)',
    motifStrokeStrong: 'rgba(36, 110, 171, 0.26)',
    motifFill: 'rgba(204, 238, 218, 0.56)',
    motifGlow: 'rgba(212, 234, 252, 0.50)',
    particleColors: ['#2d8f61', '#3c8ed1', '#e59c30'],
    gridColor: 'rgba(25, 102, 64, 0.062)',
  },
};

const DARK_BG_THEMES: Record<RouteView, BgPalette> = {
  home: {
    canvasWash:
      'linear-gradient(145deg, #0b1424 0%, #0e1a30 50%, #0a1626 100%)',
    auroraTopRight: 'rgba(243, 194, 107, 0.20)',
    auroraBottomLeft: 'rgba(56, 189, 248, 0.18)',
    auroraCenter: 'rgba(52, 211, 153, 0.13)',
    beamGradient: 'linear-gradient(125deg, rgba(243, 194, 107, 0.12) 0%, rgba(11,20,36,0) 62%)',
    motifStroke: 'rgba(243, 194, 107, 0.28)',
    motifStrokeStrong: 'rgba(125, 211, 252, 0.22)',
    motifFill: 'rgba(243, 194, 107, 0.10)',
    motifGlow: 'rgba(56, 189, 248, 0.10)',
    particleColors: ['#f3c26b', '#7dd3fc', '#6ee7b7'],
    gridColor: 'rgba(243, 194, 107, 0.065)',
  },
  about: {
    canvasWash:
      'linear-gradient(145deg, #0d1424 0%, #16182c 52%, #0c1424 100%)',
    auroraTopRight: 'rgba(251, 146, 60, 0.21)',
    auroraBottomLeft: 'rgba(243, 194, 107, 0.18)',
    auroraCenter: 'rgba(244, 114, 182, 0.11)',
    beamGradient: 'linear-gradient(125deg, rgba(251, 146, 60, 0.12) 0%, rgba(11,20,36,0) 62%)',
    motifStroke: 'rgba(253, 186, 116, 0.28)',
    motifStrokeStrong: 'rgba(243, 194, 107, 0.22)',
    motifFill: 'rgba(251, 146, 60, 0.11)',
    motifGlow: 'rgba(243, 194, 107, 0.10)',
    particleColors: ['#fdba74', '#f3c26b', '#fca5a5'],
    gridColor: 'rgba(253, 186, 116, 0.06)',
  },
  'what-i-do': {
    canvasWash:
      'linear-gradient(145deg, #091526 0%, #0d1d38 52%, #091424 100%)',
    auroraTopRight: 'rgba(56, 189, 248, 0.22)',
    auroraBottomLeft: 'rgba(96, 165, 250, 0.19)',
    auroraCenter: 'rgba(125, 211, 252, 0.12)',
    beamGradient: 'linear-gradient(125deg, rgba(56, 189, 248, 0.13) 0%, rgba(9,21,38,0) 62%)',
    motifStroke: 'rgba(125, 211, 252, 0.28)',
    motifStrokeStrong: 'rgba(96, 165, 250, 0.24)',
    motifFill: 'rgba(56, 189, 248, 0.11)',
    motifGlow: 'rgba(96, 165, 250, 0.10)',
    particleColors: ['#7dd3fc', '#60a5fa', '#bae6fd'],
    gridColor: 'rgba(125, 211, 252, 0.06)',
  },
  journey: {
    canvasWash:
      'linear-gradient(145deg, #091820 0%, #0d212b 52%, #091520 100%)',
    auroraTopRight: 'rgba(52, 211, 153, 0.22)',
    auroraBottomLeft: 'rgba(16, 185, 129, 0.18)',
    auroraCenter: 'rgba(110, 231, 183, 0.12)',
    beamGradient: 'linear-gradient(125deg, rgba(52, 211, 153, 0.12) 0%, rgba(9,24,32,0) 62%)',
    motifStroke: 'rgba(110, 231, 183, 0.28)',
    motifStrokeStrong: 'rgba(45, 212, 191, 0.24)',
    motifFill: 'rgba(52, 211, 153, 0.11)',
    motifGlow: 'rgba(45, 212, 191, 0.10)',
    particleColors: ['#6ee7b7', '#34d399', '#a7f3d0'],
    gridColor: 'rgba(110, 231, 183, 0.06)',
  },
  hobbies: {
    canvasWash:
      'linear-gradient(145deg, #121226 0%, #1b1630 52%, #101424 100%)',
    auroraTopRight: 'rgba(244, 114, 182, 0.21)',
    auroraBottomLeft: 'rgba(251, 113, 133, 0.18)',
    auroraCenter: 'rgba(243, 194, 107, 0.11)',
    beamGradient: 'linear-gradient(125deg, rgba(244, 114, 182, 0.12) 0%, rgba(18,18,38,0) 62%)',
    motifStroke: 'rgba(249, 168, 212, 0.28)',
    motifStrokeStrong: 'rgba(253, 164, 175, 0.22)',
    motifFill: 'rgba(244, 114, 182, 0.11)',
    motifGlow: 'rgba(243, 194, 107, 0.09)',
    particleColors: ['#f9a8d4', '#f472b6', '#fde68a'],
    gridColor: 'rgba(249, 168, 212, 0.06)',
  },
  gallery: {
    canvasWash:
      'linear-gradient(145deg, #111524 0%, #191a2c 52%, #0e1424 100%)',
    auroraTopRight: 'rgba(251, 191, 36, 0.22)',
    auroraBottomLeft: 'rgba(245, 158, 11, 0.18)',
    auroraCenter: 'rgba(253, 224, 71, 0.11)',
    beamGradient: 'linear-gradient(125deg, rgba(251, 191, 36, 0.12) 0%, rgba(17,21,36,0) 62%)',
    motifStroke: 'rgba(252, 211, 77, 0.28)',
    motifStrokeStrong: 'rgba(251, 146, 60, 0.22)',
    motifFill: 'rgba(251, 191, 36, 0.11)',
    motifGlow: 'rgba(245, 158, 11, 0.10)',
    particleColors: ['#fcd34d', '#fbbf24', '#fef08a'],
    gridColor: 'rgba(252, 211, 77, 0.06)',
  },
  contact: {
    canvasWash:
      'linear-gradient(145deg, #0b1328 0%, #111a3a 52%, #0b1426 100%)',
    auroraTopRight: 'rgba(129, 140, 248, 0.23)',
    auroraBottomLeft: 'rgba(99, 102, 241, 0.19)',
    auroraCenter: 'rgba(165, 180, 252, 0.12)',
    beamGradient: 'linear-gradient(125deg, rgba(129, 140, 248, 0.13) 0%, rgba(11,19,40,0) 62%)',
    motifStroke: 'rgba(165, 180, 252, 0.28)',
    motifStrokeStrong: 'rgba(125, 211, 252, 0.22)',
    motifFill: 'rgba(129, 140, 248, 0.11)',
    motifGlow: 'rgba(99, 102, 241, 0.10)',
    particleColors: ['#a5b4fc', '#818cf8', '#c7d2fe'],
    gridColor: 'rgba(165, 180, 252, 0.065)',
  },
  admin: {
    canvasWash:
      'linear-gradient(145deg, #091622 0%, #0e1d30 52%, #0b1424 100%)',
    auroraTopRight: 'rgba(52, 211, 153, 0.20)',
    auroraBottomLeft: 'rgba(96, 165, 250, 0.17)',
    auroraCenter: 'rgba(243, 194, 107, 0.11)',
    beamGradient: 'linear-gradient(125deg, rgba(52, 211, 153, 0.11) 0%, rgba(9,22,34,0) 62%)',
    motifStroke: 'rgba(110, 231, 183, 0.26)',
    motifStrokeStrong: 'rgba(125, 211, 252, 0.22)',
    motifFill: 'rgba(52, 211, 153, 0.10)',
    motifGlow: 'rgba(96, 165, 250, 0.10)',
    particleColors: ['#6ee7b7', '#7dd3fc', '#f3c26b'],
    gridColor: 'rgba(110, 231, 183, 0.06)',
  },
};

interface ParticleSpec {
  id: number;
  leftPct: number;
  topPct: number;
  size: number;
  speedFactor: number;
  duration: number;
  delay: number;
  colorIdx: 0 | 1 | 2;
  isRing?: boolean;
}

const PARTICLES: ParticleSpec[] = [
  { id: 1, leftPct: 6, topPct: 14, size: 14, speedFactor: 0.28, duration: 5.5, delay: 0.2, colorIdx: 0, isRing: true },
  { id: 2, leftPct: 16, topPct: 68, size: 8, speedFactor: 0.52, duration: 6.4, delay: 1.1, colorIdx: 1 },
  { id: 3, leftPct: 26, topPct: 34, size: 22, speedFactor: 0.36, duration: 7.2, delay: 0.5, colorIdx: 2 },
  { id: 4, leftPct: 40, topPct: 16, size: 10, speedFactor: 0.62, duration: 5.8, delay: 1.8, colorIdx: 0 },
  { id: 5, leftPct: 53, topPct: 78, size: 16, speedFactor: 0.34, duration: 6.8, delay: 0.8, colorIdx: 1, isRing: true },
  { id: 6, leftPct: 67, topPct: 24, size: 9, speedFactor: 0.58, duration: 5.2, delay: 1.5, colorIdx: 2 },
  { id: 7, leftPct: 79, topPct: 60, size: 24, speedFactor: 0.42, duration: 7.4, delay: 0.4, colorIdx: 0 },
  { id: 8, leftPct: 91, topPct: 18, size: 11, speedFactor: 0.66, duration: 6.0, delay: 2.1, colorIdx: 1 },
  { id: 9, leftPct: 12, topPct: 46, size: 7, speedFactor: 0.72, duration: 4.9, delay: 0.9, colorIdx: 2 },
  { id: 10, leftPct: 33, topPct: 84, size: 15, speedFactor: 0.44, duration: 6.6, delay: 1.3, colorIdx: 0, isRing: true },
  { id: 11, leftPct: 61, topPct: 50, size: 8, speedFactor: 0.68, duration: 5.4, delay: 0.3, colorIdx: 1 },
  { id: 12, leftPct: 84, topPct: 82, size: 18, speedFactor: 0.48, duration: 7.0, delay: 1.7, colorIdx: 2 },
  { id: 13, leftPct: 47, topPct: 42, size: 7, speedFactor: 0.76, duration: 5.1, delay: 0.6, colorIdx: 0 },
  { id: 14, leftPct: 73, topPct: 10, size: 12, speedFactor: 0.56, duration: 6.2, delay: 2.4, colorIdx: 1 },
  { id: 15, leftPct: 21, topPct: 92, size: 20, speedFactor: 0.38, duration: 6.9, delay: 1.0, colorIdx: 2 },
  { id: 16, leftPct: 89, topPct: 48, size: 9, speedFactor: 0.64, duration: 5.6, delay: 0.7, colorIdx: 0 },
];

function RouteMotifSvg({ route, palette }: { route: RouteView; palette: BgPalette }) {
  if (route === 'home') {
    return (
      <svg viewBox="0 0 1200 900" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <path
          d="M -80 680 C 200 540, 480 760, 820 590 C 1020 490, 1140 560, 1300 470 L 1300 960 L -80 960 Z"
          fill={palette.motifGlow}
          opacity="0.55"
        />
        <path
          d="M -80 760 C 260 620, 560 820, 940 650 C 1090 580, 1200 620, 1300 560 L 1300 960 L -80 960 Z"
          fill={palette.motifFill}
          opacity="0.58"
        />
        <circle cx="990" cy="190" r="190" fill="none" stroke={palette.motifStroke} strokeWidth="2.4" strokeDasharray="12 12" />
        <circle cx="990" cy="190" r="132" fill={palette.motifFill} opacity="0.62" />
        <path
          d="M -60 290 C 240 160, 520 380, 860 220 C 1050 130, 1160 190, 1280 120"
          fill="none"
          stroke={palette.motifStrokeStrong}
          strokeWidth="2.6"
        />
        <circle cx="170" cy="610" r="115" fill={palette.motifFill} opacity="0.48" />
      </svg>
    );
  }

  if (route === 'about') {
    return (
      <svg viewBox="0 0 1200 900" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <path
          d="M -80 230 C 220 110, 460 350, 790 195 C 990 100, 1130 220, 1280 140"
          fill="none"
          stroke={palette.motifStroke}
          strokeWidth="2.8"
        />
        <path
          d="M -80 265 C 230 145, 470 385, 800 230 C 1000 135, 1140 255, 1280 175"
          fill="none"
          stroke={palette.motifStrokeStrong}
          strokeWidth="1.8"
          strokeDasharray="8 10"
        />
        <path
          d="M -60 720 C 280 570, 620 790, 980 620 C 1110 560, 1210 595, 1300 540 L 1300 960 L -60 960 Z"
          fill={palette.motifFill}
          opacity="0.56"
        />
        <circle cx="175" cy="270" r="105" fill={palette.motifFill} opacity="0.58" />
        <circle cx="1040" cy="560" r="145" fill={palette.motifGlow} opacity="0.56" />
        <circle cx="1040" cy="560" r="185" fill="none" stroke={palette.motifStroke} strokeWidth="2" strokeDasharray="10 10" />
      </svg>
    );
  }

  if (route === 'what-i-do') {
    return (
      <svg viewBox="0 0 1200 900" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <path
          d="M -40 290 Q 320 150 620 300 T 1260 240"
          fill="none"
          stroke={palette.motifStroke}
          strokeWidth="2.8"
        />
        <path
          d="M -40 355 Q 340 215 640 365 T 1260 305"
          fill="none"
          stroke={palette.motifStrokeStrong}
          strokeWidth="2"
          strokeDasharray="10 10"
        />
        <path
          d="M -40 720 Q 360 580 720 700 T 1280 600 L 1280 960 L -40 960 Z"
          fill={palette.motifFill}
          opacity="0.52"
        />
        <polygon
          points="990,130 1075,215 990,300 905,215"
          fill={palette.motifFill}
          stroke={palette.motifStroke}
          strokeWidth="2.4"
          opacity="0.72"
        />
        <polygon
          points="190,510 260,580 190,650 120,580"
          fill={palette.motifGlow}
          stroke={palette.motifStrokeStrong}
          strokeWidth="2.2"
          opacity="0.65"
        />
      </svg>
    );
  }

  if (route === 'journey' || route === 'admin') {
    return (
      <svg viewBox="0 0 1200 900" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <path
          d="M -60 760 C 260 620, 560 780, 920 640 C 1090 570, 1200 610, 1300 560 L 1300 960 L -60 960 Z"
          fill={palette.motifGlow}
          opacity="0.55"
        />
        <path
          d="M 140 -40 C 350 170, 80 360, 270 570 C 400 710, 190 820, 290 920"
          fill="none"
          stroke={palette.motifStroke}
          strokeWidth="3"
          strokeDasharray="12 10"
        />
        <path
          d="M 1030 -40 C 860 180, 1110 390, 930 600 C 810 730, 1020 820, 910 920"
          fill="none"
          stroke={palette.motifStrokeStrong}
          strokeWidth="2.6"
        />
        <path
          d="M 945 215 Q 1035 155 1085 245 Q 995 295 945 215 Z"
          fill={palette.motifFill}
          stroke={palette.motifStroke}
          strokeWidth="2"
          opacity="0.82"
        />
        <path
          d="M 140 555 Q 220 495 265 585 Q 185 635 140 555 Z"
          fill={palette.motifFill}
          stroke={palette.motifStrokeStrong}
          strokeWidth="2"
          opacity="0.82"
        />
      </svg>
    );
  }

  if (route === 'hobbies') {
    return (
      <svg viewBox="0 0 1200 900" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <path
          d="M -80 730 C 240 600, 620 800, 980 640 C 1120 580, 1220 620, 1300 570 L 1300 960 L -80 960 Z"
          fill={palette.motifGlow}
          opacity="0.52"
        />
        <circle cx="190" cy="210" r="102" fill={palette.motifFill} stroke={palette.motifStroke} strokeWidth="2.2" opacity="0.72" />
        <circle cx="990" cy="270" r="138" fill={palette.motifFill} stroke={palette.motifStroke} strokeWidth="2.2" opacity="0.65" />
        <circle cx="275" cy="610" r="76" fill={palette.motifFill} stroke={palette.motifStrokeStrong} strokeWidth="2.2" opacity="0.68" />
        <circle cx="885" cy="640" r="96" fill="none" stroke={palette.motifStroke} strokeWidth="2.4" strokeDasharray="8 8" />
        <path
          d="M -60 440 C 260 340, 560 520, 920 390 C 1080 330, 1200 370, 1300 320"
          fill="none"
          stroke={palette.motifStrokeStrong}
          strokeWidth="2.2"
        />
      </svg>
    );
  }

  if (route === 'gallery') {
    return (
      <svg viewBox="0 0 1200 900" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <circle cx="240" cy="230" r="155" fill="none" stroke={palette.motifStroke} strokeWidth="2.4" />
        <circle cx="240" cy="230" r="104" fill={palette.motifFill} opacity="0.62" />
        <circle cx="970" cy="540" r="185" fill="none" stroke={palette.motifStroke} strokeWidth="2.4" strokeDasharray="10 10" />
        <circle cx="970" cy="540" r="122" fill={palette.motifGlow} opacity="0.58" />
        <circle cx="620" cy="170" r="58" fill={palette.motifFill} stroke={palette.motifStrokeStrong} strokeWidth="2" opacity="0.68" />
        <path
          d="M -60 740 C 280 620, 620 790, 980 650 C 1120 600, 1220 625, 1300 590 L 1300 960 L -60 960 Z"
          fill={palette.motifFill}
          opacity="0.48"
        />
      </svg>
    );
  }

  // Contact — Twilight Constellation Lines & Connection Waves
  return (
    <svg viewBox="0 0 1200 900" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <path
        d="M -60 750 C 280 610, 600 810, 960 650 C 1100 590, 1200 620, 1300 570 L 1300 960 L -60 960 Z"
        fill={palette.motifGlow}
        opacity="0.52"
      />
      <circle cx="980" cy="220" r="160" fill="none" stroke={palette.motifStroke} strokeWidth="2.2" opacity="0.88" />
      <circle cx="980" cy="220" r="104" fill={palette.motifFill} stroke={palette.motifStrokeStrong} strokeWidth="1.8" strokeDasharray="6 8" opacity="0.72" />
      <polyline
        points="110,200 245,135 350,265 190,345 110,200"
        fill="none"
        stroke={palette.motifStroke}
        strokeWidth="2.4"
      />
      <circle cx="110" cy="200" r="6.5" fill={palette.motifStroke} />
      <circle cx="245" cy="135" r="7.5" fill={palette.motifStrokeStrong} />
      <circle cx="350" cy="265" r="6.5" fill={palette.motifStroke} />
      <circle cx="190" cy="345" r="7.5" fill={palette.motifStrokeStrong} />
      <polyline
        points="810,570 950,490 1070,615 920,695"
        fill="none"
        stroke={palette.motifStrokeStrong}
        strokeWidth="2.4"
      />
      <circle cx="810" cy="570" r="6.5" fill={palette.motifStrokeStrong} />
      <circle cx="950" cy="490" r="7.5" fill={palette.motifStroke} />
      <circle cx="1070" cy="615" r="6.5" fill={palette.motifStrokeStrong} />
      <circle cx="920" cy="695" r="6.5" fill={palette.motifStroke} />
    </svg>
  );
}

function ParallaxParticle({
  spec,
  color,
  isDark,
  smoothScrollY,
  reducedMotion,
}: {
  spec: ParticleSpec;
  color: string;
  isDark: boolean;
  smoothScrollY: MotionValue<number>;
  reducedMotion: boolean;
}) {
  // Fast enough on scroll (-0.085 * speedFactor in vh) so particles visibly stream upward on scroll & wrap seamlessly offscreen
  const y = useTransform(smoothScrollY, (v) => {
    if (reducedMotion) return `${spec.topPct}vh`;
    const span = 116;
    const raw = (spec.topPct - v * spec.speedFactor * 0.085) % span;
    const wrapped = raw < 0 ? raw + span : raw;
    return `${wrapped - 8}vh`;
  });

  const x = useTransform(smoothScrollY, (v) =>
    reducedMotion ? 0 : Math.sin(v * 0.004 + spec.id) * 18
  );

  return (
    <motion.div
      style={{
        left: `${spec.leftPct}%`,
        top: 0,
        y,
        x,
      }}
      className="absolute will-change-transform"
    >
      {spec.isRing ? (
        <span
          className={reducedMotion ? 'block rounded-full' : 'block rounded-full animate-float-text-subtle'}
          style={{
            width: `${spec.size}px`,
            height: `${spec.size}px`,
            border: `2px solid ${color}`,
            backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.45)',
            opacity: isDark ? 0.65 : 0.62,
            boxShadow: isDark ? `0 0 ${spec.size * 1.4}px ${color}` : `0 4px 12px ${color}40`,
            animationDuration: `${spec.duration}s`,
            animationDelay: `${spec.delay}s`,
          }}
        />
      ) : (
        <span
          className={reducedMotion ? 'block rounded-full' : 'block rounded-full animate-float-text-subtle'}
          style={{
            width: `${spec.size}px`,
            height: `${spec.size}px`,
            backgroundColor: color,
            opacity: isDark ? 0.62 : 0.52,
            boxShadow: isDark
              ? `0 0 ${spec.size * 2.2}px ${color}`
              : `0 0 ${spec.size * 1.6}px ${color}88`,
            animationDuration: `${spec.duration}s`,
            animationDelay: `${spec.delay}s`,
          }}
        />
      )}
    </motion.div>
  );
}

export function DynamicPageBackground() {
  const { route, theme } = useApp();
  const isDark = theme === 'dark';
  const reducedMotion = Boolean(useReducedMotion());

  const palette: BgPalette = useMemo(
    () => (isDark ? DARK_BG_THEMES[route] : LIGHT_BG_THEMES[route]),
    [isDark, route]
  );

  // Scroll-reactive spring parallax across 3 independent layers
  const { scrollY, scrollYProgress } = useScroll();
  const smoothScrollY = useSpring(scrollY, { stiffness: 90, damping: 24, restDelta: 0.5 });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 24, restDelta: 0.001 });

  // Subtle pointer depth tilt on desktop
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 60, damping: 20 });
  const mouseY = useSpring(rawMouseY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (reducedMotion) return;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      rawMouseX.set(nx * 24);
      rawMouseY.set(ny * 18);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [rawMouseX, rawMouseY, reducedMotion]);

  // Noticeable, rich multi-plane scroll depth without snapping
  const farOrbY = useTransform(smoothProgress, [0, 1], reducedMotion ? [0, 0] : [20, -240]);
  const farOrbX = useTransform(smoothProgress, [0, 1], reducedMotion ? [0, 0] : [0, -90]);
  const farOrbAltY = useTransform(smoothProgress, [0, 1], reducedMotion ? [0, 0] : [-30, 210]);
  const farOrbAltX = useTransform(smoothProgress, [0, 1], reducedMotion ? [0, 0] : [0, 110]);
  const centerOrbY = useTransform(smoothScrollY, (v) =>
    reducedMotion ? 0 : Math.sin(v * 0.003) * 95 - Math.min(140, v * 0.1)
  );

  // Mid layer sweeps cleanly with both overall scroll progress and gentle scroll sine glide
  const midMotifY = useTransform(smoothProgress, [0, 1], reducedMotion ? [0, 0] : [30, -210]);
  const midMotifRotate = useTransform(smoothProgress, [0, 1], reducedMotion ? [0, 0] : [-3, 6]);
  const beamRotate = useTransform(smoothProgress, [0, 1], reducedMotion ? [0, 0] : [-6, 10]);

  // Repeating 38px pattern wraps mathematically cleanly with zero jumps
  const gridShiftY = useTransform(smoothScrollY, (v) => (reducedMotion ? 0 : -((v * 0.34) % 38)));

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
    >
      {/* Per-Page Base Atmospheric Sky Wash */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`wash-${route}-${theme}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          style={{ background: palette.canvasWash }}
          className="absolute inset-0"
        />
      </AnimatePresence>

      {/* Scrolling Crisp Architectural Dot-Grid */}
      <motion.div
        style={{
          y: gridShiftY,
          backgroundImage: `radial-gradient(${palette.gridColor} 1.45px, transparent 1.45px)`,
          backgroundSize: '38px 38px',
        }}
        className="absolute -inset-14 will-change-transform transition-opacity duration-500"
      />

      {/* Smooth Per-Page Crossfade of Multi-Plane Parallax Layers */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`${route}-${theme}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          {/* Ambient Sunbeam / Aurora Sweep Tilting with Scroll */}
          <motion.div
            style={{ rotate: beamRotate }}
            className="absolute -inset-24 origin-top-left will-change-transform"
          >
            <div className="w-full h-full" style={{ background: palette.beamGradient }} />
          </motion.div>

          {/* LAYER 1: Far Aurora Ribbons & Living Glows */}
          <motion.div
            style={{ y: farOrbY, x: farOrbX }}
            className="absolute -top-28 -right-24 w-[440px] sm:w-[680px] h-[440px] sm:h-[680px] rounded-full blur-3xl will-change-transform"
          >
            <motion.div
              style={{ x: mouseX, y: mouseY }}
              className="w-full h-full rounded-full animate-gentle-float"
            >
              <div
                className="w-full h-full rounded-full"
                style={{
                  background: `radial-gradient(circle, ${palette.auroraTopRight} 0%, transparent 70%)`,
                }}
              />
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: farOrbAltY, x: farOrbAltX }}
            className="absolute -bottom-28 -left-24 w-[400px] sm:w-[620px] h-[400px] sm:h-[620px] rounded-full blur-3xl will-change-transform"
          >
            <div
              className="w-full h-full rounded-full animate-gentle-float-delayed"
              style={{
                background: `radial-gradient(circle, ${palette.auroraBottomLeft} 0%, transparent 70%)`,
              }}
            />
          </motion.div>

          <motion.div
            style={{ y: centerOrbY, x: mouseX }}
            className="absolute top-[32%] left-[20%] w-[380px] sm:w-[580px] h-[300px] sm:h-[440px] rounded-full blur-3xl will-change-transform"
          >
            <div
              className="w-full h-full rounded-full"
              style={{
                background: `radial-gradient(circle, ${palette.auroraCenter} 0%, transparent 72%)`,
              }}
            />
          </motion.div>

          {/* LAYER 2: Mid Per-Page Moving Landscape & Vector Artwork */}
          <motion.div
            style={{ y: midMotifY, rotate: midMotifRotate }}
            className="absolute -inset-x-6 -top-10 h-[132vh] will-change-transform"
          >
            <RouteMotifSvg route={route} palette={palette} />
          </motion.div>

          {/* LAYER 3: Near Parallax Bokeh, Rings & Fireflies */}
          <div className="absolute inset-0">
            {PARTICLES.map((p) => (
              <ParallaxParticle
                key={p.id}
                spec={p}
                color={palette.particleColors[p.colorIdx]}
                isDark={isDark}
                smoothScrollY={smoothScrollY}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

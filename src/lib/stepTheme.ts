import type { Language, PastelTone, RouteView } from '../types/portfolio';

export interface StepThemeConfig {
  stepNumber: string;
  stepLabel: { en: string; bn: string };
  cardClass: string;
  buttonClass: string;
  softButtonClass: string;
  badgeClass: string;
  iconBgClass: string;
  accentTextClass: string;
  navActiveClass: string;
  haloBgClass: string;
  tone: PastelTone;
}

export const STEP_THEMES: Record<RouteView, StepThemeConfig> = {
  home: {
    stepNumber: '00',
    stepLabel: { en: 'Home', bn: 'শুরু' },
    cardClass: 'pastel-peach',
    buttonClass: 'btn-depth-navy',
    softButtonClass: 'btn-soft-terracotta',
    badgeClass:
      'bg-[#fde6d8] text-[#b84c1b] border-[#e7763e]/30 dark:bg-[#f3c26b]/18 dark:text-[#f3c26b] dark:border-[#f3c26b]/30',
    iconBgClass:
      'bg-[#f8d3bd] text-[#b84c1b] border border-[#e7763e]/25 dark:bg-[#f3c26b]/20 dark:text-[#f3c26b] dark:border-[#f3c26b]/25',
    accentTextClass: 'text-[#d9622a] dark:text-[#f3c26b]',
    navActiveClass: 'btn-depth-terracotta',
    haloBgClass: 'bg-[#fdece2]/75 dark:bg-[#f3c26b]/10',
    tone: 'peach',
  },
  about: {
    stepNumber: '01',
    stepLabel: { en: 'Step 01', bn: 'ধাপ ০১' },
    cardClass: 'pastel-peach',
    buttonClass: 'btn-depth-terracotta',
    softButtonClass: 'btn-soft-terracotta',
    badgeClass:
      'bg-[#fde4d4] text-[#b84c1b] border-[#e7763e]/35 dark:bg-[#f3986c]/20 dark:text-[#f7ba8e] dark:border-[#f3986c]/35',
    iconBgClass:
      'bg-[#f7d4be] text-[#b84c1b] border border-[#e7763e]/25 dark:bg-[#f3986c]/20 dark:text-[#f7ba8e] dark:border-[#f3986c]/25',
    accentTextClass: 'text-[#c75622] dark:text-[#f7ba8e]',
    navActiveClass: 'btn-depth-terracotta',
    haloBgClass: 'bg-[#fde4d4]/65 dark:bg-[#f3986c]/10',
    tone: 'peach',
  },
  'what-i-do': {
    stepNumber: '02',
    stepLabel: { en: 'Step 02', bn: 'ধাপ ০২' },
    cardClass: 'pastel-sky',
    buttonClass: 'btn-depth-sky',
    softButtonClass: 'btn-soft-sky',
    badgeClass:
      'bg-[#d8ecfb] text-[#1d5e96] border-[#3c8ed1]/35 dark:bg-sky-400/20 dark:text-sky-300 dark:border-sky-400/35',
    iconBgClass:
      'bg-[#c7e3f9] text-[#1d5e96] border border-[#3c8ed1]/25 dark:bg-sky-400/20 dark:text-sky-300 dark:border-sky-400/25',
    accentTextClass: 'text-[#2168a6] dark:text-sky-300',
    navActiveClass: 'btn-depth-sky',
    haloBgClass: 'bg-[#dcecfb]/65 dark:bg-sky-400/10',
    tone: 'sky',
  },
  journey: {
    stepNumber: '03',
    stepLabel: { en: 'Step 03', bn: 'ধাপ ০৩' },
    cardClass: 'pastel-mint',
    buttonClass: 'btn-depth-emerald',
    softButtonClass: 'btn-soft-emerald',
    badgeClass:
      'bg-[#d4efe0] text-[#196640] border-[#2d8f61]/35 dark:bg-emerald-400/20 dark:text-emerald-300 dark:border-emerald-400/35',
    iconBgClass:
      'bg-[#c2e8d4] text-[#196640] border border-[#2d8f61]/25 dark:bg-emerald-400/20 dark:text-emerald-300 dark:border-emerald-400/25',
    accentTextClass: 'text-[#1c6b45] dark:text-emerald-300',
    navActiveClass: 'btn-depth-emerald',
    haloBgClass: 'bg-[#d8efe2]/65 dark:bg-emerald-400/10',
    tone: 'mint',
  },
  hobbies: {
    stepNumber: '04',
    stepLabel: { en: 'Step 04', bn: 'ধাপ ০৪' },
    cardClass: 'pastel-blush',
    buttonClass: 'btn-depth-blush',
    softButtonClass: 'btn-soft-blush',
    badgeClass:
      'bg-[#fadbe6] text-[#a42f59] border-[#d85a86]/35 dark:bg-rose-400/20 dark:text-rose-300 dark:border-rose-400/35',
    iconBgClass:
      'bg-[#f5c9d9] text-[#a42f59] border border-[#d85a86]/25 dark:bg-rose-400/20 dark:text-rose-300 dark:border-rose-400/25',
    accentTextClass: 'text-[#ad3560] dark:text-rose-300',
    navActiveClass: 'btn-depth-blush',
    haloBgClass: 'bg-[#fadbe6]/65 dark:bg-rose-400/10',
    tone: 'blush',
  },
  gallery: {
    stepNumber: '05',
    stepLabel: { en: 'Step 05', bn: 'ধাপ ০৫' },
    cardClass: 'pastel-amber',
    buttonClass: 'btn-depth-amber',
    softButtonClass: 'btn-soft-amber',
    badgeClass:
      'bg-[#fae6bc] text-[#9b5b0a] border-[#e59c30]/40 dark:bg-amber-400/20 dark:text-amber-300 dark:border-amber-400/35',
    iconBgClass:
      'bg-[#f6da9f] text-[#9b5b0a] border border-[#e59c30]/30 dark:bg-amber-400/20 dark:text-amber-300 dark:border-amber-400/25',
    accentTextClass: 'text-[#b56b0e] dark:text-amber-300',
    navActiveClass: 'btn-depth-amber',
    haloBgClass: 'bg-[#fae7be]/65 dark:bg-amber-400/10',
    tone: 'peach',
  },
  contact: {
    stepNumber: '06',
    stepLabel: { en: 'Step 06', bn: 'ধাপ ০৬' },
    cardClass: 'pastel-indigo',
    buttonClass: 'btn-depth-indigo',
    softButtonClass: 'btn-soft-indigo',
    badgeClass:
      'bg-[#dfe5fb] text-[#2e438a] border-[#4b65b8]/35 dark:bg-indigo-400/20 dark:text-indigo-300 dark:border-indigo-400/35',
    iconBgClass:
      'bg-[#cdd6f8] text-[#2e438a] border border-[#4b65b8]/25 dark:bg-indigo-400/20 dark:text-indigo-300 dark:border-indigo-400/25',
    accentTextClass: 'text-[#344a96] dark:text-indigo-300',
    navActiveClass: 'btn-depth-indigo',
    haloBgClass: 'bg-[#dfe5fb]/65 dark:bg-indigo-400/10',
    tone: 'sky',
  },
  admin: {
    stepNumber: 'ADMIN',
    stepLabel: { en: 'Studio', bn: 'স্টুডিও' },
    cardClass: 'pastel-mint',
    buttonClass: 'btn-depth-emerald',
    softButtonClass: 'btn-soft-emerald',
    badgeClass:
      'bg-[#d4efe0] text-[#196640] border-[#2d8f61]/35 dark:bg-emerald-400/20 dark:text-emerald-300 dark:border-emerald-400/35',
    iconBgClass:
      'bg-[#c2e8d4] text-[#196640] border border-[#2d8f61]/25 dark:bg-emerald-400/20 dark:text-emerald-300 dark:border-emerald-400/25',
    accentTextClass: 'text-[#1c6b45] dark:text-emerald-300',
    navActiveClass: 'btn-depth-emerald',
    haloBgClass: 'bg-[#d8efe2]/65 dark:bg-emerald-400/10',
    tone: 'mint',
  },
};

export function getStepLabelText(route: RouteView, lang: Language): string {
  return lang === 'bn' ? STEP_THEMES[route].stepLabel.bn : STEP_THEMES[route].stepLabel.en;
}

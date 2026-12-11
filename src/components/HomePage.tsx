import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Camera,
  GraduationCap,
  Heart,
  Stethoscope,
  User,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { getStepLabelText, STEP_THEMES } from '../lib/stepTheme';
import type { RouteView } from '../types/portfolio';
import { SmartPhoto } from './ArtworkFallbacks';
import { DoodleSpark, DoodleUnderline, HandwrittenNote } from './HandwrittenNote';
import { SocialIcon } from './IconMapper';

export function HomePage() {
  const { content, pickText, navigate, lang, t } = useApp();

  const visibleSocials = content.socials.filter((s) => s.visible);

  type ChapterCardItem = {
    route: RouteView;
    title: string;
    subtitle: string;
    summary: string;
    icon: typeof User;
    visible: boolean;
  };

  const rawChapterCards: ChapterCardItem[] = [
    {
      route: 'about',
      title: t.nav.about,
      subtitle: pickText(content.about.heading),
      summary: t.pages.aboutSummary,
      icon: User,
      visible: content.about.visible,
    },
    {
      route: 'what-i-do',
      title: t.nav.whatIDo,
      subtitle: pickText(content.whatIDo.heading),
      summary: t.pages.whatIDoSummary,
      icon: Stethoscope,
      visible: content.whatIDo.visible,
    },
    {
      route: 'journey',
      title: t.nav.journey,
      subtitle: pickText(content.journey.heading),
      summary: t.pages.journeySummary,
      icon: GraduationCap,
      visible: content.journey.visible,
    },
    {
      route: 'hobbies',
      title: t.nav.hobbies,
      subtitle: pickText(content.hobbies.heading),
      summary: t.pages.hobbiesSummary,
      icon: Heart,
      visible: content.hobbies.visible,
    },
    {
      route: 'gallery',
      title: t.nav.gallery,
      subtitle: pickText(content.gallery.heading),
      summary: t.pages.gallerySummary,
      icon: Camera,
      visible: content.gallery.visible,
    },
  ];

  const chapterCards = rawChapterCards.filter((c) => c.visible);

  return (
    <main className="pb-12">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-24">
        {/* Soft background organic blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#fdece2]/80 dark:bg-[#f3c26b]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-40 -left-24 w-[340px] h-[340px] rounded-full bg-[#dcecfb]/75 dark:bg-sky-500/10 blur-3xl"
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-5 relative z-10">
              <div className="inline-flex items-center gap-3">
                <span className="card-depth px-4 py-1.5 rounded-full text-xs font-bold tracking-wider bg-gradient-to-b from-[#fff2e9] to-[#fde0ce] text-[#b84c1b] border-[#e7763e]/30 dark:from-[#f3c26b]/22 dark:to-[#f3c26b]/10 dark:text-[#f3c26b]">
                  {pickText(content.hero.greeting)}
                </span>
                <span className="w-8 h-[2px] rounded-full bg-[#152238]/25 dark:bg-[#f3c26b]/45" />
              </div>

              <div className="relative">
                <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.12] tracking-tight text-[#152238] dark:text-[#f6f3ed] text-balance drop-shadow-[0_2px_10px_rgba(21,34,56,0.06)]">
                  {pickText(content.hero.name)}
                </h1>
                <DoodleUnderline className="mt-1" />
              </div>

              <h2 className="font-serif-display text-xl sm:text-2xl lg:text-[1.65rem] font-semibold leading-snug text-[#152238]/90 dark:text-slate-100 text-balance">
                {pickText(content.hero.headlinePrefix)}{' '}
                <span className="italic text-[#d9622a] dark:text-[#f3c26b]">
                  {pickText(content.hero.headlineAccent)}
                </span>
                {pickText(content.hero.headlineSuffix) ? ` ${pickText(content.hero.headlineSuffix)}` : ''}
              </h2>

              <p className="text-base sm:text-[1.03rem] leading-relaxed text-[#4a5568] dark:text-slate-300 max-w-xl">
                {pickText(content.hero.bio)}
              </p>

              {/* Action Pill Buttons — Each button has its own signature color & 3D tactile depth */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="btn-depth btn-depth-terracotta inline-flex items-center gap-2.5 h-12 px-7 rounded-full text-sm font-semibold whitespace-nowrap cursor-pointer"
                >
                  <span>{pickText(content.hero.ctaPrimary)}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate('journey')}
                  className="btn-depth btn-depth-emerald inline-flex items-center gap-2 h-12 px-6 rounded-full text-sm font-semibold whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{t.nav.journey}</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="btn-depth btn-depth-indigo inline-flex items-center gap-2 h-12 px-6 rounded-full text-sm font-semibold whitespace-nowrap cursor-pointer"
                >
                  <span>{pickText(content.hero.ctaSecondary)}</span>
                </button>
              </div>

              {/* Social Icons Row */}
              {visibleSocials.length > 0 && (
                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  {visibleSocials.map((social) => {
                    const isHttp = social.url.startsWith('http');
                    return (
                      <a
                        key={social.id}
                        href={social.url}
                        target={isHttp ? '_blank' : undefined}
                        rel={isHttp ? 'noopener noreferrer' : undefined}
                        aria-label={pickText(social.label)}
                        title={pickText(social.label)}
                        className="btn-depth btn-depth-slate w-10 h-10 rounded-full flex items-center justify-center hover:text-[#d9622a] dark:hover:text-[#f3c26b]"
                      >
                        <SocialIcon platform={social.platform} className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Portrait Column with Multi-Layer Depth */}
            <div className="lg:col-span-6 relative flex flex-col items-center">
              {content.notes.showNote1 && (
                <div className="hidden sm:block absolute -left-8 top-4 z-20 -rotate-6">
                  <HandwrittenNote text={pickText(content.notes.note1)} arrowDirection="down-right" />
                </div>
              )}

              <div className="relative w-full max-w-[390px] sm:max-w-[430px] mx-auto">
                <div
                  aria-hidden="true"
                  className="animate-gentle-float absolute -top-5 -right-5 w-44 h-44 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] bg-[#fdece2] dark:bg-[#f3c26b]/15 shadow-lg -z-10"
                />
                <div
                  aria-hidden="true"
                  className="animate-gentle-float-delayed absolute -bottom-6 -left-6 w-40 h-40 rounded-[55%_45%_40%_60%/55%_60%_40%_45%] bg-[#d8efe2] dark:bg-emerald-400/15 shadow-lg -z-10"
                />

                {/* Outer matted frame adds physical depth around portrait */}
                <div className="card-depth-soft p-2.5 rounded-[40px] bg-white/95 dark:bg-[#14233d]">
                  <div className="relative aspect-[4/4.4] rounded-[32px] overflow-hidden bg-[#f5efe6] dark:bg-[#0f1a2e] shadow-inner">
                    <SmartPhoto
                      photoId={content.hero.photoId}
                      defaultPhotoUrl={content.hero.defaultPhotoUrl}
                      alt={pickText(content.hero.name)}
                      fallbackKind="hero"
                    />
                  </div>
                </div>

                {content.hero.showBadges && (
                  <>
                    <div className="hidden sm:block absolute -left-8 bottom-8 z-20 rounded-2xl px-4 py-3 pastel-mint card-depth max-w-[195px]">
                      <p className="font-serif-display text-lg font-bold text-[#196640] dark:text-emerald-300 leading-tight">
                        {pickText(content.hero.badgeExperienceTitle)}
                      </p>
                      <p className="text-xs font-medium text-[#4a5568] dark:text-slate-200 mt-0.5">
                        {pickText(content.hero.badgeExperienceSub)}
                      </p>
                    </div>

                    <div className="hidden sm:block absolute -right-6 top-8 z-20 rounded-2xl px-4 py-3 pastel-peach card-depth max-w-[190px]">
                      <p className="font-serif-display text-lg font-bold text-[#c75622] dark:text-[#f3c26b] leading-tight">
                        {pickText(content.hero.badgeYearTitle)}
                      </p>
                      <p className="text-xs font-medium text-[#4a5568] dark:text-slate-200 mt-0.5">
                        {pickText(content.hero.badgeYearSub)}
                      </p>
                    </div>
                  </>
                )}
              </div>

              {content.hero.showBadges && (
                <div className="sm:hidden grid grid-cols-2 gap-3 w-full max-w-[390px] mt-4">
                  <div className="rounded-2xl p-3.5 pastel-mint card-depth">
                    <p className="font-serif-display text-base font-bold text-[#196640] dark:text-emerald-300">
                      {pickText(content.hero.badgeExperienceTitle)}
                    </p>
                    <p className="text-xs text-[#4a5568] dark:text-slate-200 mt-0.5">
                      {pickText(content.hero.badgeExperienceSub)}
                    </p>
                  </div>
                  <div className="rounded-2xl p-3.5 pastel-peach card-depth">
                    <p className="font-serif-display text-base font-bold text-[#c75622] dark:text-[#f3c26b]">
                      {pickText(content.hero.badgeYearTitle)}
                    </p>
                    <p className="text-xs text-[#4a5568] dark:text-slate-200 mt-0.5">
                      {pickText(content.hero.badgeYearSub)}
                    </p>
                  </div>
                </div>
              )}

              {content.notes.showNote1 && (
                <div className="sm:hidden mt-3">
                  <HandwrittenNote text={pickText(content.notes.note1)} arrowDirection="up-left" />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXPLORE CHAPTERS DIRECTORY — Distinct Step Theme, Pastel Surface Depth & Bespoke 3D Button per Step */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-4 sm:-mt-8 relative z-20">
        <div className="card-depth-soft rounded-[32px] sm:rounded-[38px] bg-white/95 dark:bg-[#121f36] p-6 sm:p-10">
          <div className="text-center max-w-2xl mx-auto mb-9 space-y-2.5">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-[#f5efe6] dark:bg-[#162540] text-[#d9622a] dark:text-[#f3c26b] border border-[var(--border-hairline)]">
              {t.pages.exploreKicker}
            </span>
            <div className="inline-flex flex-wrap items-center justify-center gap-2 max-w-full">
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#152238] dark:text-[#f6f3ed] text-balance">
                {t.pages.exploreHeading}
              </h2>
              <DoodleSpark className="shrink-0" />
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-[#4a5568] dark:text-slate-300">
              {t.pages.exploreSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chapterCards.map((card, idx) => {
              const Icon = card.icon;
              const stepTheme = STEP_THEMES[card.route];
              return (
                <motion.div
                  key={card.route}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  onClick={() => navigate(card.route)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(card.route);
                    }
                  }}
                  className={`group text-left rounded-[28px] p-6 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-1.5 cursor-pointer ${stepTheme.cardClass}`}
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-xs ${stepTheme.iconBgClass}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${stepTheme.badgeClass}`}
                      >
                        {getStepLabelText(card.route, lang)} · {card.title}
                      </span>
                    </div>

                    <h3 className="font-serif-display text-xl font-bold text-[#152238] dark:text-[#f6f3ed] leading-snug">
                      {card.subtitle}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#4a5568] dark:text-slate-200">
                      {card.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-black/8 dark:border-white/10 flex items-center justify-between gap-3">
                    <span
                      className={`btn-depth ${stepTheme.buttonClass} inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold`}
                    >
                      <span>{t.pages.openPage}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                    <span
                      className={`font-serif-display text-2xl font-bold opacity-25 tabular-nums ${stepTheme.accentTextClass}`}
                    >
                      {stepTheme.stepNumber}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CLOSING BANNER: LET'S CONNECT (Step 06 Indigo Depth) */}
      {content.connect.visible && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-18">
          <div className="relative overflow-hidden rounded-[34px] pastel-indigo p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="hidden lg:block lg:col-span-3">
                <div className="card-depth p-1.5 rounded-2xl bg-white/90 dark:bg-[#121f36]">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden">
                    <SmartPhoto
                      photoId=""
                      alt={pickText(content.connect.heading)}
                      fallbackKind="banner"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase bg-[#dfe5fb] text-[#2e438a] border border-[#4b65b8]/30 dark:bg-indigo-400/20 dark:text-indigo-200 dark:border-indigo-400/30">
                    {getStepLabelText('contact', lang)} · {pickText(content.connect.kicker)}
                  </span>
                </div>
                <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#152238] dark:text-[#f6f3ed] text-balance">
                  {pickText(content.connect.heading)}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#4a5568] dark:text-slate-200 max-w-xl">
                  {pickText(content.connect.subtitle)}
                </p>
              </div>

              <div className="lg:col-span-3 flex flex-col items-start lg:items-end justify-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="btn-depth btn-depth-indigo inline-flex items-center gap-2.5 h-12 px-7 rounded-full text-sm font-semibold whitespace-nowrap cursor-pointer"
                >
                  <span>{pickText(content.connect.buttonText)}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                {content.notes.showNote2 && (
                  <HandwrittenNote
                    text={pickText(content.notes.note2)}
                    arrowDirection="up-left"
                    className="-rotate-3"
                  />
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

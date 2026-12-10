import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { SmartPhoto } from './ArtworkFallbacks';
import { DoodleSpark, DoodleUnderline, HandwrittenNote } from './HandwrittenNote';
import { DynamicIcon, SocialIcon, getToneClass, getToneIconBg } from './IconMapper';
import type { JourneyItem, WhatIDoItem } from '../types/portfolio';

export function HomePage() {
  const { content, pickText, navigate, t, lang } = useApp();
  const [selectedDoItem, setSelectedDoItem] = useState<WhatIDoItem | null>(null);
  const [selectedJourneyItem, setSelectedJourneyItem] = useState<JourneyItem | null>(null);

  const visibleSocials = content.socials.filter((s) => s.visible);
  const visibleFacts = content.about.facts.filter((f) => f.visible);
  const visibleWhatIDo = content.whatIDo.items.filter((i) => i.visible);
  const visibleJourney = content.journey.items.filter((j) => j.visible);
  const visibleHobbies = content.hobbies.items.filter((h) => h.visible);

  const pub = content.publishedPersonal ?? {};
  const hasPublishedPersonal = Boolean(
    (pub.dob && (pub.dob.en || pub.dob.bn)) ||
      (pub.village && (pub.village.en || pub.village.bn)) ||
      (pub.fatherName && (pub.fatherName.en || pub.fatherName.bn)) ||
      (pub.motherName && (pub.motherName.en || pub.motherName.bn))
  );

  return (
    <main className="pb-10">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-24">
        {/* Soft background organic blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#fdece2]/70 dark:bg-[#f3c26b]/8 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-40 -left-24 w-[320px] h-[320px] rounded-full bg-[#e5f3eb]/65 dark:bg-emerald-500/8 blur-3xl"
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-5 relative z-10">
              <div className="inline-flex items-center gap-3">
                <span className="px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider bg-[#fdece2] text-[#c75b28] dark:bg-[#f3c26b]/15 dark:text-[#f3c26b]">
                  {pickText(content.hero.greeting)}
                </span>
                <span className="w-8 h-[1.5px] bg-[#152238]/25 dark:bg-[#f3c26b]/40" />
              </div>

              <div className="relative">
                <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.12] tracking-tight text-[#152238] dark:text-[#f6f3ed] text-balance">
                  {pickText(content.hero.name)}
                </h1>
                <DoodleUnderline className="mt-1" />
              </div>

              <h2 className="font-serif-display text-xl sm:text-2xl lg:text-[1.65rem] font-semibold leading-snug text-[#152238]/90 dark:text-slate-100 text-balance">
                {pickText(content.hero.headlinePrefix)}{' '}
                <span className="italic text-[#e7763e] dark:text-[#f3c26b]">
                  {pickText(content.hero.headlineAccent)}
                </span>
                {pickText(content.hero.headlineSuffix) ? ` ${pickText(content.hero.headlineSuffix)}` : ''}
              </h2>

              <p className="text-base sm:text-[1.03rem] leading-relaxed text-[#4a5568] dark:text-slate-300 max-w-xl">
                {pickText(content.hero.bio)}
              </p>

              {/* Action Pill Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('home', 'journey-section')}
                  className="inline-flex items-center gap-2.5 h-12 px-7 rounded-full text-sm font-semibold bg-[#152238] text-white hover:bg-[#1f3152] dark:bg-[#f3c26b] dark:text-[#0b1424] dark:hover:bg-[#f7cf86] shadow-md transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
                >
                  <span>{pickText(content.hero.ctaPrimary)}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="inline-flex items-center gap-2 h-12 px-7 rounded-full text-sm font-semibold bg-white/90 dark:bg-[#162540] text-[#152238] dark:text-[#f6f3ed] border border-[var(--border-hairline)] hover:border-[#e7763e]/60 dark:hover:border-[#f3c26b]/60 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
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
                        className="w-10 h-10 rounded-full flex items-center justify-center bg-white/85 dark:bg-[#162540] text-[#152238] dark:text-slate-200 border border-[var(--border-hairline)] hover:text-[#e7763e] dark:hover:text-[#f3c26b] hover:-translate-y-0.5 transition-all shadow-xs"
                      >
                        <SocialIcon platform={social.platform} className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Portrait Column */}
            <div className="lg:col-span-6 relative flex flex-col items-center">
              {/* Handwritten Note 1 */}
              {content.notes.showNote1 && (
                <div className="hidden sm:block absolute -left-8 top-4 z-20 -rotate-6">
                  <HandwrittenNote text={pickText(content.notes.note1)} arrowDirection="down-right" />
                </div>
              )}

              <div className="relative w-full max-w-[390px] sm:max-w-[430px] mx-auto">
                {/* Soft organic floating shapes behind portrait */}
                <div
                  aria-hidden="true"
                  className="animate-gentle-float absolute -top-5 -right-5 w-44 h-44 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] bg-[#fdece2] dark:bg-[#f3c26b]/15 -z-10"
                />
                <div
                  aria-hidden="true"
                  className="animate-gentle-float-delayed absolute -bottom-6 -left-6 w-40 h-40 rounded-[55%_45%_40%_60%/55%_60%_40%_45%] bg-[#e5f3eb] dark:bg-emerald-400/12 -z-10"
                />

                {/* Portrait Frame */}
                <div className="relative aspect-[4/4.4] rounded-[36px] overflow-hidden bg-white dark:bg-[#121f36] border border-[var(--border-hairline)] shadow-[var(--shadow-soft)]">
                  <SmartPhoto
                    photoId={content.hero.photoId}
                    defaultPhotoUrl={content.hero.defaultPhotoUrl}
                    alt={pickText(content.hero.name)}
                    fallbackKind="hero"
                  />
                </div>

                {/* Desktop Floating Badges positioned safely outside face area */}
                {content.hero.showBadges && (
                  <>
                    <div className="hidden sm:block absolute -left-8 bottom-8 z-20 rounded-2xl px-4 py-3 bg-white/95 dark:bg-[#121f36]/95 backdrop-blur-md border border-[var(--border-hairline)] shadow-[var(--shadow-card)] max-w-[195px]">
                      <p className="font-serif-display text-lg font-bold text-[#152238] dark:text-[#f3c26b] leading-tight">
                        {pickText(content.hero.badgeExperienceTitle)}
                      </p>
                      <p className="text-xs font-medium text-[#4a5568] dark:text-slate-300 mt-0.5">
                        {pickText(content.hero.badgeExperienceSub)}
                      </p>
                    </div>

                    <div className="hidden sm:block absolute -right-6 top-8 z-20 rounded-2xl px-4 py-3 bg-white/95 dark:bg-[#121f36]/95 backdrop-blur-md border border-[var(--border-hairline)] shadow-[var(--shadow-card)] max-w-[190px]">
                      <p className="font-serif-display text-lg font-bold text-[#e7763e] dark:text-[#f3c26b] leading-tight">
                        {pickText(content.hero.badgeYearTitle)}
                      </p>
                      <p className="text-xs font-medium text-[#4a5568] dark:text-slate-300 mt-0.5">
                        {pickText(content.hero.badgeYearSub)}
                      </p>
                    </div>
                  </>
                )}
              </div>

              {/* Mobile-safe badges row (never covers the face at 360px) */}
              {content.hero.showBadges && (
                <div className="sm:hidden grid grid-cols-2 gap-3 w-full max-w-[390px] mt-4">
                  <div className="rounded-2xl p-3.5 bg-white dark:bg-[#121f36] border border-[var(--border-hairline)] shadow-sm">
                    <p className="font-serif-display text-base font-bold text-[#152238] dark:text-[#f3c26b]">
                      {pickText(content.hero.badgeExperienceTitle)}
                    </p>
                    <p className="text-xs text-[#4a5568] dark:text-slate-300 mt-0.5">
                      {pickText(content.hero.badgeExperienceSub)}
                    </p>
                  </div>
                  <div className="rounded-2xl p-3.5 bg-white dark:bg-[#121f36] border border-[var(--border-hairline)] shadow-sm">
                    <p className="font-serif-display text-base font-bold text-[#e7763e] dark:text-[#f3c26b]">
                      {pickText(content.hero.badgeYearTitle)}
                    </p>
                    <p className="text-xs text-[#4a5568] dark:text-slate-300 mt-0.5">
                      {pickText(content.hero.badgeYearSub)}
                    </p>
                  </div>
                </div>
              )}

              {/* Mobile Handwritten Note 1 */}
              {content.notes.showNote1 && (
                <div className="sm:hidden mt-3">
                  <HandwrittenNote text={pickText(content.notes.note1)} arrowDirection="up-left" />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT ME SECTION (Overlapping rounded container) */}
      {content.about.visible && (
        <section id="about-section" className="max-w-6xl mx-auto px-4 sm:px-6 -mt-4 sm:-mt-8 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="rounded-[32px] sm:rounded-[38px] bg-white dark:bg-[#121f36] border border-[var(--border-hairline)] shadow-[var(--shadow-soft)] p-6 sm:p-10 lg:p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Photo */}
              <div className="lg:col-span-4">
                <div className="relative max-w-[290px] mx-auto lg:max-w-none aspect-[4/4.6] rounded-[28px] overflow-hidden bg-[#f5efe6] dark:bg-[#162540] border border-[var(--border-hairline)]">
                  <SmartPhoto
                    photoId={content.about.photoId || content.hero.photoId}
                    defaultPhotoUrl={content.about.defaultPhotoUrl || content.hero.defaultPhotoUrl}
                    alt={pickText(content.about.heading)}
                    fallbackKind="about"
                  />
                </div>
              </div>

              {/* Middle Bio & Goal */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-bold tracking-widest uppercase text-[#e7763e] dark:text-[#f3c26b]">
                    {pickText(content.about.kicker)}
                  </span>
                  <span className="w-6 h-[1.5px] bg-[#152238]/25 dark:bg-[#f3c26b]/40" />
                </div>

                <h2 className="font-serif-display text-2xl sm:text-3xl font-bold leading-snug text-[#152238] dark:text-[#f6f3ed] text-balance">
                  {pickText(content.about.heading)}
                </h2>

                <p className="text-[15px] leading-relaxed text-[#4a5568] dark:text-slate-300">
                  {pickText(content.about.bio)}
                </p>

                <div className="rounded-2xl p-4 bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#e7763e] dark:text-[#f3c26b] mb-1">
                    {pickText(content.about.goalLabel)}
                  </p>
                  <p className="text-sm leading-relaxed text-[#152238] dark:text-slate-200">
                    {pickText(content.about.goal)}
                  </p>
                </div>

                {/* Public Personal Facts (Location, Siblings, Values) */}
                {(content.about.publicAddress || content.about.siblings || content.about.values) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#4a5568] dark:text-slate-300 pt-1">
                    {content.about.publicAddress && (
                      <div>
                        <span className="text-[#6e798c] dark:text-slate-400">
                          {lang === 'bn' ? 'ঠিকানা: ' : 'Location: '}
                        </span>
                        <span className="font-medium text-[#152238] dark:text-slate-100">
                          {pickText(content.about.publicAddress)}
                        </span>
                      </div>
                    )}
                    {content.about.siblings && (
                      <div>
                        <span className="text-[#6e798c] dark:text-slate-400">
                          {lang === 'bn' ? 'ভাইবোন: ' : 'Siblings: '}
                        </span>
                        <span className="font-medium text-[#152238] dark:text-slate-100">
                          {pickText(content.about.siblings)}
                        </span>
                      </div>
                    )}
                    {content.about.values && (
                      <div className="sm:col-span-2">
                        <span className="text-[#6e798c] dark:text-slate-400">
                          {lang === 'bn' ? 'মূল্যবোধ: ' : 'Values: '}
                        </span>
                        <span className="font-medium text-[#152238] dark:text-slate-100">
                          {pickText(content.about.values)}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {hasPublishedPersonal && (
                  <div className="rounded-2xl p-4 bg-[#f5efe6]/60 dark:bg-[#0b1424]/50 border border-[var(--border-hairline)] space-y-1.5">
                    <p className="text-xs font-semibold text-[#6e798c] dark:text-slate-400">
                      {t.personal.sectionTitle}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm">
                      {pub.dob && (pub.dob.en || pub.dob.bn) && (
                        <div>
                          <span className="text-[#6e798c] dark:text-slate-400">{t.personal.dob}: </span>
                          <span className="font-medium">{pickText(pub.dob)}</span>
                        </div>
                      )}
                      {pub.village && (pub.village.en || pub.village.bn) && (
                        <div>
                          <span className="text-[#6e798c] dark:text-slate-400">{t.personal.village}: </span>
                          <span className="font-medium">{pickText(pub.village)}</span>
                        </div>
                      )}
                      {pub.fatherName && (pub.fatherName.en || pub.fatherName.bn) && (
                        <div>
                          <span className="text-[#6e798c] dark:text-slate-400">{t.personal.fatherName}: </span>
                          <span className="font-medium">{pickText(pub.fatherName)}</span>
                        </div>
                      )}
                      {pub.motherName && (pub.motherName.en || pub.motherName.bn) && (
                        <div>
                          <span className="text-[#6e798c] dark:text-slate-400">{t.personal.motherName}: </span>
                          <span className="font-medium">{pickText(pub.motherName)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Right 3 Facts Column */}
              <div className="lg:col-span-3 space-y-3 relative">
                {visibleFacts.map((fact) => (
                  <div
                    key={fact.id}
                    className={`rounded-2xl p-4 flex items-center gap-3.5 transition-transform duration-200 hover:-translate-y-0.5 ${getToneClass(
                      fact.tone
                    )}`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${getToneIconBg(
                        fact.tone
                      )}`}
                    >
                      <DynamicIcon name={fact.icon} className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-serif-display text-lg font-bold text-[#152238] dark:text-[#f6f3ed] leading-tight">
                        {pickText(fact.value)}
                      </p>
                      <p className="text-xs font-medium text-[#4a5568] dark:text-slate-300 mt-0.5">
                        {pickText(fact.label)}
                      </p>
                    </div>
                  </div>
                ))}

                {content.notes.showNote2 && (
                  <div className="pt-2 flex justify-end">
                    <HandwrittenNote
                      text={pickText(content.notes.note2)}
                      arrowDirection="up-left"
                      className="-rotate-3"
                    />
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* 3. WHAT I DO SECTION */}
      {content.whatIDo.visible && (
        <section id="what-i-do-section" className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-bold tracking-widest uppercase text-[#e7763e] dark:text-[#f3c26b]">
              {pickText(content.whatIDo.kicker)}
            </span>
            <div className="inline-flex flex-wrap items-center justify-center gap-2 max-w-full">
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#152238] dark:text-[#f6f3ed] text-balance">
                {pickText(content.whatIDo.heading)}
              </h2>
              <DoodleSpark className="shrink-0" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleWhatIDo.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setSelectedDoItem(item)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`group text-left rounded-[28px] p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1.5 shadow-[var(--shadow-card)] cursor-pointer ${getToneClass(
                  item.tone
                )}`}
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${getToneIconBg(
                      item.tone
                    )}`}
                  >
                    <DynamicIcon name={item.icon} className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif-display text-xl font-bold text-[#152238] dark:text-[#f6f3ed] mb-2.5 leading-snug">
                    {pickText(item.title)}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4a5568] dark:text-slate-300">
                    {pickText(item.description)}
                  </p>
                </div>

                <div className="mt-6 flex justify-end">
                  <span className="w-9 h-9 rounded-full bg-white/85 dark:bg-[#0b1424]/60 text-[#152238] dark:text-[#f3c26b] flex items-center justify-center shadow-xs group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </section>
      )}

      {/* 4. MY JOURNEY SECTION */}
      {content.journey.visible && (
        <section id="journey-section" className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20">
          <div className="rounded-[32px] sm:rounded-[38px] bg-white/80 dark:bg-[#121f36]/80 border border-[var(--border-hairline)] shadow-[var(--shadow-soft)] p-6 sm:p-10">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <span className="text-xs font-bold tracking-widest uppercase text-[#e7763e] dark:text-[#f3c26b]">
                {pickText(content.journey.kicker)}
              </span>
              <div className="inline-flex flex-wrap items-center justify-center gap-2 max-w-full">
                <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#152238] dark:text-[#f6f3ed] text-balance">
                  {pickText(content.journey.heading)}
                </h2>
                <DoodleSpark className="shrink-0" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {visibleJourney.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedJourneyItem(item)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="group text-left rounded-[28px] overflow-hidden bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1.5 flex flex-col cursor-pointer"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <SmartPhoto
                      photoId={item.photoId}
                      defaultPhotoUrl={item.defaultPhotoUrl}
                      imageFit={item.imageFit || 'cover'}
                      alt={pickText(item.title)}
                      fallbackKind={item.fallbackArt || 'gau'}
                      imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-[#e7763e] dark:text-[#f3c26b] mb-2">
                        <span>{pickText(item.tag)}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#6e798c] dark:text-slate-400">
                          {pickText(item.period)}
                        </span>
                      </div>
                      <h3 className="font-serif-display text-xl font-bold text-[#152238] dark:text-[#f6f3ed] leading-snug mb-1.5">
                        {pickText(item.title)}
                      </h3>
                      <p className="text-sm font-medium text-[#4a5568] dark:text-slate-300 mb-2.5">
                        {pickText(item.subtitle)}
                      </p>
                      <p className="text-sm text-[#6e798c] dark:text-slate-400 line-clamp-3">
                        {pickText(item.description)}
                      </p>
                    </div>

                    <div className="mt-5 flex justify-end">
                      <span className="w-9 h-9 rounded-full bg-white dark:bg-[#0b1424]/70 text-[#152238] dark:text-[#f3c26b] flex items-center justify-center border border-[var(--border-hairline)] group-hover:translate-x-1 transition-transform">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. LIFE & HOBBIES SECTION */}
      {content.hobbies.visible && (
        <section id="hobbies-section" className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-bold tracking-widest uppercase text-[#e7763e] dark:text-[#f3c26b]">
              {pickText(content.hobbies.kicker)}
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#152238] dark:text-[#f6f3ed] text-balance">
              {pickText(content.hobbies.heading)}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleHobbies.map((hobby, idx) => (
              <motion.div
                key={hobby.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`rounded-[28px] overflow-hidden shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-1 flex flex-col ${getToneClass(
                  hobby.tone
                )}`}
              >
                {hobby.photoId ? (
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <SmartPhoto
                      photoId={hobby.photoId}
                      defaultPhotoUrl={hobby.defaultPhotoUrl}
                      alt={pickText(hobby.title)}
                      fallbackKind="hobby"
                    />
                  </div>
                ) : null}
                <div className="p-6">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-4 ${getToneIconBg(
                      hobby.tone
                    )}`}
                  >
                    <DynamicIcon name={hobby.icon} className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif-display text-lg font-bold text-[#152238] dark:text-[#f6f3ed] mb-2 leading-snug">
                    {pickText(hobby.title)}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4a5568] dark:text-slate-300">
                    {pickText(hobby.description)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* 6. CLOSING BANNER: LET'S CONNECT */}
      {content.connect.visible && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20">
          <div className="relative overflow-hidden rounded-[34px] pastel-mint shadow-[var(--shadow-soft)] p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="hidden lg:block lg:col-span-3">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--border-hairline)] shadow-sm">
                  <SmartPhoto
                    photoId=""
                    alt={pickText(content.connect.heading)}
                    fallbackKind="banner"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-bold tracking-widest uppercase text-[#26734d] dark:text-[#f3c26b]">
                    {pickText(content.connect.kicker)}
                  </span>
                  <span className="w-6 h-[1.5px] bg-[#152238]/25 dark:bg-[#f3c26b]/40" />
                </div>
                <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#152238] dark:text-[#f6f3ed] text-balance">
                  {pickText(content.connect.heading)}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#4a5568] dark:text-slate-300 max-w-xl">
                  {pickText(content.connect.subtitle)}
                </p>
              </div>

              <div className="lg:col-span-3 flex flex-col items-start lg:items-end justify-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="inline-flex items-center gap-2.5 h-12 px-7 rounded-full text-sm font-semibold bg-[#152238] text-white hover:bg-[#1f3152] dark:bg-[#f3c26b] dark:text-[#0b1424] dark:hover:bg-[#f7cf86] shadow-md transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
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

      {/* Detail Modal for What I Do */}
      {selectedDoItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setSelectedDoItem(null)}
        >
          <div
            className="max-w-lg w-full rounded-[28px] bg-white dark:bg-[#121f36] border border-[var(--border-hairline)] p-7 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center ${getToneIconBg(
                  selectedDoItem.tone
                )}`}
              >
                <DynamicIcon name={selectedDoItem.icon} className="w-6 h-6" />
              </div>
              <button
                type="button"
                onClick={() => setSelectedDoItem(null)}
                aria-label={t.modal.close}
                className="w-9 h-9 rounded-full flex items-center justify-center bg-[#f5efe6] dark:bg-[#162540] text-[#152238] dark:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 className="font-serif-display text-2xl font-bold text-[#152238] dark:text-[#f6f3ed]">
              {pickText(selectedDoItem.title)}
            </h3>
            <p className="text-base leading-relaxed text-[#4a5568] dark:text-slate-300">
              {pickText(selectedDoItem.description)}
            </p>
          </div>
        </div>
      )}

      {/* Detail Modal for Journey */}
      {selectedJourneyItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setSelectedJourneyItem(null)}
        >
          <div
            className="max-w-lg w-full rounded-[28px] overflow-hidden bg-white dark:bg-[#121f36] border border-[var(--border-hairline)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/9] relative">
              <SmartPhoto
                photoId={selectedJourneyItem.photoId}
                defaultPhotoUrl={selectedJourneyItem.defaultPhotoUrl}
                imageFit={selectedJourneyItem.imageFit || 'cover'}
                alt={pickText(selectedJourneyItem.title)}
                fallbackKind={selectedJourneyItem.fallbackArt || 'gau'}
                imgClassName="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedJourneyItem(null)}
                aria-label={t.modal.close}
                className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center bg-white/90 dark:bg-[#0b1424]/85 text-[#152238] dark:text-white shadow cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-medium text-[#e7763e] dark:text-[#f3c26b]">
                <span>{pickText(selectedJourneyItem.tag)}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#6e798c] dark:text-slate-400">
                  {pickText(selectedJourneyItem.period)}
                </span>
              </div>
              <h3 className="font-serif-display text-2xl font-bold text-[#152238] dark:text-[#f6f3ed]">
                {pickText(selectedJourneyItem.title)}
              </h3>
              <p className="text-sm font-semibold text-[#4a5568] dark:text-slate-300">
                {pickText(selectedJourneyItem.subtitle)}
              </p>
              <p className="text-sm leading-relaxed text-[#4a5568] dark:text-slate-300 pt-1">
                {pickText(selectedJourneyItem.description)}
              </p>
              {selectedJourneyItem.websiteUrl && (
                <div className="pt-2">
                  <a
                    href={selectedJourneyItem.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e7763e] dark:text-[#f3c26b] hover:underline"
                  >
                    <span>{t.contactPage.visitWebsite}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

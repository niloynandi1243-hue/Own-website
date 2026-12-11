import { motion } from 'motion/react';
import { useApp } from '../contexts/AppContext';
import { getStepLabelText, STEP_THEMES } from '../lib/stepTheme';
import { BirdRevealText } from './BirdRevealText';
import { DoodleSpark, HandwrittenNote } from './HandwrittenNote';
import { DynamicIcon, getToneClass, getToneIconBg } from './IconMapper';
import { PageBackHeader, PageChapterFooter } from './PageNavControls';

export function WhatIDoPage() {
  const { content, pickText, lang, t } = useApp();
  const stepTheme = STEP_THEMES['what-i-do'];
  const visibleWhatIDo = content.whatIDo.items.filter((i) => i.visible);

  return (
    <main className="relative overflow-hidden max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 min-h-[75vh]">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-16 -left-24 w-80 h-80 rounded-full blur-3xl -z-10 ${stepTheme.haloBgClass}`}
      />
      <PageBackHeader currentLabel={t.nav.whatIDo} />

      <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
        <span
          className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase border ${stepTheme.badgeClass}`}
        >
          {getStepLabelText('what-i-do', lang)} · {pickText(content.whatIDo.kicker)}
        </span>
        <div className="inline-flex flex-wrap items-center justify-center gap-2 max-w-full">
          <BirdRevealText as="h1" delay={0.14}>
            <span className="font-serif-display block text-3xl sm:text-5xl font-bold text-[#152238] dark:text-[#f6f3ed] text-balance">
              {pickText(content.whatIDo.heading)}
            </span>
          </BirdRevealText>
          <DoodleSpark className="shrink-0" />
        </div>
        <p className="text-base leading-relaxed text-[#4a5568] dark:text-slate-300">
          {t.pages.whatIDoIntro}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-bird-perch="whatido-cards" data-bird-perch-primary="true" data-bird-perch-pos="card-top-right">
        {visibleWhatIDo.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            className={`rounded-[30px] p-7 sm:p-8 flex flex-col justify-between gap-5 transition-transform duration-200 hover:-translate-y-1 ${getToneClass(
              item.tone
            )}`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div
                  className={`w-13 h-13 rounded-2xl flex items-center justify-center ${getToneIconBg(
                    item.tone
                  )}`}
                >
                  <DynamicIcon name={item.icon} className="w-6 h-6" />
                </div>
                <span className="surface-recessed px-3 py-1 rounded-full bg-white/80 dark:bg-[#0b1424]/60 border border-[var(--border-hairline)] font-serif-display text-sm font-bold text-[#152238]/75 dark:text-white/75 tabular-nums">
                  0{idx + 1}
                </span>
              </div>

              <h2 className="font-serif-display text-2xl font-bold text-[#152238] dark:text-[#f6f3ed] leading-snug">
                {pickText(item.title)}
              </h2>

              <p className="text-[15px] leading-relaxed text-[#4a5568] dark:text-slate-200">
                {pickText(item.description)}
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      {content.notes.showNote1 && (
        <div className="mt-10 flex justify-center">
          <HandwrittenNote text={pickText(content.notes.note1)} arrowDirection="down-right" />
        </div>
      )}

      <PageChapterFooter
        prev={{ route: 'about', label: t.nav.about }}
        next={{ route: 'journey', label: t.nav.journey }}
      />
    </main>
  );
}

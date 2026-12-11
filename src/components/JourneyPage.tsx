import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { getStepLabelText, STEP_THEMES } from '../lib/stepTheme';
import { SmartPhoto } from './ArtworkFallbacks';
import { DoodleSpark } from './HandwrittenNote';
import { getToneClass } from './IconMapper';
import { PageBackHeader, PageChapterFooter } from './PageNavControls';

export function JourneyPage() {
  const { content, pickText, lang, t } = useApp();
  const stepTheme = STEP_THEMES.journey;
  const visibleJourney = content.journey.items.filter((j) => j.visible);

  const stageBadges = [
    'bg-[#d4efe0] text-[#196640] border-[#2d8f61]/30 dark:bg-emerald-400/20 dark:text-emerald-300 dark:border-emerald-400/30',
    'bg-[#d8ecfb] text-[#1d5e96] border-[#3c8ed1]/30 dark:bg-sky-400/20 dark:text-sky-300 dark:border-sky-400/30',
    'bg-[#fde4d4] text-[#b84c1b] border-[#e7763e]/30 dark:bg-[#f3986c]/20 dark:text-[#f7ba8e] dark:border-[#f3986c]/30',
  ];

  const stageButtons = ['btn-depth-emerald', 'btn-depth-sky', 'btn-depth-terracotta'];

  return (
    <main className="relative overflow-hidden max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 min-h-[75vh]">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-16 right-0 w-80 h-80 rounded-full blur-3xl -z-10 ${stepTheme.haloBgClass}`}
      />
      <PageBackHeader currentLabel={t.nav.journey} />

      <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
        <span
          className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase border ${stepTheme.badgeClass}`}
        >
          {getStepLabelText('journey', lang)} · {pickText(content.journey.kicker)}
        </span>
        <div className="inline-flex flex-wrap items-center justify-center gap-2 max-w-full">
          <h1 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#152238] dark:text-[#f6f3ed] text-balance">
            {pickText(content.journey.heading)}
          </h1>
          <DoodleSpark className="shrink-0" />
        </div>
        <p className="text-base leading-relaxed text-[#4a5568] dark:text-slate-300">
          {t.pages.journeyIntro}
        </p>
      </div>

      <div className="space-y-7">
        {visibleJourney.map((item, idx) => {
          const badgeColor = stageBadges[idx % stageBadges.length];
          const btnColor = stageButtons[idx % stageButtons.length];
          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className={`rounded-[32px] p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch ${getToneClass(
                item.tone
              )}`}
            >
              <div className="lg:col-span-5">
                <div className="card-depth p-1.5 rounded-[24px] bg-white/90 dark:bg-[#0b1424]/70 h-full">
                  <div className="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[220px] rounded-[18px] overflow-hidden shadow-inner">
                    <SmartPhoto
                      photoId={item.photoId}
                      defaultPhotoUrl={item.defaultPhotoUrl}
                      imageFit={item.imageFit || 'cover'}
                      alt={pickText(item.title)}
                      fallbackKind={item.fallbackArt || 'gau'}
                      imgClassName="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 py-2 px-2 sm:px-3 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${badgeColor}`}
                      >
                        {pickText(item.tag)}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#4a5568] dark:text-slate-300">
                        {pickText(item.period)}
                      </span>
                    </div>
                    <span className="surface-recessed px-3 py-1 rounded-full bg-white/80 dark:bg-[#0b1424]/60 border border-[var(--border-hairline)] font-serif-display text-sm font-bold text-[#152238]/75 dark:text-white/75 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#152238] dark:text-[#f6f3ed] leading-snug">
                    {pickText(item.title)}
                  </h2>

                  <div className="surface-recessed inline-block rounded-xl px-3.5 py-2 bg-white/75 dark:bg-[#0b1424]/55 border border-[var(--border-hairline)]">
                    <p className="text-sm sm:text-base font-bold text-[#196640] dark:text-emerald-300">
                      {pickText(item.subtitle)}
                    </p>
                  </div>

                  <p className="text-[15px] leading-relaxed text-[#4a5568] dark:text-slate-200">
                    {pickText(item.description)}
                  </p>
                </div>

                {item.websiteUrl && (
                  <div className="pt-2">
                    <a
                      href={item.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn-depth ${btnColor} inline-flex items-center gap-2 h-10 px-5 rounded-full text-xs sm:text-sm font-semibold`}
                    >
                      <span>{t.contactPage.visitWebsite}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      <PageChapterFooter
        prev={{ route: 'what-i-do', label: t.nav.whatIDo }}
        next={{ route: 'hobbies', label: t.nav.hobbies }}
      />
    </main>
  );
}

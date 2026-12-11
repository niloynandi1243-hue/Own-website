import { motion } from 'motion/react';
import { ArrowRight, Camera } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { getStepLabelText, STEP_THEMES } from '../lib/stepTheme';
import { SmartPhoto } from './ArtworkFallbacks';
import { BirdRevealText } from './BirdRevealText';
import { DynamicIcon, getToneClass, getToneIconBg } from './IconMapper';
import { PageBackHeader, PageChapterFooter } from './PageNavControls';

export function HobbiesPage() {
  const { content, pickText, navigate, lang, t } = useApp();
  const stepTheme = STEP_THEMES.hobbies;
  const visibleHobbies = content.hobbies.items.filter((h) => h.visible);

  return (
    <main className="relative overflow-hidden max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 min-h-[75vh]">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-16 -right-24 w-80 h-80 rounded-full blur-3xl -z-10 ${stepTheme.haloBgClass}`}
      />
      <PageBackHeader currentLabel={t.nav.hobbies} />

      <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
        <span
          className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase border ${stepTheme.badgeClass}`}
        >
          {getStepLabelText('hobbies', lang)} · {pickText(content.hobbies.kicker)}
        </span>
        <BirdRevealText as="h1" delay={0.14}>
          <span className="font-serif-display block text-3xl sm:text-5xl font-bold text-[#152238] dark:text-[#f6f3ed] text-balance">
            {pickText(content.hobbies.heading)}
          </span>
        </BirdRevealText>
        <p className="text-base leading-relaxed text-[#4a5568] dark:text-slate-300">
          {t.pages.hobbiesIntro}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-bird-perch="hobbies-cards" data-bird-perch-primary="true" data-bird-perch-pos="card-top-right">
        {visibleHobbies.map((hobby, idx) => (
          <motion.article
            key={hobby.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            className={`rounded-[30px] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1 ${getToneClass(
              hobby.tone
            )}`}
          >
            {hobby.photoId ? (
              <div className="p-3 pb-0">
                <div className="card-depth p-1 rounded-[22px] bg-white/85 dark:bg-[#0b1424]/70">
                  <div className="aspect-[16/9] w-full rounded-[18px] overflow-hidden shadow-inner">
                    <SmartPhoto
                      photoId={hobby.photoId}
                      defaultPhotoUrl={hobby.defaultPhotoUrl}
                      alt={pickText(hobby.title)}
                      fallbackKind="hobby"
                    />
                  </div>
                </div>
              </div>
            ) : null}

            <div className="p-7 sm:p-8 space-y-3.5">
              <div className="flex items-center justify-between gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center ${getToneIconBg(
                    hobby.tone
                  )}`}
                >
                  <DynamicIcon name={hobby.icon} className="w-6 h-6" />
                </div>
                <span className="surface-recessed px-3 py-1 rounded-full bg-white/80 dark:bg-[#0b1424]/60 border border-[var(--border-hairline)] font-serif-display text-sm font-bold text-[#152238]/75 dark:text-white/75 tabular-nums">
                  0{idx + 1}
                </span>
              </div>

              <h2 className="font-serif-display text-2xl font-bold text-[#152238] dark:text-[#f6f3ed] leading-snug">
                {pickText(hobby.title)}
              </h2>

              <p className="text-[15px] leading-relaxed text-[#4a5568] dark:text-slate-200">
                {pickText(hobby.description)}
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Tactile Bridge Card to Gallery (Step 05 Amber) */}
      <div className="mt-10 rounded-[30px] pastel-amber p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#f6da9f] text-[#9b5b0a] border border-[#e59c30]/30 dark:bg-amber-400/20 dark:text-amber-300 flex items-center justify-center shrink-0 shadow-xs">
            <Camera className="w-5 h-5" />
          </div>
          <p className="text-sm sm:text-base font-semibold text-[#152238] dark:text-[#f6f3ed]">
            {t.pages.hobbiesAlbumPrompt}
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('gallery')}
          className="btn-depth btn-depth-amber inline-flex items-center gap-2 h-11 px-6 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{t.pages.viewGalleryBtn}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <PageChapterFooter
        prev={{ route: 'journey', label: t.nav.journey }}
        next={{ route: 'gallery', label: t.nav.gallery }}
      />
    </main>
  );
}

import { motion } from 'motion/react';
import { BookOpen, GraduationCap, Heart, MapPin, Sparkles, UserCheck, Users } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { getStepLabelText, STEP_THEMES } from '../lib/stepTheme';
import { SmartPhoto } from './ArtworkFallbacks';
import { BirdRevealText } from './BirdRevealText';
import { DownloadCvButton } from './DownloadCvButton';
import { HandwrittenNote } from './HandwrittenNote';
import { DynamicIcon, getToneClass, getToneIconBg } from './IconMapper';
import { PageBackHeader, PageChapterFooter } from './PageNavControls';

export function AboutPage() {
  const { content, pickText, lang, t } = useApp();
  const stepTheme = STEP_THEMES.about;

  const visibleFacts = content.about.facts.filter((f) => f.visible);
  const pub = content.publishedPersonal ?? {};
  const hasPublishedPersonal = Boolean(
    (pub.dob && (pub.dob.en || pub.dob.bn)) ||
      (pub.village && (pub.village.en || pub.village.bn)) ||
      (pub.fatherName && (pub.fatherName.en || pub.fatherName.bn)) ||
      (pub.motherName && (pub.motherName.en || pub.motherName.bn))
  );

  const clarityItems = [
    {
      icon: UserCheck,
      label: t.pages.nicknameLabel,
      value: t.pages.nicknameValue,
      badgeBg: 'bg-[#fde4d4] text-[#b84c1b] dark:bg-[#f3986c]/20 dark:text-[#f7ba8e]',
    },
    {
      icon: GraduationCap,
      label: t.pages.currentStatusLabel,
      value: t.pages.currentStatusValue,
      badgeBg: 'bg-[#d4efe0] text-[#196640] dark:bg-emerald-400/20 dark:text-emerald-300',
    },
    {
      icon: MapPin,
      label: t.pages.campusLabel,
      value: t.pages.campusValue,
      badgeBg: 'bg-[#d8ecfb] text-[#1d5e96] dark:bg-sky-400/20 dark:text-sky-300',
    },
    ...(content.about.publicAddress
      ? [
          {
            icon: MapPin,
            label: t.pages.hometownLabel,
            value: pickText(content.about.publicAddress),
            badgeBg: 'bg-[#fae6bc] text-[#9b5b0a] dark:bg-amber-400/20 dark:text-amber-300',
          },
        ]
      : []),
    {
      icon: BookOpen,
      label: t.pages.teachingLabel,
      value: t.pages.teachingValue,
      badgeBg: 'bg-[#dfe5fb] text-[#2e438a] dark:bg-indigo-400/20 dark:text-indigo-300',
    },
    ...(content.about.siblings
      ? [
          {
            icon: Users,
            label: t.pages.familyLabel,
            value: pickText(content.about.siblings),
            badgeBg: 'bg-[#fadbe6] text-[#a42f59] dark:bg-rose-400/20 dark:text-rose-300',
          },
        ]
      : []),
    ...(content.about.values
      ? [
          {
            icon: Heart,
            label: t.pages.valuesLabel,
            value: pickText(content.about.values),
            badgeBg: 'bg-[#fde4d4] text-[#b84c1b] dark:bg-[#f3986c]/20 dark:text-[#f7ba8e]',
          },
        ]
      : []),
  ];

  return (
    <main className="relative overflow-hidden max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 min-h-[75vh]">
      <PageBackHeader currentLabel={t.nav.about} />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="space-y-8"
      >
        {/* Main Portrait & Heartfelt Story Card */}
        <section className="card-depth-soft rounded-[32px] sm:rounded-[38px] bg-white/76 dark:bg-[#121f36]/84 backdrop-blur-xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-4 space-y-4">
              <div
                data-bird-perch="about-portrait"
                data-bird-perch-primary="true"
                data-bird-perch-pos="frame-top-right"
                className="card-depth p-2 rounded-[32px] bg-white/80 dark:bg-[#162540] max-w-[300px] mx-auto lg:max-w-none"
              >
                <div className="relative aspect-[4/4.6] rounded-[24px] overflow-hidden bg-[#f5efe6] dark:bg-[#0b1424] shadow-inner">
                  <SmartPhoto
                    photoId={content.about.photoId || content.hero.photoId}
                    defaultPhotoUrl={content.about.defaultPhotoUrl || content.hero.defaultPhotoUrl}
                    alt={pickText(content.hero.name)}
                    fallbackKind="about"
                  />
                </div>
              </div>

              {content.notes.showNote2 && (
                <div className="flex justify-center pt-1">
                  <HandwrittenNote
                    text={pickText(content.notes.note2)}
                    arrowDirection="up-left"
                    className="-rotate-2"
                  />
                </div>
              )}
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-2.5">
                <span
                  className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase border ${stepTheme.badgeClass}`}
                >
                  {getStepLabelText('about', lang)} · {pickText(content.about.kicker)}
                </span>
              </div>

              <BirdRevealText as="h1" delay={0.14}>
                <span className="font-serif-display block text-3xl sm:text-4xl font-bold leading-snug text-[#152238] dark:text-[#f6f3ed] text-balance">
                  {pickText(content.about.heading)}
                </span>
              </BirdRevealText>

              <p className="text-base leading-relaxed text-[#4a5568] dark:text-slate-300">
                {pickText(content.about.bio)}
              </p>

              <div className="rounded-2xl p-5 pastel-peach">
                <p className="text-xs font-bold uppercase tracking-wider text-[#b84c1b] dark:text-[#f3c26b] mb-1.5">
                  {pickText(content.about.goalLabel)}
                </p>
                <p className="text-[15px] leading-relaxed text-[#152238] dark:text-slate-100">
                  {pickText(content.about.goal)}
                </p>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <DownloadCvButton variant="executive" />
              </div>
            </div>
          </div>
        </section>

        {/* Clear Overview Box — Zero Confusion with recessed tactile detail wells */}
        <section className="card-depth rounded-[32px] bg-white/76 dark:bg-[#121f36]/84 backdrop-blur-xl p-6 sm:p-9 space-y-6" data-bird-perch="about-overview">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#d4efe0] text-[#196640] border border-[#2d8f61]/30 dark:bg-emerald-400/20 dark:text-emerald-300 dark:border-emerald-400/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.pages.atAGlanceTitle}</span>
            </div>
            <p className="text-sm text-[#4a5568] dark:text-slate-300 pt-1">{t.pages.atAGlanceDesc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {clarityItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="surface-recessed rounded-2xl p-4 bg-white/70 dark:bg-[#162540] border border-[var(--border-hairline)] flex items-start gap-3.5"
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${item.badgeBg}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#6e798c] dark:text-slate-400">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-[#152238] dark:text-[#f6f3ed] mt-0.5 leading-relaxed">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {hasPublishedPersonal && (
            <div className="surface-recessed rounded-2xl p-5 bg-white/70 dark:bg-[#0b1424]/70 border border-[var(--border-hairline)] space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#6e798c] dark:text-slate-400">
                {t.personal.sectionTitle}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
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
        </section>

        {/* 3 Highlighted Academic & Experience Milestones */}
        {visibleFacts.length > 0 && (
          <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {visibleFacts.map((fact) => (
              <div
                key={fact.id}
                className={`rounded-[26px] p-6 flex items-start gap-4 transition-transform duration-200 hover:-translate-y-1 ${getToneClass(
                  fact.tone
                )}`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${getToneIconBg(
                    fact.tone
                  )}`}
                >
                  <DynamicIcon name={fact.icon} className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-serif-display text-2xl font-bold text-[#152238] dark:text-[#f6f3ed] leading-tight">
                    {pickText(fact.value)}
                  </p>
                  <p className="text-sm font-medium text-[#4a5568] dark:text-slate-200 mt-1 leading-relaxed">
                    {pickText(fact.label)}
                  </p>
                </div>
              </div>
            ))}
          </section>
        )}
      </motion.div>

      <PageChapterFooter
        prev={{ route: 'home', label: t.nav.home }}
        next={{ route: 'what-i-do', label: t.nav.whatIDo }}
      />
    </main>
  );
}

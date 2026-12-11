import { useEffect, useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  LogIn,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { DEFAULT_SITE_CONTENT } from '../../data/defaultContent';
import {
  buildFirestoreErrorInfo,
  db,
  formatFirestoreErrorMessage,
  OperationType,
} from '../../lib/firebase';
import type { PublishedPersonal, SiteContent, SocialPlatform } from '../../types/portfolio';
import {
  BiInput,
  IconSelector,
  ItemToolbar,
  moveArrayItem,
  PhotoSelector,
  ToneSelector,
} from './AdminFormControls';
import { MediaManagerTab } from './MediaManagerTab';
import { MessagesTab, PrivacyTab } from './PrivacyAndMessagesTabs';

type AdminTab =
  | 'general'
  | 'about'
  | 'whatIDo'
  | 'journey'
  | 'hobbies'
  | 'gallery'
  | 'connect'
  | 'media'
  | 'privacy'
  | 'messages';

export function AdminPage() {
  const {
    authReady,
    authBusy,
    isEmbeddedIframe,
    user,
    isAdmin,
    authError,
    signInWithGoogle,
    signInWithGoogleRedirect,
    signOutUser,
    content,
    t,
    lang,
    navigate,
  } = useApp();

  const [activeTab, setActiveTab] = useState<AdminTab>('general');
  const [draft, setDraft] = useState<SiteContent>(content);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveState, setSaveState] = useState<'idle' | 'saved' | 'error'>('idle');
  const [saveErrorDetail, setSaveErrorDetail] = useState('');

  useEffect(() => {
    if (!dirty) {
      setDraft(content);
    }
  }, [content, dirty]);

  const updateDraft = (updater: (prev: SiteContent) => SiteContent) => {
    setDraft((prev) => updater(prev));
    setDirty(true);
    setSaveState('idle');
    setSaveErrorDetail('');
  };

  const stripUndefinedDeep = <T,>(val: T): T => {
    if (Array.isArray(val)) {
      return val.map((item) => stripUndefinedDeep(item)) as unknown as T;
    }
    if (val && typeof val === 'object') {
      const out: Record<string, unknown> = {};
      Object.entries(val as Record<string, unknown>).forEach(([k, v]) => {
        if (v !== undefined) {
          out[k] = stripUndefinedDeep(v);
        }
      });
      return out as T;
    }
    return val;
  };

  const sanitizePublishedPersonal = (raw?: PublishedPersonal): PublishedPersonal => {
    const clean: PublishedPersonal = {};
    if (raw?.dob && (typeof raw.dob.en === 'string' || typeof raw.dob.bn === 'string')) {
      clean.dob = {
        en: String(raw.dob.en || '').slice(0, 120),
        bn: String(raw.dob.bn || '').slice(0, 120),
      };
    }
    if (raw?.village && (typeof raw.village.en === 'string' || typeof raw.village.bn === 'string')) {
      clean.village = {
        en: String(raw.village.en || '').slice(0, 300),
        bn: String(raw.village.bn || '').slice(0, 300),
      };
    }
    if (
      raw?.fatherName &&
      (typeof raw.fatherName.en === 'string' || typeof raw.fatherName.bn === 'string')
    ) {
      clean.fatherName = {
        en: String(raw.fatherName.en || '').slice(0, 160),
        bn: String(raw.fatherName.bn || '').slice(0, 160),
      };
    }
    if (
      raw?.motherName &&
      (typeof raw.motherName.en === 'string' || typeof raw.motherName.bn === 'string')
    ) {
      clean.motherName = {
        en: String(raw.motherName.en || '').slice(0, 160),
        bn: String(raw.motherName.bn || '').slice(0, 160),
      };
    }
    return clean;
  };

  const persistSiteContent = async (nextContent: SiteContent) => {
    setSaving(true);
    setSaveState('idle');
    setSaveErrorDetail('');
    const path = 'site_content/main';
    try {
      const cleanBrand = {
        en: String(nextContent.brand?.en || '').slice(0, 80),
        bn: String(nextContent.brand?.bn || '').slice(0, 80),
      };
      const cleanSocials = (Array.isArray(nextContent.socials) ? nextContent.socials : []).slice(0, 12);
      const cleanPublished = sanitizePublishedPersonal(nextContent.publishedPersonal);

      const cleanBase: SiteContent = {
        version: 1,
        brand: cleanBrand,
        hero: stripUndefinedDeep(nextContent.hero),
        notes: stripUndefinedDeep(nextContent.notes),
        about: stripUndefinedDeep(nextContent.about),
        whatIDo: stripUndefinedDeep(nextContent.whatIDo),
        journey: stripUndefinedDeep(nextContent.journey),
        hobbies: stripUndefinedDeep(nextContent.hobbies),
        gallery: stripUndefinedDeep(nextContent.gallery),
        connect: stripUndefinedDeep(nextContent.connect),
        contact: stripUndefinedDeep(nextContent.contact),
        socials: stripUndefinedDeep(cleanSocials),
        footer: stripUndefinedDeep(nextContent.footer),
        publishedPersonal: cleanPublished,
      };

      await setDoc(doc(db, 'site_content', 'main'), {
        ...cleanBase,
        updatedAt: serverTimestamp(),
      });
      setDraft(cleanBase);
      setDirty(false);
      setSaveState('saved');
    } catch (err) {
      console.error(
        'Firestore Error: ',
        JSON.stringify(buildFirestoreErrorInfo(err, OperationType.WRITE, path))
      );
      setSaveState('error');
      setSaveErrorDetail(formatFirestoreErrorMessage(err, lang));
    } finally {
      setSaving(false);
    }
  };

  // Auth loading
  if (!authReady) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center p-6">
        <p className="text-sm text-[#6e798c] dark:text-slate-400">{t.auth.checkingAuth}</p>
      </main>
    );
  }

  // Gate 1: Not signed in
  if (!user) {
    const standaloneAdminUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}#/admin`
        : '#/admin';

    return (
      <main className="min-h-[72vh] flex items-center justify-center p-4 sm:p-6">
        <div className="card-depth max-w-md w-full rounded-[32px] bg-white dark:bg-[#121f36] p-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center bg-[#fdece2] text-[#e7763e] dark:bg-[#f3c26b]/15 dark:text-[#f3c26b] shadow-inner">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h1 className="font-serif-display text-2xl font-bold text-[#152238] dark:text-[#f6f3ed]">
              {t.auth.adminGateTitle}
            </h1>
            <p className="text-sm text-[#4a5568] dark:text-slate-300">{t.auth.adminGateDesc}</p>
          </div>

          {authError && (
            <div className="text-xs leading-relaxed text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-500/12 border border-rose-200/80 dark:border-rose-400/20 p-3.5 rounded-2xl text-left">
              {authError}
            </div>
          )}

          <div className="space-y-2.5">
            <button
              type="button"
              disabled={authBusy}
              onClick={() => void signInWithGoogle()}
              className="btn-depth btn-depth-terracotta w-full h-12 rounded-full inline-flex items-center justify-center gap-2.5 text-sm font-semibold cursor-pointer disabled:opacity-60"
            >
              <LogIn className="w-4 h-4" />
              <span>{t.auth.signInGoogle}</span>
            </button>

            {isEmbeddedIframe ? (
              <a
                href={standaloneAdminUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-depth btn-depth-sky w-full h-11 rounded-full inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold"
              >
                <ExternalLink className="w-4 h-4" />
                <span>
                  {lang === 'bn'
                    ? 'নতুন ট্যাবে খুলে সাইন ইন করুন'
                    : 'Open in New Tab to Sign In'}
                </span>
              </a>
            ) : (
              <button
                type="button"
                disabled={authBusy}
                onClick={() => void signInWithGoogleRedirect()}
                className="btn-depth btn-depth-emerald w-full h-11 rounded-full inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold cursor-pointer disabled:opacity-60"
              >
                <LogIn className="w-4 h-4" />
                <span>
                  {lang === 'bn'
                    ? 'পপ-আপ ছাড়াই সাইন ইন (Redirect)'
                    : 'Sign in without Popup (Full Page)'}
                </span>
              </button>
            )}
          </div>
        </div>
      </main>
    );
  }

  // Gate 2: Signed in but NOT niloynandi1243@gmail.com
  if (!isAdmin) {
    return (
      <main className="min-h-[72vh] flex items-center justify-center p-4 sm:p-6">
        <div className="max-w-md w-full rounded-[32px] bg-white dark:bg-[#121f36] border border-[var(--border-hairline)] shadow-[var(--shadow-soft)] p-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h1 className="font-serif-display text-2xl font-bold text-[#152238] dark:text-[#f6f3ed]">
              {t.auth.accessDeniedTitle}
            </h1>
            <p className="text-sm text-[#4a5568] dark:text-slate-300">{t.auth.accessDeniedDesc}</p>
            <p className="text-xs text-[#6e798c] dark:text-slate-400 pt-1">
              {t.auth.signedInAs}: <strong>{user.email}</strong>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex-1 h-11 rounded-full border border-[var(--border-hairline)] text-sm font-medium cursor-pointer"
            >
              {t.admin.backToSite}
            </button>
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="flex-1 h-11 rounded-full inline-flex items-center justify-center gap-2 text-sm font-semibold bg-[#152238] text-white dark:bg-[#f3c26b] dark:text-[#0b1424] cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{t.auth.signOut}</span>
            </button>
          </div>
        </div>
      </main>
    );
  }

  const tabItems: Array<{ key: AdminTab; label: string; activeBtn: string }> = [
    { key: 'general', label: t.admin.tabs.general, activeBtn: 'btn-depth-terracotta' },
    { key: 'about', label: t.admin.tabs.about, activeBtn: 'btn-depth-terracotta' },
    { key: 'whatIDo', label: t.admin.tabs.whatIDo, activeBtn: 'btn-depth-sky' },
    { key: 'journey', label: t.admin.tabs.journey, activeBtn: 'btn-depth-emerald' },
    { key: 'hobbies', label: t.admin.tabs.hobbies, activeBtn: 'btn-depth-blush' },
    { key: 'gallery', label: t.admin.tabs.gallery, activeBtn: 'btn-depth-amber' },
    { key: 'connect', label: t.admin.tabs.connect, activeBtn: 'btn-depth-indigo' },
    { key: 'media', label: t.admin.tabs.media, activeBtn: 'btn-depth-amber' },
    { key: 'privacy', label: t.admin.tabs.privacy, activeBtn: 'btn-depth-blush' },
    { key: 'messages', label: t.admin.tabs.messages, activeBtn: 'btn-depth-indigo' },
  ];

  const showGlobalSaveBar =
    activeTab !== 'media' && activeTab !== 'privacy' && activeTab !== 'messages';

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 min-h-[80vh] space-y-6">
      {/* Top Admin Header */}
      <div className="card-depth rounded-[28px] bg-white dark:bg-[#121f36] p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#196640] dark:text-emerald-300">
            <ShieldCheck className="w-4 h-4" />
            <span>{user.email}</span>
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#152238] dark:text-[#f6f3ed]">
            {t.admin.title}
          </h1>
          <p className="text-sm text-[#4a5568] dark:text-slate-300">{t.admin.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="btn-depth btn-depth-slate inline-flex items-center gap-1.5 h-10 px-4 rounded-full text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.admin.backToSite}</span>
          </button>

          {showGlobalSaveBar && (
            <>
              <button
                type="button"
                onClick={() => {
                  setDraft({
                    ...DEFAULT_SITE_CONTENT,
                    publishedPersonal: draft.publishedPersonal,
                  });
                  setDirty(true);
                  setSaveState('idle');
                }}
                className="btn-depth btn-depth-amber inline-flex items-center gap-1.5 h-10 px-4 rounded-full text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'ডিফল্ট লেখা লোড করুন' : 'Load Default Copy'}</span>
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void persistSiteContent(draft)}
                className="btn-depth btn-depth-emerald inline-flex items-center gap-2 h-10 px-5 rounded-full text-xs sm:text-sm font-semibold cursor-pointer disabled:opacity-60"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? t.admin.saving : t.admin.saveAll}</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => void signOutUser()}
            className="btn-depth btn-depth-blush inline-flex items-center gap-1.5 h-10 px-4 rounded-full text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>{t.auth.signOut}</span>
          </button>
        </div>
      </div>

      {/* Save Status Banner */}
      {(dirty || saveState !== 'idle') && (
        <div className="card-depth flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-white dark:bg-[#121f36] text-xs sm:text-sm">
          {saveState === 'saved' && (
            <span className="inline-flex items-center gap-1.5 font-medium text-[#196640] dark:text-emerald-300">
              <CheckCircle2 className="w-4 h-4" />
              <span>{t.admin.savedSuccess}</span>
            </span>
          )}
          {saveState === 'error' && (
            <span className="font-medium text-rose-600 dark:text-rose-400">
              {saveErrorDetail || t.admin.saveError}
            </span>
          )}
          {dirty && saveState === 'idle' && (
            <span className="font-medium text-[#d9622a] dark:text-[#f3c26b]">
              {t.admin.unsavedChanges}
            </span>
          )}
          {showGlobalSaveBar && dirty && (
            <button
              type="button"
              disabled={saving}
              onClick={() => void persistSiteContent(draft)}
              className="btn-depth btn-depth-emerald inline-flex items-center gap-1.5 h-8 px-4 rounded-full text-xs font-semibold cursor-pointer disabled:opacity-60"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? t.admin.saving : t.admin.saveAll}</span>
            </button>
          )}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabItems.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`btn-depth px-4 py-2 rounded-full text-xs sm:text-sm font-semibold cursor-pointer ${
              activeTab === tab.key ? tab.activeBtn : 'btn-depth-slate'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Active Tab Content */}
      <div className="card-depth-soft rounded-[28px] bg-white dark:bg-[#121f36] p-5 sm:p-8">
        {/* TAB 1: GENERAL / HERO / NOTES */}
        {activeTab === 'general' && (
          <div className="space-y-8">
            <section className="space-y-4">
              <h2 className="font-serif-display text-xl font-bold">{t.admin.general.brandHeading}</h2>
              <BiInput
                label={t.admin.general.brandHeading}
                value={draft.brand}
                maxLength={80}
                onChange={(brand) => updateDraft((d) => ({ ...d, brand }))}
              />
            </section>

            <section className="space-y-4 pt-6 border-t border-[var(--border-hairline)]">
              <h2 className="font-serif-display text-xl font-bold">{t.admin.general.heroHeading}</h2>
              <PhotoSelector
                value={draft.hero.photoId}
                onChange={(photoId) =>
                  updateDraft((d) => ({ ...d, hero: { ...d.hero, photoId } }))
                }
              />
              <BiInput
                label={t.admin.general.greeting}
                value={draft.hero.greeting}
                maxLength={80}
                onChange={(greeting) =>
                  updateDraft((d) => ({ ...d, hero: { ...d.hero, greeting } }))
                }
              />
              <BiInput
                label={t.admin.general.fullName}
                value={draft.hero.name}
                maxLength={120}
                onChange={(name) => updateDraft((d) => ({ ...d, hero: { ...d.hero, name } }))}
              />
              <BiInput
                label={t.admin.general.headlinePrefix}
                value={draft.hero.headlinePrefix}
                maxLength={160}
                onChange={(headlinePrefix) =>
                  updateDraft((d) => ({ ...d, hero: { ...d.hero, headlinePrefix } }))
                }
              />
              <BiInput
                label={t.admin.general.headlineAccent}
                value={draft.hero.headlineAccent}
                maxLength={120}
                onChange={(headlineAccent) =>
                  updateDraft((d) => ({ ...d, hero: { ...d.hero, headlineAccent } }))
                }
              />
              <BiInput
                label={t.admin.general.headlineSuffix}
                value={draft.hero.headlineSuffix}
                maxLength={120}
                onChange={(headlineSuffix) =>
                  updateDraft((d) => ({ ...d, hero: { ...d.hero, headlineSuffix } }))
                }
              />
              <BiInput
                label={t.admin.general.bio}
                value={draft.hero.bio}
                multiline
                maxLength={600}
                onChange={(bio) => updateDraft((d) => ({ ...d, hero: { ...d.hero, bio } }))}
              />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <BiInput
                  label={t.admin.general.ctaPrimary}
                  value={draft.hero.ctaPrimary}
                  maxLength={60}
                  onChange={(ctaPrimary) =>
                    updateDraft((d) => ({ ...d, hero: { ...d.hero, ctaPrimary } }))
                  }
                />
                <BiInput
                  label={t.admin.general.ctaSecondary}
                  value={draft.hero.ctaSecondary}
                  maxLength={60}
                  onChange={(ctaSecondary) =>
                    updateDraft((d) => ({ ...d, hero: { ...d.hero, ctaSecondary } }))
                  }
                />
              </div>
            </section>

            {/* Portrait Badges */}
            <section className="space-y-4 pt-6 border-t border-[var(--border-hairline)]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif-display text-xl font-bold">{t.admin.general.badgesTitle}</h2>
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((d) => ({
                      ...d,
                      hero: { ...d.hero, showBadges: !d.hero.showBadges },
                    }))
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                    draft.hero.showBadges
                      ? 'bg-[#e5f3eb] text-[#1f5c3d] dark:bg-emerald-400/15 dark:text-emerald-300'
                      : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                  }`}
                >
                  {draft.hero.showBadges ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{t.admin.general.showBadges}</span>
                </button>
              </div>
              <BiInput
                label={t.admin.general.badge1Title}
                value={draft.hero.badgeExperienceTitle}
                maxLength={60}
                onChange={(badgeExperienceTitle) =>
                  updateDraft((d) => ({ ...d, hero: { ...d.hero, badgeExperienceTitle } }))
                }
              />
              <BiInput
                label={t.admin.general.badge1Sub}
                value={draft.hero.badgeExperienceSub}
                maxLength={80}
                onChange={(badgeExperienceSub) =>
                  updateDraft((d) => ({ ...d, hero: { ...d.hero, badgeExperienceSub } }))
                }
              />
              <BiInput
                label={t.admin.general.badge2Title}
                value={draft.hero.badgeYearTitle}
                maxLength={60}
                onChange={(badgeYearTitle) =>
                  updateDraft((d) => ({ ...d, hero: { ...d.hero, badgeYearTitle } }))
                }
              />
              <BiInput
                label={t.admin.general.badge2Sub}
                value={draft.hero.badgeYearSub}
                maxLength={80}
                onChange={(badgeYearSub) =>
                  updateDraft((d) => ({ ...d, hero: { ...d.hero, badgeYearSub } }))
                }
              />
            </section>

            {/* Handwritten Notes */}
            <section className="space-y-4 pt-6 border-t border-[var(--border-hairline)]">
              <h2 className="font-serif-display text-xl font-bold">{t.admin.general.notesHeading}</h2>
              <div className="rounded-2xl p-4 bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold">{t.admin.general.note1}</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((d) => ({
                        ...d,
                        notes: { ...d.notes, showNote1: !d.notes.showNote1 },
                      }))
                    }
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-white dark:bg-[#121f36] border border-[var(--border-hairline)] cursor-pointer"
                  >
                    {draft.notes.showNote1 ? t.admin.common.visible : t.admin.common.hidden}
                  </button>
                </div>
                <BiInput
                  label={t.admin.general.note1}
                  value={draft.notes.note1}
                  maxLength={100}
                  onChange={(note1) => updateDraft((d) => ({ ...d, notes: { ...d.notes, note1 } }))}
                />
              </div>

              <div className="rounded-2xl p-4 bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold">{t.admin.general.note2}</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((d) => ({
                        ...d,
                        notes: { ...d.notes, showNote2: !d.notes.showNote2 },
                      }))
                    }
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-white dark:bg-[#121f36] border border-[var(--border-hairline)] cursor-pointer"
                  >
                    {draft.notes.showNote2 ? t.admin.common.visible : t.admin.common.hidden}
                  </button>
                </div>
                <BiInput
                  label={t.admin.general.note2}
                  value={draft.notes.note2}
                  maxLength={100}
                  onChange={(note2) => updateDraft((d) => ({ ...d, notes: { ...d.notes, note2 } }))}
                />
              </div>
            </section>

            {/* Footer */}
            <section className="space-y-4 pt-6 border-t border-[var(--border-hairline)]">
              <h2 className="font-serif-display text-xl font-bold">{t.admin.general.footerHeading}</h2>
              <BiInput
                label={t.admin.general.footerMotto}
                value={draft.footer.motto}
                maxLength={160}
                onChange={(motto) => updateDraft((d) => ({ ...d, footer: { ...d.footer, motto } }))}
              />
              <BiInput
                label={t.admin.general.footerCopyright}
                value={draft.footer.copyright}
                maxLength={160}
                onChange={(copyright) =>
                  updateDraft((d) => ({ ...d, footer: { ...d.footer, copyright } }))
                }
              />
            </section>
          </div>
        )}

        {/* TAB 2: ABOUT & FACTS */}
        {activeTab === 'about' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-serif-display text-xl font-bold">{t.admin.tabs.about}</h2>
              <button
                type="button"
                onClick={() =>
                  updateDraft((d) => ({ ...d, about: { ...d.about, visible: !d.about.visible } }))
                }
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] cursor-pointer"
              >
                {draft.about.visible ? t.admin.common.visible : t.admin.common.hidden}
              </button>
            </div>

            <PhotoSelector
              value={draft.about.photoId}
              onChange={(photoId) =>
                updateDraft((d) => ({ ...d, about: { ...d.about, photoId } }))
              }
            />
            <BiInput
              label={t.admin.common.kicker}
              value={draft.about.kicker}
              onChange={(kicker) => updateDraft((d) => ({ ...d, about: { ...d.about, kicker } }))}
            />
            <BiInput
              label={t.admin.common.heading}
              value={draft.about.heading}
              onChange={(heading) => updateDraft((d) => ({ ...d, about: { ...d.about, heading } }))}
            />
            <BiInput
              label={t.admin.aboutSection.bio}
              value={draft.about.bio}
              multiline
              maxLength={800}
              onChange={(bio) => updateDraft((d) => ({ ...d, about: { ...d.about, bio } }))}
            />
            <BiInput
              label={t.admin.aboutSection.goalLabel}
              value={draft.about.goalLabel}
              onChange={(goalLabel) =>
                updateDraft((d) => ({ ...d, about: { ...d.about, goalLabel } }))
              }
            />
            <BiInput
              label={t.admin.aboutSection.goal}
              value={draft.about.goal}
              multiline
              maxLength={600}
              onChange={(goal) => updateDraft((d) => ({ ...d, about: { ...d.about, goal } }))}
            />
            <BiInput
              label={lang === 'bn' ? 'পাবলিক ঠিকানা' : 'Public Address'}
              value={draft.about.publicAddress ?? { en: '', bn: '' }}
              maxLength={200}
              onChange={(publicAddress) =>
                updateDraft((d) => ({ ...d, about: { ...d.about, publicAddress } }))
              }
            />
            <BiInput
              label={lang === 'bn' ? 'ভাইবোন' : 'Siblings'}
              value={draft.about.siblings ?? { en: '', bn: '' }}
              maxLength={200}
              onChange={(siblings) =>
                updateDraft((d) => ({ ...d, about: { ...d.about, siblings } }))
              }
            />
            <BiInput
              label={lang === 'bn' ? 'মূল্যবোধ' : 'Values'}
              value={draft.about.values ?? { en: '', bn: '' }}
              maxLength={240}
              onChange={(values) =>
                updateDraft((d) => ({ ...d, about: { ...d.about, values } }))
              }
            />

            <div className="pt-4 border-t border-[var(--border-hairline)] space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif-display text-lg font-bold">{t.admin.aboutSection.factsTitle}</h3>
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((d) => ({
                      ...d,
                      about: {
                        ...d.about,
                        facts: [
                          ...d.about.facts,
                          {
                            id: `fact_${Date.now()}`,
                            value: { en: 'New Fact', bn: 'নতুন তথ্য' },
                            label: { en: 'Details', bn: 'বিবরণ' },
                            icon: 'award',
                            tone: 'mint',
                            visible: true,
                          },
                        ],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-xs font-semibold bg-[#152238] text-white dark:bg-[#f3c26b] dark:text-[#0b1424] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.admin.common.addItem}</span>
                </button>
              </div>

              {draft.about.facts.map((fact, idx) => (
                <div
                  key={fact.id}
                  className="rounded-2xl p-4 bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#6e798c]">#{idx + 1}</span>
                    <ItemToolbar
                      index={idx}
                      total={draft.about.facts.length}
                      visible={fact.visible}
                      onMoveUp={() =>
                        updateDraft((d) => ({
                          ...d,
                          about: { ...d.about, facts: moveArrayItem(d.about.facts, idx, idx - 1) },
                        }))
                      }
                      onMoveDown={() =>
                        updateDraft((d) => ({
                          ...d,
                          about: { ...d.about, facts: moveArrayItem(d.about.facts, idx, idx + 1) },
                        }))
                      }
                      onToggleVisible={() =>
                        updateDraft((d) => ({
                          ...d,
                          about: {
                            ...d.about,
                            facts: d.about.facts.map((f, i) =>
                              i === idx ? { ...f, visible: !f.visible } : f
                            ),
                          },
                        }))
                      }
                      onDelete={() =>
                        updateDraft((d) => ({
                          ...d,
                          about: { ...d.about, facts: d.about.facts.filter((_, i) => i !== idx) },
                        }))
                      }
                    />
                  </div>
                  <BiInput
                    label={t.admin.aboutSection.factValue}
                    value={fact.value}
                    onChange={(value) =>
                      updateDraft((d) => ({
                        ...d,
                        about: {
                          ...d.about,
                          facts: d.about.facts.map((f, i) => (i === idx ? { ...f, value } : f)),
                        },
                      }))
                    }
                  />
                  <BiInput
                    label={t.admin.aboutSection.factLabel}
                    value={fact.label}
                    onChange={(label) =>
                      updateDraft((d) => ({
                        ...d,
                        about: {
                          ...d.about,
                          facts: d.about.facts.map((f, i) => (i === idx ? { ...f, label } : f)),
                        },
                      }))
                    }
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <ToneSelector
                      value={fact.tone}
                      onChange={(tone) =>
                        updateDraft((d) => ({
                          ...d,
                          about: {
                            ...d.about,
                            facts: d.about.facts.map((f, i) => (i === idx ? { ...f, tone } : f)),
                          },
                        }))
                      }
                    />
                    <IconSelector
                      value={fact.icon}
                      onChange={(icon) =>
                        updateDraft((d) => ({
                          ...d,
                          about: {
                            ...d.about,
                            facts: d.about.facts.map((f, i) => (i === idx ? { ...f, icon } : f)),
                          },
                        }))
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: WHAT I DO */}
        {activeTab === 'whatIDo' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-display text-xl font-bold">{t.admin.tabs.whatIDo}</h2>
              <button
                type="button"
                onClick={() =>
                  updateDraft((d) => ({
                    ...d,
                    whatIDo: { ...d.whatIDo, visible: !d.whatIDo.visible },
                  }))
                }
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] cursor-pointer"
              >
                {draft.whatIDo.visible ? t.admin.common.visible : t.admin.common.hidden}
              </button>
            </div>

            <BiInput
              label={t.admin.common.kicker}
              value={draft.whatIDo.kicker}
              onChange={(kicker) => updateDraft((d) => ({ ...d, whatIDo: { ...d.whatIDo, kicker } }))}
            />
            <BiInput
              label={t.admin.common.heading}
              value={draft.whatIDo.heading}
              onChange={(heading) =>
                updateDraft((d) => ({ ...d, whatIDo: { ...d.whatIDo, heading } }))
              }
            />

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  updateDraft((d) => ({
                    ...d,
                    whatIDo: {
                      ...d.whatIDo,
                      items: [
                        ...d.whatIDo.items,
                        {
                          id: `do_${Date.now()}`,
                          title: { en: 'New Focus Card', bn: 'নতুন কার্ড' },
                          description: { en: 'Description', bn: 'বিবরণ' },
                          icon: 'stethoscope',
                          tone: 'peach',
                          visible: true,
                        },
                      ],
                    },
                  }))
                }
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-xs font-semibold bg-[#152238] text-white dark:bg-[#f3c26b] dark:text-[#0b1424] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.admin.common.addItem}</span>
              </button>
            </div>

            {draft.whatIDo.items.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-2xl p-4 bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#6e798c]">#{idx + 1}</span>
                  <ItemToolbar
                    index={idx}
                    total={draft.whatIDo.items.length}
                    visible={item.visible}
                    onMoveUp={() =>
                      updateDraft((d) => ({
                        ...d,
                        whatIDo: { ...d.whatIDo, items: moveArrayItem(d.whatIDo.items, idx, idx - 1) },
                      }))
                    }
                    onMoveDown={() =>
                      updateDraft((d) => ({
                        ...d,
                        whatIDo: { ...d.whatIDo, items: moveArrayItem(d.whatIDo.items, idx, idx + 1) },
                      }))
                    }
                    onToggleVisible={() =>
                      updateDraft((d) => ({
                        ...d,
                        whatIDo: {
                          ...d.whatIDo,
                          items: d.whatIDo.items.map((it, i) =>
                            i === idx ? { ...it, visible: !it.visible } : it
                          ),
                        },
                      }))
                    }
                    onDelete={() =>
                      updateDraft((d) => ({
                        ...d,
                        whatIDo: {
                          ...d.whatIDo,
                          items: d.whatIDo.items.filter((_, i) => i !== idx),
                        },
                      }))
                    }
                  />
                </div>
                <BiInput
                  label={t.admin.common.title}
                  value={item.title}
                  onChange={(title) =>
                    updateDraft((d) => ({
                      ...d,
                      whatIDo: {
                        ...d.whatIDo,
                        items: d.whatIDo.items.map((it, i) => (i === idx ? { ...it, title } : it)),
                      },
                    }))
                  }
                />
                <BiInput
                  label={t.admin.common.description}
                  value={item.description}
                  multiline
                  onChange={(description) =>
                    updateDraft((d) => ({
                      ...d,
                      whatIDo: {
                        ...d.whatIDo,
                        items: d.whatIDo.items.map((it, i) =>
                          i === idx ? { ...it, description } : it
                        ),
                      },
                    }))
                  }
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <ToneSelector
                    value={item.tone}
                    onChange={(tone) =>
                      updateDraft((d) => ({
                        ...d,
                        whatIDo: {
                          ...d.whatIDo,
                          items: d.whatIDo.items.map((it, i) => (i === idx ? { ...it, tone } : it)),
                        },
                      }))
                    }
                  />
                  <IconSelector
                    value={item.icon}
                    onChange={(icon) =>
                      updateDraft((d) => ({
                        ...d,
                        whatIDo: {
                          ...d.whatIDo,
                          items: d.whatIDo.items.map((it, i) => (i === idx ? { ...it, icon } : it)),
                        },
                      }))
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: MY JOURNEY */}
        {activeTab === 'journey' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-display text-xl font-bold">{t.admin.tabs.journey}</h2>
              <button
                type="button"
                onClick={() =>
                  updateDraft((d) => ({
                    ...d,
                    journey: { ...d.journey, visible: !d.journey.visible },
                  }))
                }
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] cursor-pointer"
              >
                {draft.journey.visible ? t.admin.common.visible : t.admin.common.hidden}
              </button>
            </div>

            <BiInput
              label={t.admin.common.kicker}
              value={draft.journey.kicker}
              onChange={(kicker) => updateDraft((d) => ({ ...d, journey: { ...d.journey, kicker } }))}
            />
            <BiInput
              label={t.admin.common.heading}
              value={draft.journey.heading}
              onChange={(heading) =>
                updateDraft((d) => ({ ...d, journey: { ...d.journey, heading } }))
              }
            />

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  updateDraft((d) => ({
                    ...d,
                    journey: {
                      ...d.journey,
                      items: [
                        ...d.journey.items,
                        {
                          id: `journey_${Date.now()}`,
                          title: { en: 'Institution Name', bn: 'প্রতিষ্ঠানের নাম' },
                          subtitle: { en: 'Program / GPA', bn: 'বিভাগ / জিপিএ' },
                          period: { en: 'Year', bn: 'সময়কাল' },
                          description: { en: 'Milestone description', bn: 'বিস্তারিত বিবরণ' },
                          tag: { en: 'Education', bn: 'শিক্ষা' },
                          photoId: '',
                          tone: 'mint',
                          fallbackArt: 'gau',
                          visible: true,
                        },
                      ],
                    },
                  }))
                }
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-xs font-semibold bg-[#152238] text-white dark:bg-[#f3c26b] dark:text-[#0b1424] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.admin.common.addItem}</span>
              </button>
            </div>

            {draft.journey.items.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-2xl p-4 bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#6e798c]">#{idx + 1}</span>
                  <ItemToolbar
                    index={idx}
                    total={draft.journey.items.length}
                    visible={item.visible}
                    onMoveUp={() =>
                      updateDraft((d) => ({
                        ...d,
                        journey: {
                          ...d.journey,
                          items: moveArrayItem(d.journey.items, idx, idx - 1),
                        },
                      }))
                    }
                    onMoveDown={() =>
                      updateDraft((d) => ({
                        ...d,
                        journey: {
                          ...d.journey,
                          items: moveArrayItem(d.journey.items, idx, idx + 1),
                        },
                      }))
                    }
                    onToggleVisible={() =>
                      updateDraft((d) => ({
                        ...d,
                        journey: {
                          ...d.journey,
                          items: d.journey.items.map((it, i) =>
                            i === idx ? { ...it, visible: !it.visible } : it
                          ),
                        },
                      }))
                    }
                    onDelete={() =>
                      updateDraft((d) => ({
                        ...d,
                        journey: {
                          ...d.journey,
                          items: d.journey.items.filter((_, i) => i !== idx),
                        },
                      }))
                    }
                  />
                </div>
                <PhotoSelector
                  value={item.photoId}
                  onChange={(photoId) =>
                    updateDraft((d) => ({
                      ...d,
                      journey: {
                        ...d.journey,
                        items: d.journey.items.map((it, i) => (i === idx ? { ...it, photoId } : it)),
                      },
                    }))
                  }
                />
                <BiInput
                  label={t.admin.journeySection.institution}
                  value={item.title}
                  onChange={(title) =>
                    updateDraft((d) => ({
                      ...d,
                      journey: {
                        ...d.journey,
                        items: d.journey.items.map((it, i) => (i === idx ? { ...it, title } : it)),
                      },
                    }))
                  }
                />
                <BiInput
                  label={t.admin.journeySection.degree}
                  value={item.subtitle}
                  onChange={(subtitle) =>
                    updateDraft((d) => ({
                      ...d,
                      journey: {
                        ...d.journey,
                        items: d.journey.items.map((it, i) =>
                          i === idx ? { ...it, subtitle } : it
                        ),
                      },
                    }))
                  }
                />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  <BiInput
                    label={t.admin.journeySection.tag}
                    value={item.tag}
                    onChange={(tag) =>
                      updateDraft((d) => ({
                        ...d,
                        journey: {
                          ...d.journey,
                          items: d.journey.items.map((it, i) => (i === idx ? { ...it, tag } : it)),
                        },
                      }))
                    }
                  />
                  <BiInput
                    label={t.admin.journeySection.period}
                    value={item.period}
                    onChange={(period) =>
                      updateDraft((d) => ({
                        ...d,
                        journey: {
                          ...d.journey,
                          items: d.journey.items.map((it, i) =>
                            i === idx ? { ...it, period } : it
                          ),
                        },
                      }))
                    }
                  />
                </div>
                <BiInput
                  label={t.admin.common.description}
                  value={item.description}
                  multiline
                  onChange={(description) =>
                    updateDraft((d) => ({
                      ...d,
                      journey: {
                        ...d.journey,
                        items: d.journey.items.map((it, i) =>
                          i === idx ? { ...it, description } : it
                        ),
                      },
                    }))
                  }
                />
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: HOBBIES */}
        {activeTab === 'hobbies' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-display text-xl font-bold">{t.admin.tabs.hobbies}</h2>
              <button
                type="button"
                onClick={() =>
                  updateDraft((d) => ({
                    ...d,
                    hobbies: { ...d.hobbies, visible: !d.hobbies.visible },
                  }))
                }
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] cursor-pointer"
              >
                {draft.hobbies.visible ? t.admin.common.visible : t.admin.common.hidden}
              </button>
            </div>

            <BiInput
              label={t.admin.common.kicker}
              value={draft.hobbies.kicker}
              onChange={(kicker) => updateDraft((d) => ({ ...d, hobbies: { ...d.hobbies, kicker } }))}
            />
            <BiInput
              label={t.admin.common.heading}
              value={draft.hobbies.heading}
              onChange={(heading) =>
                updateDraft((d) => ({ ...d, hobbies: { ...d.hobbies, heading } }))
              }
            />

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  updateDraft((d) => ({
                    ...d,
                    hobbies: {
                      ...d.hobbies,
                      items: [
                        ...d.hobbies.items,
                        {
                          id: `hobby_${Date.now()}`,
                          title: { en: 'New Hobby', bn: 'নতুন শখ' },
                          description: { en: 'About this hobby', bn: 'এই শখ সম্পর্কে' },
                          icon: 'pawPrint',
                          tone: 'mint',
                          photoId: '',
                          visible: true,
                        },
                      ],
                    },
                  }))
                }
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-xs font-semibold bg-[#152238] text-white dark:bg-[#f3c26b] dark:text-[#0b1424] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.admin.common.addItem}</span>
              </button>
            </div>

            {draft.hobbies.items.map((hobby, idx) => (
              <div
                key={hobby.id}
                className="rounded-2xl p-4 bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#6e798c]">#{idx + 1}</span>
                  <ItemToolbar
                    index={idx}
                    total={draft.hobbies.items.length}
                    visible={hobby.visible}
                    onMoveUp={() =>
                      updateDraft((d) => ({
                        ...d,
                        hobbies: {
                          ...d.hobbies,
                          items: moveArrayItem(d.hobbies.items, idx, idx - 1),
                        },
                      }))
                    }
                    onMoveDown={() =>
                      updateDraft((d) => ({
                        ...d,
                        hobbies: {
                          ...d.hobbies,
                          items: moveArrayItem(d.hobbies.items, idx, idx + 1),
                        },
                      }))
                    }
                    onToggleVisible={() =>
                      updateDraft((d) => ({
                        ...d,
                        hobbies: {
                          ...d.hobbies,
                          items: d.hobbies.items.map((h, i) =>
                            i === idx ? { ...h, visible: !h.visible } : h
                          ),
                        },
                      }))
                    }
                    onDelete={() =>
                      updateDraft((d) => ({
                        ...d,
                        hobbies: {
                          ...d.hobbies,
                          items: d.hobbies.items.filter((_, i) => i !== idx),
                        },
                      }))
                    }
                  />
                </div>
                <PhotoSelector
                  value={hobby.photoId}
                  onChange={(photoId) =>
                    updateDraft((d) => ({
                      ...d,
                      hobbies: {
                        ...d.hobbies,
                        items: d.hobbies.items.map((h, i) => (i === idx ? { ...h, photoId } : h)),
                      },
                    }))
                  }
                />
                <BiInput
                  label={t.admin.common.title}
                  value={hobby.title}
                  onChange={(title) =>
                    updateDraft((d) => ({
                      ...d,
                      hobbies: {
                        ...d.hobbies,
                        items: d.hobbies.items.map((h, i) => (i === idx ? { ...h, title } : h)),
                      },
                    }))
                  }
                />
                <BiInput
                  label={t.admin.common.description}
                  value={hobby.description}
                  multiline
                  onChange={(description) =>
                    updateDraft((d) => ({
                      ...d,
                      hobbies: {
                        ...d.hobbies,
                        items: d.hobbies.items.map((h, i) =>
                          i === idx ? { ...h, description } : h
                        ),
                      },
                    }))
                  }
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <ToneSelector
                    value={hobby.tone}
                    onChange={(tone) =>
                      updateDraft((d) => ({
                        ...d,
                        hobbies: {
                          ...d.hobbies,
                          items: d.hobbies.items.map((h, i) => (i === idx ? { ...h, tone } : h)),
                        },
                      }))
                    }
                  />
                  <IconSelector
                    value={hobby.icon}
                    onChange={(icon) =>
                      updateDraft((d) => ({
                        ...d,
                        hobbies: {
                          ...d.hobbies,
                          items: d.hobbies.items.map((h, i) => (i === idx ? { ...h, icon } : h)),
                        },
                      }))
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 6: GALLERY */}
        {activeTab === 'gallery' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-display text-xl font-bold">{t.admin.tabs.gallery}</h2>
              <button
                type="button"
                onClick={() =>
                  updateDraft((d) => ({
                    ...d,
                    gallery: {
                      ...d.gallery,
                      items: [
                        ...d.gallery.items,
                        {
                          id: `gal_${Date.now()}`,
                          title: { en: 'Campus Moment', bn: 'ক্যাম্পাসের মুহূর্ত' },
                          caption: { en: 'Caption', bn: 'ক্যাপশন' },
                          category: { en: 'Campus', bn: 'ক্যাম্পাস' },
                          photoId: '',
                          visible: true,
                        },
                      ],
                    },
                  }))
                }
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-xs font-semibold bg-[#152238] text-white dark:bg-[#f3c26b] dark:text-[#0b1424] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.admin.common.addItem}</span>
              </button>
            </div>

            <BiInput
              label={t.admin.common.kicker}
              value={draft.gallery.kicker}
              onChange={(kicker) => updateDraft((d) => ({ ...d, gallery: { ...d.gallery, kicker } }))}
            />
            <BiInput
              label={t.admin.common.heading}
              value={draft.gallery.heading}
              onChange={(heading) =>
                updateDraft((d) => ({ ...d, gallery: { ...d.gallery, heading } }))
              }
            />
            <BiInput
              label={t.admin.common.subtitle}
              value={draft.gallery.subtitle}
              onChange={(subtitle) =>
                updateDraft((d) => ({ ...d, gallery: { ...d.gallery, subtitle } }))
              }
            />

            {draft.gallery.items.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-2xl p-4 bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#6e798c]">#{idx + 1}</span>
                  <ItemToolbar
                    index={idx}
                    total={draft.gallery.items.length}
                    visible={item.visible}
                    onMoveUp={() =>
                      updateDraft((d) => ({
                        ...d,
                        gallery: {
                          ...d.gallery,
                          items: moveArrayItem(d.gallery.items, idx, idx - 1),
                        },
                      }))
                    }
                    onMoveDown={() =>
                      updateDraft((d) => ({
                        ...d,
                        gallery: {
                          ...d.gallery,
                          items: moveArrayItem(d.gallery.items, idx, idx + 1),
                        },
                      }))
                    }
                    onToggleVisible={() =>
                      updateDraft((d) => ({
                        ...d,
                        gallery: {
                          ...d.gallery,
                          items: d.gallery.items.map((g, i) =>
                            i === idx ? { ...g, visible: !g.visible } : g
                          ),
                        },
                      }))
                    }
                    onDelete={() =>
                      updateDraft((d) => ({
                        ...d,
                        gallery: {
                          ...d.gallery,
                          items: d.gallery.items.filter((_, i) => i !== idx),
                        },
                      }))
                    }
                  />
                </div>
                <PhotoSelector
                  value={item.photoId}
                  onChange={(photoId) =>
                    updateDraft((d) => ({
                      ...d,
                      gallery: {
                        ...d.gallery,
                        items: d.gallery.items.map((g, i) => (i === idx ? { ...g, photoId } : g)),
                      },
                    }))
                  }
                />
                <BiInput
                  label={t.admin.common.title}
                  value={item.title}
                  onChange={(title) =>
                    updateDraft((d) => ({
                      ...d,
                      gallery: {
                        ...d.gallery,
                        items: d.gallery.items.map((g, i) => (i === idx ? { ...g, title } : g)),
                      },
                    }))
                  }
                />
                <BiInput
                  label={t.admin.gallerySection.caption}
                  value={item.caption}
                  onChange={(caption) =>
                    updateDraft((d) => ({
                      ...d,
                      gallery: {
                        ...d.gallery,
                        items: d.gallery.items.map((g, i) => (i === idx ? { ...g, caption } : g)),
                      },
                    }))
                  }
                />
                <BiInput
                  label={t.admin.gallerySection.category}
                  value={item.category}
                  onChange={(category) =>
                    updateDraft((d) => ({
                      ...d,
                      gallery: {
                        ...d.gallery,
                        items: d.gallery.items.map((g, i) => (i === idx ? { ...g, category } : g)),
                      },
                    }))
                  }
                />
              </div>
            ))}
          </div>
        )}

        {/* TAB 7: CONNECT, CONTACT & SOCIALS */}
        {activeTab === 'connect' && (
          <div className="space-y-8">
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-display text-xl font-bold">
                  {t.admin.connectSection.bannerHeading}
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((d) => ({
                      ...d,
                      connect: { ...d.connect, visible: !d.connect.visible },
                    }))
                  }
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] cursor-pointer"
                >
                  {draft.connect.visible ? t.admin.common.visible : t.admin.common.hidden}
                </button>
              </div>
              <BiInput
                label={t.admin.common.kicker}
                value={draft.connect.kicker}
                onChange={(kicker) =>
                  updateDraft((d) => ({ ...d, connect: { ...d.connect, kicker } }))
                }
              />
              <BiInput
                label={t.admin.common.heading}
                value={draft.connect.heading}
                onChange={(heading) =>
                  updateDraft((d) => ({ ...d, connect: { ...d.connect, heading } }))
                }
              />
              <BiInput
                label={t.admin.common.subtitle}
                value={draft.connect.subtitle}
                multiline
                onChange={(subtitle) =>
                  updateDraft((d) => ({ ...d, connect: { ...d.connect, subtitle } }))
                }
              />
              <BiInput
                label={t.admin.connectSection.buttonText}
                value={draft.connect.buttonText}
                onChange={(buttonText) =>
                  updateDraft((d) => ({ ...d, connect: { ...d.connect, buttonText } }))
                }
              />
            </section>

            <section className="space-y-4 pt-6 border-t border-[var(--border-hairline)]">
              <h2 className="font-serif-display text-xl font-bold">
                {t.admin.connectSection.contactHeading}
              </h2>
              <BiInput
                label={t.admin.common.heading}
                value={draft.contact.heading}
                onChange={(heading) =>
                  updateDraft((d) => ({ ...d, contact: { ...d.contact, heading } }))
                }
              />
              <BiInput
                label={t.admin.common.subtitle}
                value={draft.contact.subtitle}
                multiline
                onChange={(subtitle) =>
                  updateDraft((d) => ({ ...d, contact: { ...d.contact, subtitle } }))
                }
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#4a5568] dark:text-slate-300 mb-1.5">
                    {t.contactPage.phoneLabel}
                  </label>
                  <input
                    type="text"
                    value={draft.contact.phone ?? ''}
                    onChange={(e) =>
                      updateDraft((d) => ({
                        ...d,
                        contact: { ...d.contact, phone: e.target.value },
                      }))
                    }
                    className="w-full h-10 px-3 rounded-xl bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#4a5568] dark:text-slate-300 mb-1.5">
                    {t.admin.connectSection.emailAddress}
                  </label>
                  <input
                    type="email"
                    value={draft.contact.email}
                    placeholder={lang === 'bn' ? 'এখনো যুক্ত করা হয়নি' : 'Not added yet'}
                    onChange={(e) =>
                      updateDraft((d) => ({
                        ...d,
                        contact: { ...d.contact, email: e.target.value },
                      }))
                    }
                    className="w-full h-10 px-3 rounded-xl bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] text-sm"
                  />
                </div>
              </div>
              <BiInput
                label={t.admin.connectSection.university}
                value={draft.contact.university}
                onChange={(university) =>
                  updateDraft((d) => ({ ...d, contact: { ...d.contact, university } }))
                }
              />
              <BiInput
                label={t.admin.connectSection.location}
                value={draft.contact.location}
                onChange={(location) =>
                  updateDraft((d) => ({ ...d, contact: { ...d.contact, location } }))
                }
              />
              <BiInput
                label={t.admin.connectSection.availability}
                value={draft.contact.availability}
                multiline
                onChange={(availability) =>
                  updateDraft((d) => ({ ...d, contact: { ...d.contact, availability } }))
                }
              />
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((d) => ({
                      ...d,
                      contact: { ...d.contact, showPhone: d.contact.showPhone === false ? true : false },
                    }))
                  }
                  className="px-3.5 py-2 rounded-full text-xs font-semibold bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] cursor-pointer"
                >
                  {t.contactPage.phoneLabel}:{' '}
                  {draft.contact.showPhone !== false ? t.admin.common.visible : t.admin.common.hidden}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((d) => ({
                      ...d,
                      contact: { ...d.contact, showEmail: !d.contact.showEmail },
                    }))
                  }
                  className="px-3.5 py-2 rounded-full text-xs font-semibold bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] cursor-pointer"
                >
                  {t.admin.connectSection.showEmail}:{' '}
                  {draft.contact.showEmail ? t.admin.common.visible : t.admin.common.hidden}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((d) => ({
                      ...d,
                      contact: { ...d.contact, showLocation: !d.contact.showLocation },
                    }))
                  }
                  className="px-3.5 py-2 rounded-full text-xs font-semibold bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] cursor-pointer"
                >
                  {t.admin.connectSection.showLocation}:{' '}
                  {draft.contact.showLocation ? t.admin.common.visible : t.admin.common.hidden}
                </button>
              </div>
            </section>

            {/* Social Links */}
            <section className="space-y-4 pt-6 border-t border-[var(--border-hairline)]">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-display text-xl font-bold">
                  {t.admin.connectSection.socialsHeading}
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((d) => ({
                      ...d,
                      socials: [
                        ...d.socials,
                        {
                          id: `social_${Date.now()}`,
                          platform: 'website',
                          label: { en: 'Website', bn: 'ওয়েবসাইট' },
                          url: 'https://',
                          visible: true,
                        },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-xs font-semibold bg-[#152238] text-white dark:bg-[#f3c26b] dark:text-[#0b1424] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.admin.common.addItem}</span>
                </button>
              </div>

              {draft.socials.map((soc, idx) => (
                <div
                  key={soc.id}
                  className="rounded-2xl p-4 bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#6e798c]">#{idx + 1}</span>
                    <ItemToolbar
                      index={idx}
                      total={draft.socials.length}
                      visible={soc.visible}
                      onMoveUp={() =>
                        updateDraft((d) => ({
                          ...d,
                          socials: moveArrayItem(d.socials, idx, idx - 1),
                        }))
                      }
                      onMoveDown={() =>
                        updateDraft((d) => ({
                          ...d,
                          socials: moveArrayItem(d.socials, idx, idx + 1),
                        }))
                      }
                      onToggleVisible={() =>
                        updateDraft((d) => ({
                          ...d,
                          socials: d.socials.map((s, i) =>
                            i === idx ? { ...s, visible: !s.visible } : s
                          ),
                        }))
                      }
                      onDelete={() =>
                        updateDraft((d) => ({
                          ...d,
                          socials: d.socials.filter((_, i) => i !== idx),
                        }))
                      }
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#4a5568] dark:text-slate-300 mb-1">
                        {t.admin.connectSection.platform}
                      </label>
                      <select
                        value={soc.platform}
                        onChange={(e) =>
                          updateDraft((d) => ({
                            ...d,
                            socials: d.socials.map((s, i) =>
                              i === idx ? { ...s, platform: e.target.value as SocialPlatform } : s
                            ),
                          }))
                        }
                        className="w-full h-10 px-3 rounded-xl bg-white dark:bg-[#121f36] border border-[var(--border-hairline)] text-sm"
                      >
                        <option value="phone">{lang === 'bn' ? 'ফোন কল' : 'Phone Call'}</option>
                        <option value="whatsapp">{lang === 'bn' ? 'হোয়াটসঅ্যাপ' : 'WhatsApp'}</option>
                        <option value="telegram">{lang === 'bn' ? 'টেলিগ্রাম' : 'Telegram'}</option>
                        <option value="facebook">{lang === 'bn' ? 'ফেসবুক' : 'Facebook'}</option>
                        <option value="linkedin">{lang === 'bn' ? 'লিঙ্কডইন' : 'LinkedIn'}</option>
                        <option value="instagram">{lang === 'bn' ? 'ইনস্টাগ্রাম' : 'Instagram'}</option>
                        <option value="youtube">{lang === 'bn' ? 'ইউটিউব' : 'YouTube'}</option>
                        <option value="email">{lang === 'bn' ? 'ইমেইল' : 'Email'}</option>
                        <option value="website">{lang === 'bn' ? 'ওয়েবসাইট' : 'Website'}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#4a5568] dark:text-slate-300 mb-1">
                        {t.admin.connectSection.url}
                      </label>
                      <input
                        type="text"
                        value={soc.url}
                        onChange={(e) =>
                          updateDraft((d) => ({
                            ...d,
                            socials: d.socials.map((s, i) =>
                              i === idx ? { ...s, url: e.target.value } : s
                            ),
                          }))
                        }
                        className="w-full h-10 px-3 rounded-xl bg-white dark:bg-[#121f36] border border-[var(--border-hairline)] text-sm"
                      />
                    </div>
                  </div>
                  <BiInput
                    label={t.admin.connectSection.label}
                    value={soc.label}
                    onChange={(label) =>
                      updateDraft((d) => ({
                        ...d,
                        socials: d.socials.map((s, i) => (i === idx ? { ...s, label } : s)),
                      }))
                    }
                  />
                </div>
              ))}
            </section>
          </div>
        )}

        {/* TAB 8: MEDIA LIBRARY */}
        {activeTab === 'media' && <MediaManagerTab />}

        {/* TAB 9: PRIVATE INFO & CONSENT */}
        {activeTab === 'privacy' && (
          <PrivacyTab draftContent={draft} onSaveSiteContent={persistSiteContent} />
        )}

        {/* TAB 10: CONTACT MESSAGES */}
        {activeTab === 'messages' && <MessagesTab />}

        {showGlobalSaveBar && (
          <div className="mt-8 pt-6 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs sm:text-sm font-medium">
              {saveState === 'saved' ? (
                <span className="text-[#26734d] dark:text-emerald-300">{t.admin.savedSuccess}</span>
              ) : saveState === 'error' ? (
                <span className="text-rose-600 dark:text-rose-400">
                  {saveErrorDetail || t.admin.saveError}
                </span>
              ) : dirty ? (
                <span className="text-[#e7763e] dark:text-[#f3c26b]">{t.admin.unsavedChanges}</span>
              ) : (
                ''
              )}
            </span>
            <button
              type="button"
              disabled={saving}
              onClick={() => void persistSiteContent(draft)}
              className="btn-depth btn-depth-emerald inline-flex items-center gap-2 h-11 px-6 rounded-full text-sm font-semibold cursor-pointer disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? t.admin.saving : t.admin.saveAll}</span>
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

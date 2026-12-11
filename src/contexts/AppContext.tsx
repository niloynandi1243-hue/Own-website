import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from 'firebase/auth';
import { collection, doc, limit, onSnapshot, query, where } from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  auth,
  buildFirestoreErrorInfo,
  db,
  formatAuthErrorMessage,
  googleProvider,
  OperationType,
} from '../lib/firebase';
import { DEFAULT_SITE_CONTENT } from '../data/defaultContent';
import { UI_STRINGS, type UiStrings } from '../i18n/uiStrings';
import type { BiText, Language, MediaDocument, RouteView, SiteContent, ThemeMode } from '../types/portfolio';

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: UiStrings;
  pickText: (bi: BiText | undefined) => string;
  theme: ThemeMode;
  toggleTheme: () => void;
  route: RouteView;
  navigate: (route: RouteView, sectionId?: string) => void;
  goBack: () => void;
  canGoBack: boolean;
  authReady: boolean;
  authBusy: boolean;
  isEmbeddedIframe: boolean;
  user: User | null;
  isAdmin: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signInWithGoogleRedirect: () => Promise<void>;
  signOutUser: () => Promise<void>;
  content: SiteContent;
  contentLoadedFromDb: boolean;
  mediaMap: Record<string, MediaDocument>;
  mediaList: MediaDocument[];
  getMediaUrl: (photoId?: string) => string | undefined;
}

const AppContext = createContext<AppContextValue | null>(null);

function parseHashRoute(): RouteView {
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if (hash === 'about') return 'about';
  if (hash === 'what-i-do') return 'what-i-do';
  if (hash === 'journey') return 'journey';
  if (hash === 'hobbies') return 'hobbies';
  if (hash === 'gallery') return 'gallery';
  if (hash === 'contact') return 'contact';
  if (hash === 'admin') return 'admin';
  return 'home';
}

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem('niloy_lang');
    if (saved === 'bn' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('niloy_theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function mergeSiteContent(raw: Partial<SiteContent>): SiteContent {
  return {
    ...DEFAULT_SITE_CONTENT,
    ...raw,
    brand: raw.brand ?? DEFAULT_SITE_CONTENT.brand,
    hero: { ...DEFAULT_SITE_CONTENT.hero, ...(raw.hero ?? {}) },
    notes: { ...DEFAULT_SITE_CONTENT.notes, ...(raw.notes ?? {}) },
    about: {
      ...DEFAULT_SITE_CONTENT.about,
      ...(raw.about ?? {}),
      facts: Array.isArray(raw.about?.facts) ? raw.about.facts : DEFAULT_SITE_CONTENT.about.facts,
    },
    whatIDo: {
      ...DEFAULT_SITE_CONTENT.whatIDo,
      ...(raw.whatIDo ?? {}),
      items: Array.isArray(raw.whatIDo?.items) ? raw.whatIDo.items : DEFAULT_SITE_CONTENT.whatIDo.items,
    },
    journey: {
      ...DEFAULT_SITE_CONTENT.journey,
      ...(raw.journey ?? {}),
      items: Array.isArray(raw.journey?.items) ? raw.journey.items : DEFAULT_SITE_CONTENT.journey.items,
    },
    hobbies: {
      ...DEFAULT_SITE_CONTENT.hobbies,
      ...(raw.hobbies ?? {}),
      items: Array.isArray(raw.hobbies?.items) ? raw.hobbies.items : DEFAULT_SITE_CONTENT.hobbies.items,
    },
    gallery: {
      ...DEFAULT_SITE_CONTENT.gallery,
      ...(raw.gallery ?? {}),
      items: Array.isArray(raw.gallery?.items) ? raw.gallery.items : DEFAULT_SITE_CONTENT.gallery.items,
    },
    connect: { ...DEFAULT_SITE_CONTENT.connect, ...(raw.connect ?? {}) },
    contact: { ...DEFAULT_SITE_CONTENT.contact, ...(raw.contact ?? {}) },
    socials: Array.isArray(raw.socials) ? raw.socials : DEFAULT_SITE_CONTENT.socials,
    footer: { ...DEFAULT_SITE_CONTENT.footer, ...(raw.footer ?? {}) },
    publishedPersonal: raw.publishedPersonal ?? {},
  };
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme);
  const [route, setRoute] = useState<RouteView>(parseHashRoute);
  const [historyStack, setHistoryStack] = useState<RouteView[]>([parseHashRoute()]);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [contentLoadedFromDb, setContentLoadedFromDb] = useState(false);
  const [mediaMap, setMediaMap] = useState<Record<string, MediaDocument>>({});

  const isEmbeddedIframe = useMemo(() => {
    try {
      return typeof window !== 'undefined' && window.self !== window.top;
    } catch {
      return true;
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
    try {
      localStorage.setItem('niloy_lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('niloy_theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHashRoute();
      setRoute(next);
      setHistoryStack((prev) => {
        if (prev[prev.length - 1] === next) return prev;
        return [...prev.slice(-19), next];
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    void getRedirectResult(auth).catch((err) => {
      setAuthError(formatAuthErrorMessage(err, getInitialLanguage()));
    });
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const isAdmin = Boolean(
    user && user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase() && user.emailVerified
  );

  // Live site content listener
  useEffect(() => {
    const path = 'site_content/main';
    const docRef = doc(db, 'site_content', 'main');
    const unsubscribe = onSnapshot(
      docRef,
      (snap) => {
        if (snap.exists()) {
          setContent(mergeSiteContent(snap.data() as Partial<SiteContent>));
          setContentLoadedFromDb(true);
        } else {
          setContent(DEFAULT_SITE_CONTENT);
          setContentLoadedFromDb(false);
        }
      },
      (error) => {
        console.error('Firestore Error: ', JSON.stringify(buildFirestoreErrorInfo(error, OperationType.GET, path)));
      }
    );
    return unsubscribe;
  }, []);

  // Live media listener (public photos for visitors, all photos when signed in as admin)
  useEffect(() => {
    if (!authReady) return;
    const path = 'media';
    const q = isAdmin
      ? query(collection(db, path), limit(50))
      : query(collection(db, path), where('isPublic', '==', true), limit(50));

    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const nextMap: Record<string, MediaDocument> = {};
        snap.docs.forEach((docSnap) => {
          const data = docSnap.data() as MediaDocument;
          nextMap[docSnap.id] = { ...data, id: docSnap.id };
        });
        setMediaMap(nextMap);
      },
      (error) => {
        console.error('Firestore Error: ', JSON.stringify(buildFirestoreErrorInfo(error, OperationType.LIST, path)));
      }
    );
    return unsubscribe;
  }, [authReady, isAdmin]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'en' ? 'bn' : 'en'));
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const navigate = useCallback((nextRoute: RouteView, sectionId?: string) => {
    const targetHash = nextRoute === 'home' ? '#/' : `#/${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute(nextRoute);
    setHistoryStack((prev) => {
      if (prev[prev.length - 1] === nextRoute) return prev;
      return [...prev.slice(-19), nextRoute];
    });
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const goBack = useCallback(() => {
    if (historyStack.length > 1) {
      const nextStack = historyStack.slice(0, -1);
      const targetRoute = nextStack[nextStack.length - 1] || 'home';
      const targetHash = targetRoute === 'home' ? '#/' : `#/${targetRoute}`;
      setHistoryStack(nextStack);
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      setRoute(targetRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('home');
    }
  }, [historyStack, navigate]);

  const canGoBack = historyStack.length > 1;

  const signInWithGoogleRedirect = useCallback(async () => {
    setAuthError(null);
    setAuthBusy(true);
    try {
      await signInWithRedirect(auth, googleProvider);
    } catch (err) {
      setAuthError(formatAuthErrorMessage(err, lang));
      setAuthBusy(false);
    }
  }, [lang]);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    setAuthBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code = (err as { code?: string })?.code || '';
      if (
        !isEmbeddedIframe &&
        (code.includes('auth/popup-blocked') ||
          code.includes('auth/operation-not-supported-in-this-environment'))
      ) {
        try {
          await signInWithRedirect(auth, googleProvider);
          return;
        } catch (redirectErr) {
          setAuthError(formatAuthErrorMessage(redirectErr, lang));
          return;
        }
      }
      setAuthError(formatAuthErrorMessage(err, lang));
    } finally {
      setAuthBusy(false);
    }
  }, [isEmbeddedIframe, lang]);

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
  }, []);

  const pickText = useCallback(
    (bi: BiText | undefined): string => {
      if (!bi) return '';
      return lang === 'bn' ? bi.bn || bi.en : bi.en || bi.bn;
    },
    [lang]
  );

  const mediaList = useMemo(() => Object.values(mediaMap), [mediaMap]);

  const getMediaUrl = useCallback(
    (photoId?: string): string | undefined => {
      if (!photoId) return undefined;
      return mediaMap[photoId]?.dataUrl;
    },
    [mediaMap]
  );

  const t = UI_STRINGS[lang];

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
      t,
      pickText,
      theme,
      toggleTheme,
      route,
      navigate,
      goBack,
      canGoBack,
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
      contentLoadedFromDb,
      mediaMap,
      mediaList,
      getMediaUrl,
    }),
    [
      lang,
      setLang,
      toggleLang,
      t,
      pickText,
      theme,
      toggleTheme,
      route,
      navigate,
      goBack,
      canGoBack,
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
      contentLoadedFromDb,
      mediaMap,
      mediaList,
      getMediaUrl,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

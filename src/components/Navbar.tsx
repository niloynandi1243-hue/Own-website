import { useState } from 'react';
import { Bird, Menu, Moon, Send, ShieldCheck, Sun, X } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { STEP_THEMES } from '../lib/stepTheme';
import type { RouteView } from '../types/portfolio';

export function Navbar() {
  const {
    t,
    lang,
    toggleLang,
    theme,
    toggleTheme,
    route,
    navigate,
    isAdmin,
    content,
    pickText,
    birdEnabled,
    toggleBird,
  } = useApp();

  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ label: string; route: RouteView }> = [
    { label: t.nav.home, route: 'home' },
    { label: t.nav.about, route: 'about' },
    { label: t.nav.whatIDo, route: 'what-i-do' },
    { label: t.nav.journey, route: 'journey' },
    { label: t.nav.hobbies, route: 'hobbies' },
    { label: t.nav.gallery, route: 'gallery' },
  ];

  const handleNavClick = (targetRoute: RouteView) => {
    setMobileOpen(false);
    navigate(targetRoute);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#fbf7f2]/90 dark:bg-[#0b1424]/90 border-b border-[var(--border-hairline)] shadow-[0_6px_24px_-14px_rgba(21,34,56,0.18)] transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-serif-display text-2xl font-bold tracking-tight text-[#152238] dark:text-[#f6f3ed] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7763e] rounded-lg px-1"
        >
          {pickText(content.brand)}
        </button>

        {/* Zone 2: Desktop Navigation Links with per-step active colors */}
        <nav className="hidden lg:flex items-center gap-2.5 text-sm font-medium text-[#4a5568] dark:text-slate-300">
          {navItems.map((item) => {
            const isActive = route === item.route;
            const stepTheme = STEP_THEMES[item.route];
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavClick(item.route)}
                className={`whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                  isActive
                    ? `btn-depth ${stepTheme.navActiveClass} font-semibold`
                    : 'hover:bg-white/80 dark:hover:bg-[#162540] hover:text-[#152238] dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          {isAdmin && (
            <button
              type="button"
              onClick={() => handleNavClick('admin')}
              className={`btn-depth inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-full cursor-pointer ${
                route === 'admin'
                  ? 'btn-depth-emerald font-semibold'
                  : 'btn-depth-slate text-[#1f5c3d] dark:text-emerald-300 font-semibold'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t.nav.admin}</span>
            </button>
          )}
        </nav>

        {/* Zone 3: Controls + Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.langToggle.switchLabel}
            className="btn-depth btn-depth-slate h-9 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'en' ? 'বাংলা' : 'EN'}
          </button>

          <button
            type="button"
            onClick={toggleBird}
            data-bird-toggle="true"
            aria-label={birdEnabled ? t.bird.hideBird : t.bird.showBird}
            title={birdEnabled ? t.bird.hideBird : t.bird.showBird}
            className={`btn-depth w-9 h-9 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
              birdEnabled
                ? 'btn-soft-terracotta'
                : 'btn-depth-slate opacity-65 text-[#6e798c] dark:text-slate-400'
            }`}
          >
            <Bird className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? t.theme.toDark : t.theme.toLight}
            title={theme === 'light' ? t.theme.toDark : t.theme.toLight}
            className="btn-depth btn-depth-slate w-9 h-9 rounded-full flex items-center justify-center text-[#152238] dark:text-[#f3c26b] shrink-0 cursor-pointer"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="btn-depth btn-depth-indigo hidden sm:inline-flex items-center gap-2 h-10 px-5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{t.nav.contactMe}</span>
          </button>

          {isAdmin && (
            <button
              type="button"
              onClick={() => handleNavClick('admin')}
              className={`btn-depth lg:hidden inline-flex items-center gap-1 h-9 px-3 rounded-full text-xs font-semibold shrink-0 cursor-pointer ${
                route === 'admin' ? 'btn-depth-emerald' : 'btn-depth-slate text-[#1f5c3d] dark:text-emerald-300'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t.nav.admin}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.menu}
            className="btn-depth btn-depth-slate lg:hidden w-10 h-10 rounded-full flex items-center justify-center shrink-0 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--border-hairline)] bg-[#fbf7f2] dark:bg-[#0b1424] px-4 py-4 space-y-2.5 shadow-xl">
          <div className="grid grid-cols-2 gap-2.5">
            {navItems.map((item) => {
              const isActive = route === item.route;
              const stepTheme = STEP_THEMES[item.route];
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`text-left px-4 py-2.5 rounded-2xl text-sm font-semibold cursor-pointer ${
                    isActive
                      ? `btn-depth ${stepTheme.navActiveClass}`
                      : `card-depth ${stepTheme.cardClass} text-[#152238] dark:text-[#f6f3ed]`
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            {isAdmin && (
              <button
                type="button"
                onClick={() => handleNavClick('admin')}
                className="btn-depth btn-depth-emerald col-span-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{t.nav.admin}</span>
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="btn-depth btn-depth-indigo w-full mt-2 flex items-center justify-center gap-2 h-11 rounded-full text-sm font-semibold cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>{t.nav.contactMe}</span>
          </button>
        </div>
      )}
    </header>
  );
}

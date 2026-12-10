import { useState } from 'react';
import { Menu, Moon, Send, ShieldCheck, Sun, X } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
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
  } = useApp();

  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ label: string; route: RouteView; sectionId?: string }> = [
    { label: t.nav.home, route: 'home' },
    { label: t.nav.about, route: 'home', sectionId: 'about-section' },
    { label: t.nav.whatIDo, route: 'home', sectionId: 'what-i-do-section' },
    { label: t.nav.journey, route: 'home', sectionId: 'journey-section' },
    { label: t.nav.hobbies, route: 'home', sectionId: 'hobbies-section' },
    { label: t.nav.gallery, route: 'gallery' },
  ];

  const handleNavClick = (targetRoute: RouteView, sectionId?: string) => {
    setMobileOpen(false);
    navigate(targetRoute, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#fbf7f2]/88 dark:bg-[#0b1424]/88 border-b border-[var(--border-hairline)] transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-serif-display text-2xl font-bold tracking-tight text-[#152238] dark:text-[#f6f3ed] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7763e] rounded-lg px-1"
        >
          {pickText(content.brand)}
        </button>

        {/* Zone 2: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#4a5568] dark:text-slate-300">
          {navItems.map((item) => {
            const isActive =
              route === item.route && !item.sectionId
                ? true
                : route === 'gallery' && item.route === 'gallery';
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.route, item.sectionId)}
                className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#fdece2] text-[#152238] dark:bg-[#f3c26b]/15 dark:text-[#f3c26b]'
                    : 'hover:text-[#152238] dark:hover:text-white'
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
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                route === 'admin'
                  ? 'bg-[#152238] text-white dark:bg-[#f3c26b] dark:text-[#0b1424]'
                  : 'bg-[#e5f3eb] text-[#1f5c3d] dark:bg-emerald-400/15 dark:text-emerald-300'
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
            className="h-9 px-3 rounded-full text-xs font-semibold border border-[var(--border-hairline)] bg-white/80 dark:bg-[#162540] text-[#152238] dark:text-[#f6f3ed] hover:border-[#e7763e]/50 dark:hover:border-[#f3c26b]/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'en' ? 'বাংলা' : 'EN'}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? t.theme.toDark : t.theme.toLight}
            title={theme === 'light' ? t.theme.toDark : t.theme.toLight}
            className="w-9 h-9 rounded-full flex items-center justify-center border border-[var(--border-hairline)] bg-white/80 dark:bg-[#162540] text-[#152238] dark:text-[#f3c26b] hover:border-[#e7763e]/50 dark:hover:border-[#f3c26b]/50 transition-colors shrink-0 cursor-pointer"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex items-center gap-2 h-10 px-5 rounded-full text-xs sm:text-sm font-medium bg-[#152238] text-white hover:bg-[#1f3152] dark:bg-[#f3c26b] dark:text-[#0b1424] dark:hover:bg-[#f6cf85] transition-colors whitespace-nowrap shrink-0 shadow-sm cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{t.nav.contactMe}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.menu}
            className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center border border-[var(--border-hairline)] bg-white/80 dark:bg-[#162540] text-[#152238] dark:text-[#f6f3ed] shrink-0 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--border-hairline)] bg-[#fbf7f2] dark:bg-[#0b1424] px-4 py-4 space-y-2 shadow-lg">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.route, item.sectionId)}
                className="text-left px-4 py-2.5 rounded-2xl text-sm font-medium bg-white/80 dark:bg-[#121f36] text-[#152238] dark:text-[#f6f3ed] border border-[var(--border-hairline)] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            {isAdmin && (
              <button
                type="button"
                onClick={() => handleNavClick('admin')}
                className="col-span-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold bg-[#e5f3eb] text-[#1f5c3d] dark:bg-emerald-400/15 dark:text-emerald-300 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{t.nav.admin}</span>
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="w-full mt-2 flex items-center justify-center gap-2 h-11 rounded-full text-sm font-medium bg-[#152238] text-white dark:bg-[#f3c26b] dark:text-[#0b1424] cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>{t.nav.contactMe}</span>
          </button>
        </div>
      )}
    </header>
  );
}

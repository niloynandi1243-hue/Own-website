import { LogIn, LogOut, ShieldCheck } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { SocialIcon } from './IconMapper';

export function Footer() {
  const { content, pickText, t, navigate, user, isAdmin, signInWithGoogle, signOutUser } = useApp();
  const visibleSocials = content.socials.filter((s) => s.visible);

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-white/60 dark:bg-[#0d1729] mt-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Brand & Motto */}
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-serif-display text-2xl font-bold text-[#152238] dark:text-[#f6f3ed] cursor-pointer"
            >
              {pickText(content.brand)}
            </button>
            <p className="text-sm text-[#6e798c] dark:text-slate-400">
              {pickText(content.footer.motto)}
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-[#4a5568] dark:text-slate-300">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="hover:text-[#152238] dark:hover:text-white cursor-pointer"
            >
              {t.nav.home}
            </button>
            <button
              type="button"
              onClick={() => navigate('home', 'about-section')}
              className="hover:text-[#152238] dark:hover:text-white cursor-pointer"
            >
              {t.nav.about}
            </button>
            <button
              type="button"
              onClick={() => navigate('home', 'journey-section')}
              className="hover:text-[#152238] dark:hover:text-white cursor-pointer"
            >
              {t.nav.journey}
            </button>
            <button
              type="button"
              onClick={() => navigate('gallery')}
              className="hover:text-[#152238] dark:hover:text-white cursor-pointer"
            >
              {t.nav.gallery}
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="hover:text-[#152238] dark:hover:text-white cursor-pointer"
            >
              {t.nav.contactMe}
            </button>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-2.5">
            {visibleSocials.map((social) => {
              const isHttp = social.url.startsWith('http');
              return (
                <a
                  key={social.id}
                  href={social.url}
                  target={isHttp ? '_blank' : undefined}
                  rel={isHttp ? 'noopener noreferrer' : undefined}
                  aria-label={pickText(social.label)}
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-[#fbf7f2] dark:bg-[#162540] text-[#152238] dark:text-slate-200 border border-[var(--border-hairline)] hover:text-[#e7763e] dark:hover:text-[#f3c26b] transition-colors"
                >
                  <SocialIcon platform={social.platform} className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom Copyright & Optional Visitor Sign-In */}
        <div className="pt-6 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6e798c] dark:text-slate-400">
          <p>{pickText(content.footer.copyright)}</p>

          <div className="flex flex-wrap items-center gap-3">
            {user ? (
              <>
                <span>
                  {t.auth.signedInAs}: <strong className="text-[#152238] dark:text-slate-200">{user.email}</strong>
                </span>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => navigate('admin')}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#e5f3eb] text-[#1f5c3d] dark:bg-emerald-400/15 dark:text-emerald-300 font-medium cursor-pointer"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{t.nav.admin}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-[var(--border-hairline)] hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                >
                  <LogOut className="w-3 h-3" />
                  <span>{t.auth.signOut}</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                title={t.auth.visitorNote}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-hairline)] hover:border-[#e7763e]/50 text-[#4a5568] dark:text-slate-300 transition-colors cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{t.auth.signInGoogle}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

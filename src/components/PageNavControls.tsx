import { ArrowLeft, ArrowRight, Home } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { getStepLabelText, STEP_THEMES } from '../lib/stepTheme';
import type { RouteView } from '../types/portfolio';

export function PageBackHeader({ currentLabel }: { currentLabel: string }) {
  const { goBack, navigate, route, lang, t } = useApp();
  const currentTheme = STEP_THEMES[route];

  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={goBack}
          className="btn-depth btn-depth-slate inline-flex items-center gap-2 h-10 px-4 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.nav.back}</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('home')}
          className="btn-depth btn-depth-amber inline-flex items-center gap-1.5 h-10 px-4 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Home className="w-3.5 h-3.5" />
          <span>{t.nav.backToHome}</span>
        </button>
      </div>

      <nav
        aria-label="Breadcrumb"
        className="card-depth flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/76 dark:bg-[#121f36]/84 backdrop-blur-md text-xs sm:text-sm"
      >
        <span
          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${currentTheme.badgeClass}`}
        >
          {getStepLabelText(route, lang)}
        </span>
        <button
          type="button"
          onClick={() => navigate('home')}
          className="text-[#6e798c] dark:text-slate-400 hover:text-[#152238] dark:hover:text-white transition-colors cursor-pointer"
        >
          {t.nav.home}
        </button>
        <span aria-hidden="true" className="text-[#6e798c] dark:text-slate-500">
          /
        </span>
        <span className="font-semibold text-[#152238] dark:text-[#f6f3ed]">{currentLabel}</span>
      </nav>
    </div>
  );
}

export function PageChapterFooter({
  prev,
  next,
}: {
  prev?: { route: RouteView; label: string };
  next?: { route: RouteView; label: string };
}) {
  const { navigate, lang, t } = useApp();
  const prevTheme = prev ? STEP_THEMES[prev.route] : null;
  const nextTheme = next ? STEP_THEMES[next.route] : null;

  return (
    <div className="mt-12 pt-8 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
      {prev && prevTheme ? (
        <button
          type="button"
          onClick={() => navigate(prev.route)}
          className={`card-depth inline-flex items-center justify-between sm:justify-start gap-3 px-5 py-3.5 rounded-2xl transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer ${prevTheme.cardClass}`}
        >
          <span
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${prevTheme.iconBgClass}`}
          >
            <ArrowLeft className="w-4 h-4" />
          </span>
          <div className="text-left">
            <p className={`text-[11px] font-bold uppercase tracking-wider ${prevTheme.accentTextClass}`}>
              {t.nav.previous} · {getStepLabelText(prev.route, lang)}
            </p>
            <p className="text-sm font-bold text-[#152238] dark:text-[#f6f3ed]">{prev.label}</p>
          </div>
        </button>
      ) : (
        <div />
      )}

      {next && nextTheme && (
        <button
          type="button"
          onClick={() => navigate(next.route)}
          className={`btn-depth ${nextTheme.buttonClass} inline-flex items-center justify-between sm:justify-end gap-3.5 px-6 py-3.5 rounded-2xl cursor-pointer`}
        >
          <div className="text-left sm:text-right">
            <p className="text-[11px] font-semibold opacity-85 uppercase tracking-wider">
              {t.nav.next} · {getStepLabelText(next.route, lang)}
            </p>
            <p className="text-sm font-bold">{next.label}</p>
          </div>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      )}
    </div>
  );
}

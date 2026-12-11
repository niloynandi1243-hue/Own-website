import { useMemo, useState } from 'react';
import { Camera, X } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { getStepLabelText, STEP_THEMES } from '../lib/stepTheme';
import { SmartPhoto } from './ArtworkFallbacks';
import { PageBackHeader, PageChapterFooter } from './PageNavControls';
import type { GalleryItem } from '../types/portfolio';

export function GalleryPage() {
  const { content, pickText, lang, t } = useApp();
  const stepTheme = STEP_THEMES.gallery;
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleItems = useMemo(
    () => content.gallery.items.filter((item) => item.visible),
    [content.gallery.items]
  );

  const categories = useMemo(() => {
    const set = new Set<string>();
    visibleItems.forEach((item) => {
      const cat = pickText(item.category).trim();
      if (cat) set.add(cat);
    });
    return Array.from(set);
  }, [visibleItems, pickText]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'ALL') return visibleItems;
    return visibleItems.filter((item) => pickText(item.category).trim() === selectedCategory);
  }, [visibleItems, selectedCategory, pickText]);

  return (
    <main className="relative overflow-hidden max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 min-h-[75vh]">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-16 -left-24 w-80 h-80 rounded-full blur-3xl -z-10 ${stepTheme.haloBgClass}`}
      />
      <PageBackHeader currentLabel={t.nav.gallery} />

      <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
        <span
          className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase border ${stepTheme.badgeClass}`}
        >
          {getStepLabelText('gallery', lang)} · {pickText(content.gallery.kicker)}
        </span>
        <h1 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#152238] dark:text-[#f6f3ed] text-balance">
          {pickText(content.gallery.heading)}
        </h1>
        <p className="text-base text-[#4a5568] dark:text-slate-300">
          {pickText(content.gallery.subtitle)}
        </p>
      </div>

      {categories.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={`btn-depth px-5 py-2 rounded-full text-xs sm:text-sm font-semibold cursor-pointer ${
              selectedCategory === 'ALL' ? 'btn-depth-amber' : 'btn-depth-slate'
            }`}
          >
            {t.galleryPage.allCategories}
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`btn-depth px-5 py-2 rounded-full text-xs sm:text-sm font-semibold cursor-pointer ${
                selectedCategory === cat ? 'btn-depth-amber' : 'btn-depth-slate'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {filteredItems.length === 0 ? (
        <div className="rounded-[32px] pastel-amber p-10 sm:p-16 text-center max-w-xl mx-auto space-y-3">
          <div className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center bg-[#f6da9f] text-[#9b5b0a] border border-[#e59c30]/30 dark:bg-amber-400/20 dark:text-amber-300 shadow-xs">
            <Camera className="w-6 h-6" />
          </div>
          <h2 className="font-serif-display text-2xl font-bold text-[#152238] dark:text-[#f6f3ed]">
            {t.galleryPage.emptyTitle}
          </h2>
          <p className="text-sm text-[#4a5568] dark:text-slate-200">
            {t.galleryPage.emptyDesc}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group text-left rounded-[28px] p-3 pastel-amber transition-transform duration-200 hover:-translate-y-1.5 cursor-pointer"
            >
              <div className="card-depth p-1 rounded-[20px] bg-white/90 dark:bg-[#0b1424]/70">
                <div className="aspect-[4/3] w-full rounded-[16px] overflow-hidden shadow-inner">
                  <SmartPhoto
                    photoId={item.photoId}
                    defaultPhotoUrl={item.defaultPhotoUrl}
                    alt={pickText(item.title)}
                    fallbackKind="gallery"
                    imgClassName="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
              </div>
              <div className="px-2 pt-4 pb-2 space-y-1.5">
                {pickText(item.category) && (
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#fae6bc] text-[#9b5b0a] border border-[#e59c30]/35 dark:bg-amber-400/20 dark:text-amber-300">
                    {pickText(item.category)}
                  </span>
                )}
                <h3 className="font-serif-display text-lg font-bold text-[#152238] dark:text-[#f6f3ed]">
                  {pickText(item.title)}
                </h3>
                {pickText(item.caption) && (
                  <p className="text-sm text-[#4a5568] dark:text-slate-200 line-clamp-2">
                    {pickText(item.caption)}
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="card-depth-soft max-w-3xl w-full rounded-[28px] overflow-hidden bg-white dark:bg-[#121f36]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-black/10">
              <SmartPhoto
                photoId={lightboxItem.photoId}
                defaultPhotoUrl={lightboxItem.defaultPhotoUrl}
                alt={pickText(lightboxItem.title)}
                fallbackKind="gallery"
                imgClassName="w-full h-full object-contain bg-[#0b1424]"
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label={t.galleryPage.closeLightbox}
                className="btn-depth btn-depth-slate absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-1.5">
              {pickText(lightboxItem.category) && (
                <p className="text-xs font-bold text-[#b56b0e] dark:text-amber-300">
                  {pickText(lightboxItem.category)}
                </p>
              )}
              <h3 className="font-serif-display text-2xl font-bold text-[#152238] dark:text-[#f6f3ed]">
                {pickText(lightboxItem.title)}
              </h3>
              <p className="text-sm text-[#4a5568] dark:text-slate-300">
                {pickText(lightboxItem.caption)}
              </p>
            </div>
          </div>
        </div>
      )}
      <PageChapterFooter
        prev={{ route: 'hobbies', label: t.nav.hobbies }}
        next={{ route: 'contact', label: t.nav.contactMe }}
      />
    </main>
  );
}

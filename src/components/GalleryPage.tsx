import { useMemo, useState } from 'react';
import { Camera, X } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { SmartPhoto } from './ArtworkFallbacks';
import type { GalleryItem } from '../types/portfolio';

export function GalleryPage() {
  const { content, pickText, t } = useApp();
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
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 min-h-[70vh]">
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
        <span className="text-xs font-bold tracking-widest uppercase text-[#e7763e] dark:text-[#f3c26b]">
          {pickText(content.gallery.kicker)}
        </span>
        <h1 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#152238] dark:text-[#f6f3ed] text-balance">
          {pickText(content.gallery.heading)}
        </h1>
        <p className="text-base text-[#4a5568] dark:text-slate-300">
          {pickText(content.gallery.subtitle)}
        </p>
      </div>

      {categories.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              selectedCategory === 'ALL'
                ? 'bg-[#152238] text-white dark:bg-[#f3c26b] dark:text-[#0b1424]'
                : 'bg-white dark:bg-[#121f36] text-[#4a5568] dark:text-slate-300 border border-[var(--border-hairline)]'
            }`}
          >
            {t.galleryPage.allCategories}
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#152238] text-white dark:bg-[#f3c26b] dark:text-[#0b1424]'
                  : 'bg-white dark:bg-[#121f36] text-[#4a5568] dark:text-slate-300 border border-[var(--border-hairline)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {filteredItems.length === 0 ? (
        <div className="rounded-[32px] bg-white dark:bg-[#121f36] border border-[var(--border-hairline)] shadow-[var(--shadow-card)] p-10 sm:p-16 text-center max-w-xl mx-auto space-y-3">
          <div className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center bg-[#fdece2] text-[#e7763e] dark:bg-[#f3c26b]/15 dark:text-[#f3c26b]">
            <Camera className="w-6 h-6" />
          </div>
          <h2 className="font-serif-display text-2xl font-bold text-[#152238] dark:text-[#f6f3ed]">
            {t.galleryPage.emptyTitle}
          </h2>
          <p className="text-sm text-[#4a5568] dark:text-slate-300">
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
              className="group text-left rounded-[26px] overflow-hidden bg-white dark:bg-[#121f36] border border-[var(--border-hairline)] shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-1 cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <SmartPhoto
                  photoId={item.photoId}
                  defaultPhotoUrl={item.defaultPhotoUrl}
                  alt={pickText(item.title)}
                  fallbackKind="gallery"
                  imgClassName="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-5 space-y-1">
                {pickText(item.category) && (
                  <p className="text-xs font-medium text-[#e7763e] dark:text-[#f3c26b]">
                    {pickText(item.category)}
                  </p>
                )}
                <h3 className="font-serif-display text-lg font-bold text-[#152238] dark:text-[#f6f3ed]">
                  {pickText(item.title)}
                </h3>
                {pickText(item.caption) && (
                  <p className="text-sm text-[#4a5568] dark:text-slate-300 line-clamp-2">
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
            className="max-w-3xl w-full rounded-[28px] overflow-hidden bg-white dark:bg-[#121f36] border border-[var(--border-hairline)] shadow-2xl"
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
                className="absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center bg-white/90 dark:bg-[#0b1424]/90 text-[#152238] dark:text-white shadow cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-1.5">
              {pickText(lightboxItem.category) && (
                <p className="text-xs font-semibold text-[#e7763e] dark:text-[#f3c26b]">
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
    </main>
  );
}

import { useState, type ChangeEvent } from 'react';
import { deleteDoc, doc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { Eye, EyeOff, ImagePlus, Trash2, Upload } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import {
  buildFirestoreErrorInfo,
  db,
  formatFirestoreErrorMessage,
  OperationType,
} from '../../lib/firebase';
import { compressImageForFirestore } from '../../lib/imageCompression';
import type { MediaDocument } from '../../types/portfolio';

export function MediaManagerTab() {
  const { mediaList, t, lang } = useApp();
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [customName, setCustomName] = useState('');
  const [category, setCategory] = useState('');

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setErrorMsg('');
    setUploading(true);

    try {
      const compressed = await compressImageForFirestore(file);
      const id = `img_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const cleanTitle = (customName.trim() || file.name.replace(/\.[^.]+$/, '') || 'Photo').slice(
        0,
        160
      );
      const payload = {
        id,
        name: cleanTitle,
        dataUrl: compressed.dataUrl,
        mimeType: compressed.mimeType,
        sizeBytes: compressed.sizeBytes,
        width: compressed.width,
        height: compressed.height,
        category: category.trim().slice(0, 60),
        isPublic: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'media', id), payload);
      setCustomName('');
      setCategory('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : t.admin.mediaSection.sizeLimitWarning;
      setErrorMsg(
        msg.includes('700 KB')
          ? t.admin.mediaSection.sizeLimitWarning
          : formatFirestoreErrorMessage(err, lang)
      );
    } finally {
      setUploading(false);
    }
  };

  const togglePublic = async (item: MediaDocument) => {
    const path = `media/${item.id}`;
    setErrorMsg('');
    try {
      await updateDoc(doc(db, 'media', item.id), {
        isPublic: !item.isPublic,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      console.error(
        'Firestore Error: ',
        JSON.stringify(buildFirestoreErrorInfo(err, OperationType.UPDATE, path))
      );
      setErrorMsg(formatFirestoreErrorMessage(err, lang));
    }
  };

  const removeMedia = async (item: MediaDocument) => {
    const path = `media/${item.id}`;
    setErrorMsg('');
    try {
      await deleteDoc(doc(db, 'media', item.id));
    } catch (err) {
      console.error(
        'Firestore Error: ',
        JSON.stringify(buildFirestoreErrorInfo(err, OperationType.DELETE, path))
      );
      setErrorMsg(formatFirestoreErrorMessage(err, lang));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif-display text-2xl font-bold text-[#152238] dark:text-[#f6f3ed]">
          {t.admin.mediaSection.title}
        </h2>
        <p className="text-sm text-[#4a5568] dark:text-slate-300 mt-1">
          {t.admin.mediaSection.subtitle}
        </p>
      </div>

      {/* Upload Box */}
      <div className="rounded-2xl p-5 bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#4a5568] dark:text-slate-300 mb-1">
              {t.admin.mediaSection.nameLabel}
            </label>
            <input
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              maxLength={120}
              placeholder={lang === 'bn' ? 'যেমন: GAU ক্যাম্পাস বা পোর্ট্রেট' : 'e.g. GAU Campus or Portrait'}
              className="w-full h-10 px-3 rounded-xl bg-white dark:bg-[#121f36] border border-[var(--border-hairline)] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#4a5568] dark:text-slate-300 mb-1">
              {t.admin.gallerySection.category}
            </label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              maxLength={60}
              placeholder={t.admin.mediaSection.categoryPlaceholder}
              className="w-full h-10 px-3 rounded-xl bg-white dark:bg-[#121f36] border border-[var(--border-hairline)] text-sm"
            />
          </div>
        </div>

        <label className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl border-2 border-dashed border-[#e7763e]/40 dark:border-[#f3c26b]/40 bg-white/70 dark:bg-[#121f36]/70 cursor-pointer hover:border-[#e7763e]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#fdece2] text-[#e7763e] dark:bg-[#f3c26b]/15 dark:text-[#f3c26b] flex items-center justify-center shrink-0">
              {uploading ? <Upload className="w-5 h-5 animate-bounce" /> : <ImagePlus className="w-5 h-5" />}
            </div>
            <div>
              <p className="text-sm font-semibold text-[#152238] dark:text-[#f6f3ed]">
                {uploading ? t.admin.mediaSection.uploading : t.admin.mediaSection.uploadLabel}
              </p>
              <p className="text-xs text-[#6e798c] dark:text-slate-400">
                {t.admin.mediaSection.compressInfo}
              </p>
            </div>
          </div>
          <input
            type="file"
            accept="image/*"
            disabled={uploading}
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {errorMsg && (
          <p className="text-xs font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 px-3 py-2 rounded-xl">
            {errorMsg}
          </p>
        )}
      </div>

      {/* Media Grid */}
      {mediaList.length === 0 ? (
        <div className="rounded-2xl p-8 text-center border border-[var(--border-hairline)] text-sm text-[#6e798c] dark:text-slate-400">
          {t.admin.mediaSection.emptyMedia}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mediaList.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl overflow-hidden bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] flex flex-col"
            >
              <div className="aspect-[4/3] bg-black/5 overflow-hidden">
                <img
                  src={item.dataUrl}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-semibold text-sm text-[#152238] dark:text-[#f6f3ed] truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#6e798c] dark:text-slate-400 tabular-nums">
                    {Math.round(item.sizeBytes / 1024)} KB · {item.width}×{item.height}
                    {item.category ? ` · ${item.category}` : ''}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => void togglePublic(item)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                      item.isPublic
                        ? 'bg-[#e5f3eb] text-[#1f5c3d] dark:bg-emerald-400/15 dark:text-emerald-300'
                        : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {item.isPublic ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span>
                      {item.isPublic ? t.admin.mediaSection.publicPhoto : t.admin.mediaSection.privatePhoto}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => void removeMedia(item)}
                    title={t.admin.common.delete}
                    className="w-8 h-8 rounded-lg flex items-center justify-center bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

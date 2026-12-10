import { ArrowDown, ArrowUp, Eye, EyeOff, Trash2 } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import type { BiText, IconKey, PastelTone } from '../../types/portfolio';

export function BiInput({
  label,
  value,
  onChange,
  multiline = false,
  maxLength = 600,
}: {
  label: string;
  value: BiText;
  onChange: (next: BiText) => void;
  multiline?: boolean;
  maxLength?: number;
}) {
  const { t } = useApp();

  return (
    <div className="space-y-2">
      <p className="text-xs font-bold uppercase tracking-wider text-[#4a5568] dark:text-slate-300">
        {label}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] font-medium text-[#6e798c] dark:text-slate-400 mb-1">
            {t.admin.common.englishLabel}
          </label>
          {multiline ? (
            <textarea
              rows={3}
              value={value.en}
              maxLength={maxLength}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
              className="w-full p-3 rounded-xl bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] text-sm text-[#152238] dark:text-[#f6f3ed] focus:outline-none focus:ring-2 focus:ring-[#e7763e]/50"
            />
          ) : (
            <input
              type="text"
              value={value.en}
              maxLength={maxLength}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
              className="w-full h-10 px-3 rounded-xl bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] text-sm text-[#152238] dark:text-[#f6f3ed] focus:outline-none focus:ring-2 focus:ring-[#e7763e]/50"
            />
          )}
        </div>
        <div>
          <label className="block text-[11px] font-medium text-[#6e798c] dark:text-slate-400 mb-1">
            {t.admin.common.banglaLabel}
          </label>
          {multiline ? (
            <textarea
              rows={3}
              value={value.bn}
              maxLength={maxLength}
              onChange={(e) => onChange({ ...value, bn: e.target.value })}
              className="w-full p-3 rounded-xl bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] text-sm text-[#152238] dark:text-[#f6f3ed] focus:outline-none focus:ring-2 focus:ring-[#e7763e]/50"
            />
          ) : (
            <input
              type="text"
              value={value.bn}
              maxLength={maxLength}
              onChange={(e) => onChange({ ...value, bn: e.target.value })}
              className="w-full h-10 px-3 rounded-xl bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] text-sm text-[#152238] dark:text-[#f6f3ed] focus:outline-none focus:ring-2 focus:ring-[#e7763e]/50"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function PhotoSelector({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (nextPhotoId: string) => void;
  label?: string;
}) {
  const { mediaList, mediaMap, t } = useApp();
  const currentMedia = value ? mediaMap[value] : undefined;

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-bold uppercase tracking-wider text-[#4a5568] dark:text-slate-300">
        {label || t.admin.common.photo}
      </label>
      <div className="flex items-center gap-3">
        {currentMedia ? (
          <img
            src={currentMedia.dataUrl}
            alt={currentMedia.name}
            referrerPolicy="no-referrer"
            className="w-12 h-12 rounded-xl object-cover border border-[var(--border-hairline)] shrink-0"
          />
        ) : (
          <div className="w-12 h-12 rounded-xl bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] flex items-center justify-center text-[10px] text-[#6e798c] shrink-0">
            SVG
          </div>
        )}
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 h-10 px-3 rounded-xl bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] text-sm text-[#152238] dark:text-[#f6f3ed]"
        >
          <option value="">{t.admin.common.noPhoto}</option>
          {mediaList.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name} ({Math.round(m.sizeBytes / 1024)} KB)
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export function ToneSelector({
  value,
  onChange,
}: {
  value: PastelTone;
  onChange: (tone: PastelTone) => void;
}) {
  const { t, lang } = useApp();
  const options: Array<{ value: PastelTone; en: string; bn: string }> = [
    { value: 'peach', en: 'Soft Peach', bn: 'হালকা পিচ' },
    { value: 'sky', en: 'Sky Blue', bn: 'আকাশি নীল' },
    { value: 'mint', en: 'Soft Mint', bn: 'হালকা মিন্ট' },
    { value: 'blush', en: 'Soft Blush', bn: 'হালকা গোলাপি' },
  ];

  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-wider text-[#4a5568] dark:text-slate-300 mb-1.5">
        {t.admin.common.tone}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as PastelTone)}
        className="w-full h-10 px-3 rounded-xl bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] text-sm text-[#152238] dark:text-[#f6f3ed]"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {lang === 'bn' ? o.bn : o.en}
          </option>
        ))}
      </select>
    </div>
  );
}

export function IconSelector({
  value,
  onChange,
}: {
  value: IconKey;
  onChange: (icon: IconKey) => void;
}) {
  const { t, lang } = useApp();
  const options: Array<{ value: IconKey; en: string; bn: string }> = [
    { value: 'stethoscope', en: 'Stethoscope', bn: 'স্টেথোস্কোপ' },
    { value: 'bookOpen', en: 'Book / Teaching', bn: 'বই / শিক্ষাদান' },
    { value: 'heartPulse', en: 'Animal Health', bn: 'স্বাস্থ্যসেবা' },
    { value: 'megaphone', en: 'Awareness', bn: 'সচেতনতা' },
    { value: 'graduationCap', en: 'Education', bn: 'শিক্ষা' },
    { value: 'award', en: 'Award / GPA', bn: 'সম্মাননা / জিপিএ' },
    { value: 'pawPrint', en: 'Paw / Animal Care', bn: 'প্রাণী যত্ন' },
    { value: 'leaf', en: 'Nature', bn: 'প্রকৃতি' },
    { value: 'sparkles', en: 'Reading / Ideas', bn: 'জ্ঞান ও ভাবনা' },
    { value: 'camera', en: 'Camera', bn: 'ক্যামেরা' },
    { value: 'users', en: 'Community', bn: 'সমাজ' },
    { value: 'compass', en: 'Exploration', bn: 'অন্বেষণ' },
    { value: 'music', en: 'Music', bn: 'সঙ্গীত / গান' },
    { value: 'gamepad', en: 'Gaming', bn: 'গেম' },
    { value: 'plane', en: 'Travel', bn: 'ভ্রমণ' },
    { value: 'heart', en: 'Heart / Care', bn: 'ভালোবাসা ও যত্ন' },
  ];

  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-wider text-[#4a5568] dark:text-slate-300 mb-1.5">
        {t.admin.common.icon}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as IconKey)}
        className="w-full h-10 px-3 rounded-xl bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] text-sm text-[#152238] dark:text-[#f6f3ed]"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {lang === 'bn' ? o.bn : o.en}
          </option>
        ))}
      </select>
    </div>
  );
}

export function ItemToolbar({
  index,
  total,
  visible,
  onMoveUp,
  onMoveDown,
  onToggleVisible,
  onDelete,
}: {
  index: number;
  total: number;
  visible: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onToggleVisible: () => void;
  onDelete: () => void;
}) {
  const { t } = useApp();
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        disabled={index === 0}
        onClick={onMoveUp}
        title={t.admin.common.moveUp}
        className="w-8 h-8 rounded-lg flex items-center justify-center border border-[var(--border-hairline)] bg-[#fbf7f2] dark:bg-[#162540] disabled:opacity-35 cursor-pointer"
      >
        <ArrowUp className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        disabled={index === total - 1}
        onClick={onMoveDown}
        title={t.admin.common.moveDown}
        className="w-8 h-8 rounded-lg flex items-center justify-center border border-[var(--border-hairline)] bg-[#fbf7f2] dark:bg-[#162540] disabled:opacity-35 cursor-pointer"
      >
        <ArrowDown className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        onClick={onToggleVisible}
        className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium cursor-pointer ${
          visible
            ? 'bg-[#e5f3eb] text-[#1f5c3d] dark:bg-emerald-400/15 dark:text-emerald-300'
            : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
        }`}
      >
        {visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
        <span>{visible ? t.admin.common.visible : t.admin.common.hidden}</span>
      </button>
      <button
        type="button"
        onClick={onDelete}
        title={t.admin.common.delete}
        className="w-8 h-8 rounded-lg flex items-center justify-center bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300 hover:bg-rose-100 cursor-pointer"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

export function moveArrayItem<T>(arr: T[], from: number, to: number): T[] {
  if (to < 0 || to >= arr.length) return arr;
  const copy = [...arr];
  const [moved] = copy.splice(from, 1);
  copy.splice(to, 0, moved);
  return copy;
}

import { useState } from 'react';
import { Check, FileDown, Loader2 } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { generateAndDownloadCvPdf } from '../lib/generateCvPdf';

interface DownloadCvButtonProps {
  variant?: 'executive' | 'soft' | 'full';
  className?: string;
}

export function DownloadCvButton({
  variant = 'executive',
  className = '',
}: DownloadCvButtonProps) {
  const { content, lang, t, getMediaUrl } = useApp();
  const [status, setStatus] = useState<'idle' | 'generating' | 'done'>('idle');

  const handleDownload = async () => {
    if (status === 'generating') return;
    setStatus('generating');
    try {
      await generateAndDownloadCvPdf({ content, lang, getMediaUrl });
      setStatus('done');
      window.setTimeout(() => {
        setStatus((prev) => (prev === 'done' ? 'idle' : prev));
      }, 2800);
    } catch (err) {
      console.error('CV PDF generation error:', err);
      setStatus('idle');
    }
  };

  const label =
    status === 'generating'
      ? t.cv.downloadingLabel
      : status === 'done'
        ? t.cv.downloadedLabel
        : t.cv.downloadLabel;

  const styleClass =
    status === 'done'
      ? 'btn-depth-emerald'
      : variant === 'executive'
        ? 'btn-depth-navy'
        : variant === 'soft'
          ? 'btn-soft-terracotta'
          : 'btn-depth-navy w-full justify-center';

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={status === 'generating'}
      title={t.cv.subtitleHint}
      className={`btn-depth ${styleClass} inline-flex items-center gap-2.5 h-12 px-6 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-75 ${className}`}
    >
      {status === 'generating' ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : status === 'done' ? (
        <Check className="w-4 h-4 shrink-0" />
      ) : (
        <FileDown className="w-4 h-4 shrink-0" />
      )}
      <span>{label}</span>
    </button>
  );
}

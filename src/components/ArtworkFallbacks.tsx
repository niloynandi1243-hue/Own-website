import { useState } from 'react';
import { useApp } from '../contexts/AppContext';

export type FallbackKind = 'hero' | 'about' | 'gau' | 'college' | 'school' | 'hobby' | 'banner' | 'gallery';

export function FallbackIllustration({
  kind,
  className = '',
}: {
  kind: FallbackKind;
  className?: string;
}) {
  if (kind === 'hero' || kind === 'about') {
    return (
      <div
        className={`relative w-full h-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#fdece2] via-[#f8f1e7] to-[#e5f3eb] dark:from-[#182947] dark:via-[#121f36] dark:to-[#18303b] ${className}`}
      >
        <svg
          viewBox="0 0 320 360"
          className="w-full h-full max-w-[320px] max-h-[360px]"
          aria-hidden="true"
        >
          <circle cx="160" cy="145" r="96" className="fill-[#f7d6c3]/70 dark:fill-[#f3c26b]/12" />
          <circle cx="220" cy="240" r="65" className="fill-[#cde9d9]/70 dark:fill-emerald-400/10" />
          <path
            d="M84 345 C86 266, 118 232, 160 232 C202 232, 234 266, 236 345 Z"
            className="fill-[#152238] dark:fill-[#1f3356]"
          />
          <circle cx="160" cy="154" r="46" className="fill-[#f3ccb4] dark:fill-[#e2b69b]" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#e5f3eb] via-[#f4efe7] to-[#fdece2] dark:from-[#13292f] dark:via-[#142038] dark:to-[#242136] ${className}`}
    >
      <svg viewBox="0 0 240 180" className="w-full h-full" aria-hidden="true">
        <circle cx="70" cy="75" r="44" className="fill-[#cde9d9]/70 dark:fill-emerald-400/15" />
        <circle cx="165" cy="105" r="48" className="fill-[#f7d8c6]/70 dark:fill-[#f3c26b]/15" />
        <path
          d="M84 122 C84 82, 128 60, 152 84 C166 98, 146 134, 84 122 Z"
          className="fill-[#6db38d]/50 dark:fill-emerald-400/25"
        />
      </svg>
    </div>
  );
}

export function SmartPhoto({
  photoId,
  defaultPhotoUrl,
  imageFit = 'cover',
  alt,
  fallbackKind,
  className = '',
  imgClassName,
}: {
  photoId?: string;
  defaultPhotoUrl?: string;
  imageFit?: 'cover' | 'contain-white';
  alt: string;
  fallbackKind: FallbackKind;
  className?: string;
  imgClassName?: string;
}) {
  const { getMediaUrl } = useApp();
  const [failed, setFailed] = useState(false);
  const uploadedSrc = getMediaUrl(photoId);
  const resolvedDefault =
    defaultPhotoUrl && defaultPhotoUrl.startsWith('/assets/')
      ? `${import.meta.env.BASE_URL}${defaultPhotoUrl.slice(1)}`
      : defaultPhotoUrl;
  const src = uploadedSrc || resolvedDefault;

  if (!src || failed) {
    return <FallbackIllustration kind={fallbackKind} className={className} />;
  }

  const resolvedImgClass =
    imageFit === 'contain-white'
      ? 'w-full h-full object-contain p-3'
      : imgClassName || 'w-full h-full object-cover object-top';

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${
        imageFit === 'contain-white' ? 'bg-white' : ''
      } ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={resolvedImgClass}
      />
    </div>
  );
}

import { useState } from 'react';
import { Sprout } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assetUrl';

interface SafeImageProps {
  src: string | null | undefined;
  alt: string;
  title?: string;
  fallbackTitle?: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  title,
  fallbackTitle,
  className = 'w-full h-full object-cover',
  containerClassName = 'w-full h-full',
  loading = 'lazy',
}: SafeImageProps) {
  const [errored, setErrored] = useState(false);
  const resolvedSrc = resolveAssetUrl(src);

  if (!resolvedSrc || errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EAF7EE] text-[#4B5563] p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <Sprout className="w-8 h-8 text-[#16A34A]/60 mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium text-[#4B5563] max-w-[180px]">
          {fallbackTitle || title || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      title={title}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}

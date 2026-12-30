import { useState } from 'react';
import { Mountain } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#dce2dc] via-[#edf0ec] to-[#cfd8d0] text-pine/70 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Mountain className="h-9 w-9 opacity-60" strokeWidth={1.3} aria-hidden="true" />
        <span className="mt-3 max-w-xs px-4 text-center font-serif text-sm italic text-ink-muted">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-mist-soft ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

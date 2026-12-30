import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../data/sapaContent';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  photos,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  useEffect(() => {
    if (currentIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % photos.length);
      } else if (event.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + photos.length) % photos.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, photos.length, onClose, onNavigate]);

  if (currentIndex === null) return null;
  const photo = photos[currentIndex];
  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d1613]/92 p-4 backdrop-blur-sm sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${photo.figure}: ${photo.alt}`}
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-5xl flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between text-mist/80">
          <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
            <span>
              {currentIndex + 1} / {photos.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>{photo.figure}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex cursor-pointer items-center gap-2 rounded-sm border border-mist/25 px-3 py-1.5 text-xs font-medium text-mist transition-colors hover:bg-mist/10"
            aria-label="Đóng trình xem ảnh"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Đóng</span>
          </button>
        </div>

        <div className="relative overflow-hidden bg-pine">
          <ResilientImage
            src={photo.src}
            alt={photo.alt}
            className="aspect-[16/10] w-full"
            imgClassName="object-contain bg-pine"
          />
          <button
            type="button"
            onClick={() =>
              onNavigate((currentIndex - 1 + photos.length) % photos.length)
            }
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm bg-[#0d1613]/70 text-mist transition-colors hover:bg-[#0d1613]"
            aria-label="Ảnh trước"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate((currentIndex + 1) % photos.length)}
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm bg-[#0d1613]/70 text-mist transition-colors hover:bg-[#0d1613]"
            aria-label="Ảnh tiếp theo"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-2 text-mist sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-serif text-base italic leading-relaxed text-mist/95">
              {photo.caption}
            </p>
            <p className="mt-1 text-xs text-mist/65">
              {photo.location}
              {photo.source ? ` · Tư liệu: ${photo.source}` : ''}
            </p>
          </div>
          <p className="font-mono text-xs text-mist/55">
            Phím ← / → để chuyển ảnh
          </p>
        </div>
      </div>
    </div>
  );
}

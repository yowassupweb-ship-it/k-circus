import { useCallback, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useFocusTrap } from '../lib/hooks';
import type { GalleryPhoto } from '../data/productions';

interface LightboxProps {
  photos: GalleryPhoto[];
  index: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
  label?: string;
}

export function Lightbox({ photos, index, onClose, onIndexChange, label = 'Фотографии спектакля' }: LightboxProps) {
  const active = index >= 0 && index < photos.length;
  const close = useCallback(() => onClose(), [onClose]);
  const trapRef = useFocusTrap(active, close);

  const goPrev = useCallback(() => {
    onIndexChange((index - 1 + photos.length) % photos.length);
  }, [index, photos.length, onIndexChange]);

  const goNext = useCallback(() => {
    onIndexChange((index + 1) % photos.length);
  }, [index, photos.length, onIndexChange]);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [active, goPrev, goNext]);

  if (!active) return null;
  const photo = photos[index];

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${label}: фото ${index + 1} из ${photos.length}`}
      ref={trapRef}
      tabIndex={-1}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="lightbox__bar">
        <span className="lightbox__counter tabular" aria-live="polite">
          {index + 1} / {photos.length}
        </span>
        <button type="button" className="icon-btn icon-btn--on-image" onClick={close} aria-label="Закрыть просмотр">
          <X size={22} aria-hidden="true" />
        </button>
      </div>

      <div className="lightbox__stage" onMouseDown={(event) => event.stopPropagation()}>
        <img key={photo.full} src={photo.full} alt={`${label} — фото ${index + 1}`} className="lightbox__img" />
      </div>

      {photos.length > 1 && (
        <>
          <button
            type="button"
            className="icon-btn icon-btn--on-image lightbox__nav lightbox__nav--prev"
            onClick={goPrev}
            aria-label="Предыдущее фото"
          >
            <ChevronLeft size={26} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-btn icon-btn--on-image lightbox__nav lightbox__nav--next"
            onClick={goNext}
            aria-label="Следующее фото"
          >
            <ChevronRight size={26} aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );
}

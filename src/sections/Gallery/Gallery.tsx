import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { cn } from '../../utils/cn';
import './Gallery.css';

export function Gallery() {
  const { hasAuthenticFacilityGallery, authenticFacilityImages, trainingInMotion } = ASSETS.gallery;

  const items = hasAuthenticFacilityGallery ? authenticFacilityImages : trainingInMotion;
  const headingPrimary = hasAuthenticFacilityGallery ? 'INSIDE' : 'TRAINING';
  const headingAccent = hasAuthenticFacilityGallery ? 'JN FIT&GYM.' : 'IN MOTION.';

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const openLightbox = (index: number) => {
    setZoomed(false);
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setZoomed(false);
  }, []);

  const showPrev = useCallback(() => {
    setZoomed(false);
    setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
  }, [items.length]);

  const showNext = useCallback(() => {
    setZoomed(false);
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <section id="gallery" className="section-shell jn-gallery">
      <div className="container">
        <header className="jn-gallery__header">
          <div className="jn-gallery__title-wrap">
            <span className="section-kicker">
              {hasAuthenticFacilityGallery
                ? '06 · DOLPHIN SQUARE · SECUNDERABAD'
                : '06 · ILLUSTRATIVE TRAINING GALLERY'}
            </span>
            <h2 className="display-heading">
              <span>{headingPrimary}</span>{' '}
              <span className="display-heading--red">{headingAccent}</span>
            </h2>
          </div>

          <p className="jn-gallery__note">
            {hasAuthenticFacilityGallery
              ? 'Take a closer look at our training space in Namalagundu, Secunderabad.'
              : 'Illustrative black-and-red campaign imagery representing strength and conditioning disciplines. Select any frame to inspect full-screen.'}
          </p>
        </header>

        <div
          className={cn(
            'jn-gallery__grid',
            hasAuthenticFacilityGallery && 'jn-gallery__grid--authentic'
          )}
        >
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="jn-gallery__card"
              onClick={() => openLightbox(idx)}
              aria-label={`Open ${item.title} in full-screen viewer`}
            >
              <div className="jn-gallery__media cinema-photo-frame">
                <img
                  src={item.src}
                  srcSet={item.srcSet}
                  sizes={
                    hasAuthenticFacilityGallery
                      ? '(max-width: 767px) 92vw, 440px'
                      : '(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 33vw'
                  }
                  width={item.width}
                  height={item.height}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="jn-gallery__meta-bar">
                <span className="jn-gallery__num">{String(idx + 1).padStart(2, '0')}</span>
                <div className="jn-gallery__meta-text">
                  <span className="jn-gallery__title">{item.title}</span>
                  <span className="jn-gallery__caption">{item.caption}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem && lightboxIndex !== null && (
        <div
          className="jn-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Image viewer: ${activeItem.title}`}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            if (delta > 50) showPrev();
            if (delta < -50) showNext();
            touchStartX.current = null;
          }}
        >
          <div className="jn-lightbox__top">
            <span className="jn-lightbox__counter">
              {String(lightboxIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>

            <div className="jn-lightbox__controls">
              <button
                type="button"
                className="jn-lightbox__btn"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
              >
                {zoomed ? <ZoomOut size={20} /> : <ZoomIn size={20} />}
              </button>
              <button
                ref={closeBtnRef}
                type="button"
                className="jn-lightbox__btn"
                onClick={closeLightbox}
                aria-label="Close image viewer"
              >
                <X size={22} />
              </button>
            </div>
          </div>

          <div className="jn-lightbox__stage">
            <button
              type="button"
              className="jn-lightbox__nav jn-lightbox__nav--prev"
              onClick={showPrev}
              aria-label="Previous image"
            >
              <ChevronLeft size={28} />
            </button>

            <div
              className={cn(
                'jn-lightbox__img-wrap',
                activeItem.isAuthenticFacility && 'jn-lightbox__img-wrap--compact',
                zoomed && 'jn-lightbox__img-wrap--zoomed'
              )}
            >
              <img
                src={activeItem.src}
                width={activeItem.width}
                height={activeItem.height}
                alt={activeItem.alt}
              />
            </div>

            <button
              type="button"
              className="jn-lightbox__nav jn-lightbox__nav--next"
              onClick={showNext}
              aria-label="Next image"
            >
              <ChevronRight size={28} />
            </button>
          </div>

          <div className="jn-lightbox__bottom">
            <p className="jn-lightbox__title">{activeItem.title}</p>
            <p className="jn-lightbox__caption">{activeItem.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}

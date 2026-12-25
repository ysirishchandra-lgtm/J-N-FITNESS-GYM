import { useEffect, useRef, useState } from 'react';
import { BUSINESS_INFO } from '../../config/business';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Button } from '../../components/Buttons/Button';
import './Reviews.css';

export function Reviews() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const targetRating = BUSINESS_INFO.highlights.googleRating;
  const targetCount = BUSINESS_INFO.highlights.googleReviewsCount;

  const [ratingDisplay, setRatingDisplay] = useState<string>(targetRating.toFixed(1));
  const [countDisplay, setCountDisplay] = useState<number>(targetCount);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      setRatingDisplay(targetRating.toFixed(1));
      setCountDisplay(targetCount);
      return;
    }

    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;

        const duration = 380;
        const start = performance.now();
        const startRating = 4.3;
        const startCount = 9;

        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setRatingDisplay((startRating + (targetRating - startRating) * eased).toFixed(1));
          setCountDisplay(Math.round(startCount + (targetCount - startCount) * eased));
          if (t < 1) {
            requestAnimationFrame(step);
          }
        };

        requestAnimationFrame(step);
      },
      { threshold: 0.25 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [reducedMotion, targetCount, targetRating]);

  return (
    <section id="reviews" ref={sectionRef} className="section-shell section-shell--alt jn-reviews">
      <div className="container jn-reviews__grid">
        <div className="jn-reviews__left">
          <span className="section-kicker">07 · GOOGLE LISTING SNAPSHOT</span>
          <h2 className="display-heading jn-reviews__heading">
            <span>WHAT PEOPLE</span>
            <span className="display-heading--red">SAY.</span>
          </h2>
          <p className="jn-reviews__note">
            Supplied rating snapshot from Google Maps for JN FIT&amp;GYM in Namalagundu,
            Secunderabad. Read verified member reviews directly on the Google listing.
          </p>
          <Button
            href={BUSINESS_INFO.contact.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="md"
          >
            VIEW GOOGLE REVIEWS
          </Button>
        </div>

        <div className="jn-reviews__metrics" aria-label="Supplied Google Rating Summary">
          <div className="jn-reviews__metric">
            <div className="jn-reviews__big-num">
              <span>{ratingDisplay}</span>
              <span className="jn-reviews__denom">/{BUSINESS_INFO.highlights.googleRatingMax}</span>
            </div>
            <p className="jn-reviews__label">GOOGLE RATING</p>
          </div>

          <div className="jn-reviews__metric">
            <div className="jn-reviews__big-num">{countDisplay}</div>
            <p className="jn-reviews__label">GOOGLE REVIEWS</p>
            <p className="jn-reviews__sub">Supplied snapshot · Not live synchronized</p>
          </div>
        </div>
      </div>
    </section>
  );
}

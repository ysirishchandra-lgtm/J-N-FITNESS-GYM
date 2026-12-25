import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { BUSINESS_INFO } from '../../config/business';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Button } from '../../components/Buttons/Button';
import './Hero.css';

interface HeroProps {
  onExplorePrograms?: () => void;
  introDone?: boolean;
}

export function Hero({ onExplorePrograms, introDone = true }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = heroRef.current;
    if (!root || reducedMotion || !introDone) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.jn-hero__kicker',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45 },
        0.04
      )
        .fromTo(
          '.jn-hero__support-line',
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.65 },
          0.12
        )
        .fromTo(
          '.jn-hero__impact-line',
          { yPercent: 104, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.08, ease: 'expo.out' },
          0.2
        )
        .fromTo(
          '.jn-hero__media',
          { scale: 1.04, opacity: 0.4 },
          { scale: 1, opacity: 1, duration: 1.0, ease: 'power2.out' },
          0.15
        )
        .fromTo(
          '.jn-hero__desc, .jn-hero__actions, .jn-hero__snapshot',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 },
          0.38
        )
        .fromTo(
          '.jn-hero__scroll',
          { opacity: 0, y: -8 },
          { opacity: 1, y: 0, duration: 0.5 },
          0.6
        );
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion, introDone]);

  const handleExploreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onExplorePrograms) {
      e.preventDefault();
      onExplorePrograms();
    }
  };

  return (
    <section id="hero" ref={heroRef} className="jn-hero" aria-label="JN FIT&GYM Hero Showcase">
      <div className="jn-hero__atmosphere" aria-hidden="true" />

      <div className="jn-hero__media" aria-hidden="true">
        <img
          src={ASSETS.hero.athlete.src}
          srcSet={ASSETS.hero.athlete.srcSet}
          sizes="(max-width: 767px) 100vw, 72vw"
          width={ASSETS.hero.athlete.width}
          height={ASSETS.hero.athlete.height}
          alt={ASSETS.hero.athlete.alt}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="jn-hero__athlete-img"
        />
        <div className="jn-hero__vignette" />
      </div>

      <div className="container jn-hero__container">
        <div className="jn-hero__content">
          <p className="jn-hero__kicker">
            {BUSINESS_INFO.brandName} · NAMALAGUNDU, {BUSINESS_INFO.localityTag}
          </p>

          <h1 className="jn-hero__headline">
            <span className="reveal-mask">
              <span className="jn-hero__support-line">BUILD YOUR LEGACY.</span>
            </span>
            <span className="reveal-mask">
              <span className="jn-hero__impact-line">UNLEASH</span>
            </span>
            <span className="reveal-mask">
              <span className="jn-hero__impact-line">YOUR POWER.</span>
            </span>
          </h1>

          <p className="jn-hero__desc">
            Train with purpose. Build real strength. Move with confidence.
          </p>

          <div className="jn-hero__actions">
            <Button
              href={BUSINESS_INFO.contact.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="lg"
            >
              GET STARTED TODAY
            </Button>

            <a href="#programs" className="jn-hero__secondary-link" onClick={handleExploreClick}>
              <span>EXPLORE PROGRAMS</span>
              <ArrowRight
                size={17}
                strokeWidth={2.2}
                className="jn-hero__secondary-arrow"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="jn-hero__snapshot" aria-label="JN FIT&GYM Key Highlights">
            <div className="jn-hero__stat">
              <span className="jn-hero__stat-val">
                {BUSINESS_INFO.highlights.googleRating}
                <span className="jn-hero__stat-unit">
                  /{BUSINESS_INFO.highlights.googleRatingMax}
                </span>
              </span>
              <span className="jn-hero__stat-label">Google Rating</span>
            </div>

            <div className="jn-hero__stat">
              <span className="jn-hero__stat-val">
                {BUSINESS_INFO.highlights.googleReviewsCount}
              </span>
              <span className="jn-hero__stat-label">Google Reviews</span>
            </div>

            <div className="jn-hero__stat">
              <span className="jn-hero__stat-val">{BUSINESS_INFO.highlights.servicesCount}</span>
              <span className="jn-hero__stat-label">Fitness Services</span>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="jn-hero__scroll" aria-label="Scroll to About section">
        <span className="jn-hero__scroll-text">SCROLL</span>
        <span className="jn-hero__scroll-track" aria-hidden="true">
          <span className="jn-hero__scroll-bar scroll-indicator-line" />
        </span>
      </a>
    </section>
  );
}

import { ASSETS } from '../../config/assets';
import { BUSINESS_INFO } from '../../config/business';
import { Button } from '../../components/Buttons/Button';
import './CtaSection.css';

export function CtaSection() {
  return (
    <section className="jn-cta" aria-label="Join JN FIT&GYM">
      <div className="jn-cta__backdrop" aria-hidden="true">
        <img
          src={ASSETS.cta.backdrop.src}
          srcSet={ASSETS.cta.backdrop.srcSet}
          sizes="100vw"
          width={ASSETS.cta.backdrop.width}
          height={ASSETS.cta.backdrop.height}
          alt={ASSETS.cta.backdrop.alt}
          loading="eager"
          decoding="async"
        />
        <div className="jn-cta__vignette" />
      </div>

      <div className="container jn-cta__content">
        <span className="section-kicker">PADMARAO NAGAR · SECUNDERABAD</span>

        <h2 className="jn-cta__headline">
          <span>YOUR STRONGEST</span>
          <span className="jn-cta__headline-red">SELF STARTS HERE.</span>
        </h2>

        <p className="jn-cta__sub">
          Dolphin Square Building · Namalagundu. Message us directly or step in to begin your
          training.
        </p>

        <div className="jn-cta__actions">
          <Button
            href={BUSINESS_INFO.contact.whatsappDefaultUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="accent"
            size="lg"
          >
            JOIN THE MOVEMENT
          </Button>
          <Button
            href={BUSINESS_INFO.contact.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="lg"
          >
            VISIT THE GYM
          </Button>
        </div>
      </div>
    </section>
  );
}

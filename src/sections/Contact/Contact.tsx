import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { BUSINESS_INFO } from '../../config/business';
import { Button } from '../../components/Buttons/Button';
import './Contact.css';

export function Contact() {
  return (
    <section id="contact" className="section-shell jn-contact">
      <div className="container jn-contact__grid">
        <div className="jn-contact__intro">
          <span className="section-kicker">08 · COME SEE THE GYM</span>
          <h2 className="display-heading jn-contact__heading">
            <span>LET&apos;S GET</span>
            <span className="display-heading--red">STARTED.</span>
          </h2>
          <p className="jn-contact__lead">
            Find us in Padmarao Nagar, Secunderabad. Call or message on WhatsApp for membership
            options, fees and session timings at {BUSINESS_INFO.brandName}.
          </p>

          <div className="jn-contact__buttons">
            <Button
              href={BUSINESS_INFO.contact.telHref}
              variant="primary"
              size="lg"
              icon={<Phone size={18} strokeWidth={2.2} />}
            >
              CALL NOW
            </Button>
            <Button
              href={BUSINESS_INFO.contact.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="accent"
              size="lg"
              icon={<MessageCircle size={18} strokeWidth={2.2} />}
            >
              WHATSAPP
            </Button>
            <Button
              href={BUSINESS_INFO.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              icon={<MapPin size={18} strokeWidth={2.2} />}
            >
              GET DIRECTIONS
            </Button>
          </div>
        </div>

        <div className="jn-contact__details">
          <dl className="jn-contact__panel">
            <div className="jn-contact__block jn-contact__block--location">
              <div>
                <dt className="jn-contact__label">GYM ADDRESS</dt>
                <dd>
                  <address className="jn-contact__address">
                    <strong>{BUSINESS_INFO.brandName}</strong>
                    <br />
                    {BUSINESS_INFO.address.fullFormattedLines.map((line) => (
                      <span key={line}>
                        {line}
                        <br />
                      </span>
                    ))}
                  </address>
                </dd>
              </div>

              <div className="jn-contact__thumb">
                <img
                  src={ASSETS.contact.entrance.src}
                  srcSet={ASSETS.contact.entrance.srcSet}
                  sizes="220px"
                  width={ASSETS.contact.entrance.width}
                  height={ASSETS.contact.entrance.height}
                  alt={ASSETS.contact.entrance.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="jn-contact__block">
              <dt className="jn-contact__label">DIRECT PHONE</dt>
              <dd>
                <a href={BUSINESS_INFO.contact.telHref} className="jn-contact__phone">
                  {BUSINESS_INFO.contact.phoneDisplay}
                </a>
              </dd>
            </div>

            <div className="jn-contact__block">
              <dt className="jn-contact__label">LISTED TIMINGS</dt>
              <dd className="jn-contact__hours">{BUSINESS_INFO.hours.availabilityNote}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

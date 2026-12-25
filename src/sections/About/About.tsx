import { ASSETS } from '../../config/assets';
import { BUSINESS_INFO } from '../../config/business';
import { Button } from '../../components/Buttons/Button';
import { ImageReveal } from '../../components/ImageReveal/ImageReveal';
import './About.css';

export function About() {
  return (
    <section id="about" className="section-shell section-shell--alt jn-about">
      <div className="container jn-about__grid">
        <div className="jn-about__visual">
          <ImageReveal
            asset={ASSETS.about.grip}
            className="jn-about__frame"
            parallax
            sizes="(max-width: 960px) 100vw, 44vw"
          />
        </div>

        <div className="jn-about__content">
          <span className="section-kicker">01 · TRAIN IN NAMALAGUNDU</span>

          <h2 className="display-heading jn-about__heading">
            <span>STRENGTH</span>
            <span className="display-heading--red">STARTS HERE.</span>
          </h2>

          <p className="jn-about__lead">
            Located in Namalagundu, Secunderabad, JN FIT&amp;GYM brings together strength training,
            movement and personal coaching across 17 structured fitness services.
          </p>

          <p className="jn-about__motto">Your goals. Your pace. Your next step.</p>

          <dl className="jn-about__meta">
            <div className="jn-about__meta-row">
              <dt>Address</dt>
              <dd>
                {BUSINESS_INFO.address.building}, {BUSINESS_INFO.address.street}, Secunderabad
                500061
              </dd>
            </div>
            <div className="jn-about__meta-row">
              <dt>Closing Time</dt>
              <dd>
                Listed closing time: {BUSINESS_INFO.hours.listedClosingTime} (enquire directly for
                session schedules)
              </dd>
            </div>
          </dl>

          <div className="jn-about__cta">
            <Button
              href={BUSINESS_INFO.contact.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="md"
            >
              ASK ABOUT MEMBERSHIP
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

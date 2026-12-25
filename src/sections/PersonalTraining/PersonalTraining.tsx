import { ASSETS } from '../../config/assets';
import { buildServiceWhatsAppUrl } from '../../config/business';
import { Button } from '../../components/Buttons/Button';
import { ImageReveal } from '../../components/ImageReveal/ImageReveal';
import './PersonalTraining.css';

export function PersonalTraining() {
  return (
    <section id="personal-training" className="section-shell jn-pt">
      <div className="container jn-pt__grid">
        <div className="jn-pt__content">
          <span className="section-kicker">04 · COACHING &amp; PRIVATE LESSONS</span>

          <h2 className="display-heading jn-pt__heading">
            <span>TRAIN WITH</span>
            <span className="display-heading--red">PURPOSE.</span>
          </h2>

          <p className="jn-pt__lead">Work directly with a trainer.</p>

          <p className="jn-pt__copy">
            Personal Training and Private Lessons are available at JN FIT&amp;GYM for members
            focused on proper lift mechanics, progressive programming and steady accountability.
            Nutrition Consulting is also available to align training with daily habits.
          </p>

          <div className="jn-pt__cta">
            <Button
              href={buildServiceWhatsAppUrl('Personal Training and Private Lessons')}
              target="_blank"
              rel="noopener noreferrer"
              variant="accent"
              size="lg"
            >
              ENQUIRE ABOUT PERSONAL TRAINING
            </Button>
          </div>
        </div>

        <div className="jn-pt__media">
          <ImageReveal
            asset={ASSETS.training.personalTraining}
            className="jn-pt__frame"
            parallax
            sizes="(max-width: 960px) 100vw, 52vw"
          />
        </div>
      </div>
    </section>
  );
}

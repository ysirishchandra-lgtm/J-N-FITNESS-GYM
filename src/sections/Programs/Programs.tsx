import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { buildServiceWhatsAppUrl } from '../../config/business';
import { ALL_17_SERVICES, PROGRAM_CATEGORIES } from '../../config/programs';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { cn } from '../../utils/cn';
import './Programs.css';

export function Programs() {
  const isDesktop = useMediaQuery('(min-width: 960px)');
  const [activeId, setActiveId] = useState(PROGRAM_CATEGORIES[0]!.id);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(PROGRAM_CATEGORIES[0]!.id);

  const activeCategory =
    PROGRAM_CATEGORIES.find((c) => c.id === activeId) ?? PROGRAM_CATEGORIES[0]!;
  const activeImage = ASSETS.programs[activeCategory.imageKey];

  const toggleMobileCategory = (id: string) => {
    setMobileOpenId((prev) => (prev === id ? null : id));
  };

  // Precompute global 1..17 numbering index per service
  const serviceIndexMap = new Map<string, string>();
  ALL_17_SERVICES.forEach((svc, idx) => {
    serviceIndexMap.set(svc.id, String(idx + 1).padStart(2, '0'));
  });

  return (
    <section id="programs" className="section-shell section-shell--alt jn-programs">
      <div className="container">
        <header className="jn-programs__header">
          <div className="jn-programs__title-wrap">
            <span className="section-kicker">03 · CHOOSE HOW YOU TRAIN</span>
            <h2 className="display-heading jn-programs__heading">
              <span>FIND YOUR</span> <span className="display-heading--red">STRENGTH.</span>
            </h2>
          </div>

          <p className="jn-programs__intro">
            Five training disciplines uniting all {ALL_17_SERVICES.length} services at JN
            FIT&amp;GYM. Select any category or service to enquire directly on WhatsApp.
          </p>
        </header>

        {isDesktop ? (
          <div className="jn-programs__desktop">
            <div className="jn-programs__index" role="tablist" aria-label="Program Categories">
              {PROGRAM_CATEGORIES.map((category) => {
                const isSelected = category.id === activeId;
                return (
                  <div
                    key={category.id}
                    className={cn(
                      'jn-programs__cat-row',
                      isSelected && 'jn-programs__cat-row--active'
                    )}
                    onMouseEnter={() => setActiveId(category.id)}
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={`panel-${category.id}`}
                      id={`tab-${category.id}`}
                      className="jn-programs__cat-btn"
                      onFocus={() => setActiveId(category.id)}
                      onClick={() => setActiveId(category.id)}
                    >
                      <span className="jn-programs__cat-index">{category.index}</span>
                      <span className="jn-programs__cat-title">{category.title}</span>
                    </button>

                    <ul
                      className="jn-programs__inline-list"
                      aria-label={`${category.title} services`}
                    >
                      {category.services.map((svc) => (
                        <li key={svc.id}>
                          <a
                            href={buildServiceWhatsAppUrl(svc.name)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="jn-programs__inline-svc"
                          >
                            <span className="jn-programs__inline-num">
                              {serviceIndexMap.get(svc.id)}
                            </span>
                            <span>{svc.name}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            <div
              id={`panel-${activeCategory.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeCategory.id}`}
              className="jn-programs__stage"
            >
              <div className="jn-programs__visual cinema-photo-frame">
                <img
                  key={activeImage.src}
                  src={activeImage.src}
                  srcSet={activeImage.srcSet}
                  sizes="(max-width: 1200px) 52vw, 48vw"
                  width={activeImage.width}
                  height={activeImage.height}
                  alt={activeCategory.imageAlt}
                  loading="eager"
                  decoding="async"
                  className="jn-programs__img"
                />
              </div>

              <div className="jn-programs__stage-meta">
                <span className="jn-programs__stage-kicker">
                  {activeCategory.index} — {activeCategory.subtitle}
                </span>
                <p className="jn-programs__stage-summary">{activeCategory.summary}</p>
              </div>

              <div className="jn-programs__services-list">
                {activeCategory.services.map((service) => (
                  <article key={service.id} className="jn-programs__service-row">
                    <div className="jn-programs__service-info">
                      <div className="jn-programs__service-top">
                        <h3 className="jn-programs__service-name">
                          <span className="jn-programs__service-num">
                            {serviceIndexMap.get(service.id)} —
                          </span>{' '}
                          {service.name}
                        </h3>
                        <span className="jn-programs__service-focus">{service.trainingFocus}</span>
                      </div>
                      <p className="jn-programs__service-desc">{service.shortDescription}</p>
                    </div>
                    <a
                      href={buildServiceWhatsAppUrl(service.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="jn-programs__enquire-link"
                      aria-label={`Enquire about ${service.name} on WhatsApp`}
                    >
                      <span>ENQUIRE</span>
                      <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="jn-programs__mobile">
            {PROGRAM_CATEGORIES.map((category) => {
              const isOpen = mobileOpenId === category.id;
              const catImg = ASSETS.programs[category.imageKey];
              return (
                <div
                  key={category.id}
                  className={cn('jn-programs__m-item', isOpen && 'jn-programs__m-item--open')}
                >
                  <button
                    type="button"
                    className="jn-programs__m-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`mobile-panel-${category.id}`}
                    onClick={() => toggleMobileCategory(category.id)}
                  >
                    <div className="jn-programs__m-trigger-left">
                      <span className="jn-programs__cat-index">{category.index}</span>
                      <div>
                        <span className="jn-programs__m-title">{category.title}</span>
                        <span className="jn-programs__m-sub">{category.subtitle}</span>
                      </div>
                    </div>
                    <ChevronDown
                      size={20}
                      className={cn(
                        'jn-programs__m-chevron',
                        isOpen && 'jn-programs__m-chevron--open'
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen ? (
                    <div id={`mobile-panel-${category.id}`} className="jn-programs__m-panel">
                      <div className="jn-programs__m-visual cinema-photo-frame">
                        <img
                          src={catImg.src}
                          srcSet={catImg.srcSet}
                          sizes="100vw"
                          width={catImg.width}
                          height={catImg.height}
                          alt={category.imageAlt}
                          loading="eager"
                          decoding="async"
                        />
                      </div>
                      <p className="jn-programs__m-summary">{category.summary}</p>
                      <div className="jn-programs__m-services">
                        {category.services.map((service) => (
                          <article key={service.id} className="jn-programs__m-service">
                            <h3 className="jn-programs__service-name">
                              <span className="jn-programs__service-num">
                                {serviceIndexMap.get(service.id)} —
                              </span>{' '}
                              {service.name}
                            </h3>
                            <span className="jn-programs__service-focus">
                              {service.trainingFocus}
                            </span>
                            <p className="jn-programs__service-desc">{service.shortDescription}</p>
                            <a
                              href={buildServiceWhatsAppUrl(service.name)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="jn-programs__m-wa"
                            >
                              <span>ENQUIRE ABOUT {service.name.toUpperCase()}</span>
                              <ArrowUpRight size={15} aria-hidden="true" />
                            </a>
                          </article>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <ul className="jn-programs__m-collapsed-list">
                      {category.services.map((svc) => (
                        <li key={svc.id}>
                          <a
                            href={buildServiceWhatsAppUrl(svc.name)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {svc.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

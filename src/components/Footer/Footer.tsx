import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp } from 'lucide-react';
import { BUSINESS_INFO } from '../../config/business';
import { NAV_ITEMS } from '../../config/navigation';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Wordmark } from '../Wordmark/Wordmark';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  onNavigate?: (href: string) => void;
  onBackToTop?: () => void;
}

export function Footer({ onNavigate, onBackToTop }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const el = footerRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.jn-footer__brand',
        { y: 18 },
        {
          y: 0,
          duration: 0.55,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#') && onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <footer ref={footerRef} className="jn-footer">
      <div className="container">
        <div className="jn-footer__top">
          <div className="jn-footer__brand">
            <Wordmark size="footer" showTag />
          </div>

          <button
            type="button"
            className="jn-footer__top-btn"
            onClick={onBackToTop}
            aria-label="Scroll back to top"
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={16} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>

        <div className="jn-footer__grid">
          <div className="jn-footer__col">
            <span className="jn-footer__col-label">NAVIGATION</span>
            <ul className="jn-footer__links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={item.href} onClick={(e) => handleNavClick(e, item.href)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="jn-footer__col">
            <span className="jn-footer__col-label">LOCATION</span>
            <p className="jn-footer__text">{BUSINESS_INFO.address.shortAddress}</p>
          </div>

          <div className="jn-footer__col">
            <span className="jn-footer__col-label">DIRECT CONTACT</span>
            <ul className="jn-footer__links">
              <li>
                <a href={BUSINESS_INFO.contact.telHref}>{BUSINESS_INFO.contact.phoneDisplay}</a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.contact.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Enquiry
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Maps Directions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="jn-footer__bottom">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.brandName} · {BUSINESS_INFO.category} ·
            Secunderabad, India.
          </p>
          <p>Listed closing time: {BUSINESS_INFO.hours.listedClosingTime}</p>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useRef } from 'react';
import { MapPin, MessageCircle, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../../config/business';
import { NAV_ITEMS } from '../../config/navigation';
import { cn } from '../../utils/cn';
import { Wordmark } from '../Wordmark/Wordmark';
import './MobileMenu.css';

interface MobileMenuProps {
  isOpen: boolean;
  activeId: string;
  onClose: () => void;
  onNavigate?: (href: string) => void;
}

export function MobileMenu({ isOpen, activeId, onClose, onNavigate }: MobileMenuProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#') && onNavigate) {
      e.preventDefault();
      onClose();
      onNavigate(href);
    } else {
      onClose();
    }
  };

  return (
    <div
      id="mobile-navigation-drawer"
      className="jn-mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      <div className="jn-mobile-menu__header">
        <Wordmark size="nav" />
        <button
          ref={closeBtnRef}
          type="button"
          className="jn-mobile-menu__close"
          aria-label="Close navigation menu"
          onClick={onClose}
        >
          <X size={24} strokeWidth={2} />
        </button>
      </div>

      <nav className="jn-mobile-menu__nav" aria-label="Mobile Sections">
        <ul className="jn-mobile-menu__list">
          {NAV_ITEMS.map((item, idx) => (
            <li key={item.id} className="jn-mobile-menu__item">
              <a
                href={item.href}
                className={cn(
                  'jn-mobile-menu__link',
                  activeId === item.id && 'jn-mobile-menu__link--active'
                )}
                onClick={(e) => handleLinkClick(e, item.href)}
              >
                <span className="jn-mobile-menu__index">0{idx + 1}</span>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="jn-mobile-menu__footer">
        <div className="jn-mobile-menu__actions">
          <a
            href={BUSINESS_INFO.contact.whatsappDefaultUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="jn-mobile-menu__action jn-mobile-menu__action--primary"
          >
            <MessageCircle size={18} />
            <span>WHATSAPP ENQUIRY</span>
          </a>
          <a href={BUSINESS_INFO.contact.telHref} className="jn-mobile-menu__action">
            <Phone size={18} />
            <span>CALL {BUSINESS_INFO.contact.phoneDisplay}</span>
          </a>
          <a
            href={BUSINESS_INFO.contact.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="jn-mobile-menu__action"
          >
            <MapPin size={18} />
            <span>DIRECTIONS · SECUNDERABAD</span>
          </a>
        </div>
      </div>
    </div>
  );
}

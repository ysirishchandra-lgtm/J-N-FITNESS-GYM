import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../../config/business';
import './MobileQuickBar.css';

export function MobileQuickBar() {
  return (
    <div className="jn-mobile-bar" role="region" aria-label="Quick Contact Actions">
      <a href={BUSINESS_INFO.contact.telHref} className="jn-mobile-bar__item">
        <Phone size={16} strokeWidth={2.2} aria-hidden="true" />
        <span>Call</span>
      </a>
      <a
        href={BUSINESS_INFO.contact.whatsappDefaultUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="jn-mobile-bar__item jn-mobile-bar__item--accent"
      >
        <MessageCircle size={16} strokeWidth={2.2} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <a
        href={BUSINESS_INFO.contact.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="jn-mobile-bar__item"
      >
        <MapPin size={16} strokeWidth={2.2} aria-hidden="true" />
        <span>Directions</span>
      </a>
    </div>
  );
}

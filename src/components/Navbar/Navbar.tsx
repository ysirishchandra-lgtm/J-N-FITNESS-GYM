import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../../config/business';
import { NAV_ITEMS } from '../../config/navigation';
import { cn } from '../../utils/cn';
import { Button } from '../Buttons/Button';
import { Wordmark } from '../Wordmark/Wordmark';
import { MobileMenu } from '../MobileMenu/MobileMenu';
import './Navbar.css';

interface NavbarProps {
  onNavigate?: (href: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-32% 0px -50% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#') && onNavigate) {
      e.preventDefault();
      setMobileOpen(false);
      onNavigate(href);
    }
  };

  return (
    <>
      <header className={cn('jn-navbar', scrolled && 'jn-navbar--scrolled')}>
        <div className="container jn-navbar__inner">
          <a
            href="#hero"
            className="jn-navbar__brand"
            aria-label="JN FIT&GYM Home"
            onClick={(e) => handleLinkClick(e, '#hero')}
          >
            <Wordmark size="nav" />
          </a>

          <nav className="jn-navbar__nav" aria-label="Primary Navigation">
            <ul className="jn-navbar__list">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={cn('jn-navbar__link', isActive && 'jn-navbar__link--active')}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(e) => handleLinkClick(e, item.href)}
                    >
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="jn-navbar__actions">
            <Button
              href={BUSINESS_INFO.contact.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="accent"
              size="sm"
              className="jn-navbar__cta"
            >
              JOIN NOW
            </Button>

            <button
              type="button"
              className="jn-navbar__hamburger"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={24} strokeWidth={2} /> : <Menu size={24} strokeWidth={2} />}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        activeId={activeId}
        onClose={() => setMobileOpen(false)}
        onNavigate={onNavigate}
      />
    </>
  );
}

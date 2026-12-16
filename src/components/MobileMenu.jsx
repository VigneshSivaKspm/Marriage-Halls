import { useEffect, useRef } from 'react';
import { X, MapPin, Phone } from 'lucide-react';
import BRAND_CONFIG from '../config/brand';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import BrandLogo from './BrandLogo';
import PrimaryButton from './PrimaryButton';
import OrnamentalDivider from './OrnamentalDivider';
import ImageWithFallback from './ImageWithFallback';

export function MobileMenu({ isOpen, onClose, heroThumbSrc }) {
  const closeBtnRef = useRef(null);
  const panelRef = useRef(null);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => closeBtnRef.current?.focus(), 25);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll('a[href], button:not([disabled])');
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLinkClick = () => {
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden bg-[#381720]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile venue navigation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className="ml-auto w-full max-w-md h-full bg-[#F4EBDE] text-[#762C3B] flex flex-col overflow-y-auto shadow-2xl border-l border-[#B18A4E]/45"
      >
        {/* Top Brand Row */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#FBF8F1] border-b border-[#E2D9CC]">
          <BrandLogo size="mobile" showSubtitle />
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md border border-[#E2D9CC] text-[#381720] hover:bg-[#762C3B] hover:text-[#FBF8F1] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-6 flex-1 flex flex-col justify-between gap-6">
          <div>
            {/* Narrow Architectural Venue Photograph */}
            <div className="mb-5 overflow-hidden rounded-[6px] border border-[#B18A4E]/40">
              <ImageWithFallback
                src={heroThumbSrc}
                alt="Architectural interior preview of LEO Marriage Halls"
                aspectRatio="16 / 7"
                fallbackTitle="LEO Celebration Palace"
              />
            </div>

            <nav aria-label="Mobile primary navigation" className="space-y-1">
              {BRAND_CONFIG.navigation.mainLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="block py-3 px-2 font-display text-2xl font-medium text-[#762C3B] hover:text-[#381720] border-b border-[#E2D9CC]/80 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-5">
              <p className="font-body text-xs uppercase tracking-[0.18em] text-[#85622F] mb-2">
                Our Four Venue Concepts
              </p>
              <div className="grid grid-cols-1 gap-1.5">
                {BRAND_CONFIG.navigation.hallsDropdown.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleLinkClick}
                    className="flex items-center justify-between py-2 px-3 rounded-[4px] bg-[#FBF8F1]/80 text-sm font-medium text-[#381720] hover:bg-[#FBF8F1]"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-[#85622F]">{item.meta}</span>
                  </a>
                ))}
              </div>
            </div>

            <OrnamentalDivider className="my-5" />

            <PrimaryButton href="#venue-enquiry" onClick={handleLinkClick} className="w-full">
              Plan a Venue Visit
            </PrimaryButton>
          </div>

          <div className="pt-4 border-t border-[#E2D9CC] text-xs text-[#71645D] space-y-1.5">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#85622F]" strokeWidth={1.6} aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.locationShort} (Illustrative location)</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#85622F]" strokeWidth={1.6} aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.telephone} (Placeholder)</span>
            </div>
            <p className="text-[11px] text-[#85622F] pt-1">
              {BRAND_CONFIG.contact.headerNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MobileMenu;

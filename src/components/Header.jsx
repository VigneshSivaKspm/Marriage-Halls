import { useEffect, useRef, useState } from 'react';
import { ChevronDown, MapPin, Menu, Phone } from 'lucide-react';
import BRAND_CONFIG from '../config/brand';
import { useActiveSection } from '../hooks/useActiveSection';
import BrandLogo from './BrandLogo';
import PrimaryButton from './PrimaryButton';
import MobileMenu from './MobileMenu';

const WATCHED_SECTIONS = [
  'halls',
  'traditional-weddings',
  'facilities',
  'gallery',
  'rental-packages',
  'venue-enquiry',
];

export function Header({ heroThumbSrc }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const activeSection = useActiveSection(WATCHED_SECTIONS);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpenDropdown(null);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-40 w-full bg-[#FBF8F1]/97 backdrop-blur-sm transition-shadow duration-300 ${
          scrolled ? 'shadow-md' : ''
        }`}
      >
        {/* Slim Upper Information Bar */}
        <div
          className={`hidden md:block border-b border-[#E2D9CC] bg-[#F4EBDE]/75 transition-all duration-300 overflow-hidden ${
            scrolled ? 'max-h-0 py-0 opacity-0 border-b-0' : 'max-h-14 py-2 opacity-100'
          }`}
        >
          <div className="leo-container flex items-center justify-between gap-4 text-xs text-[#51212D]">
            <p className="font-body italic text-[#71645D]">
              {BRAND_CONFIG.navigation.topStripStatement}
            </p>
            <div className="flex items-center gap-5 font-body">
              <span className="inline-flex items-center gap-1.5 text-[#392F2B]">
                <MapPin className="w-3.5 h-3.5 text-[#85622F]" strokeWidth={1.6} aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.locationShort}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#392F2B]">
                <Phone className="w-3.5 h-3.5 text-[#85622F]" strokeWidth={1.6} aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.telephone}</span>
                <span className="text-[11px] text-[#85622F]">(Illustrative)</span>
              </span>
              <a
                href="#venue-enquiry"
                className="font-semibold text-[#762C3B] hover:text-[#381720] underline underline-offset-4 decoration-[#B18A4E]"
              >
                Enquire About the Venue
              </a>
            </div>
          </div>
        </div>

        {/* Main Sticky Navigation */}
        <div className="leo-container">
          <div
            className={`flex items-center justify-between gap-4 transition-all duration-300 ${
              scrolled ? 'py-2.5' : 'py-3.5 lg:py-4'
            }`}
          >
            <a href="#top" aria-label="LEO Marriage Halls — Return to top" className="shrink-0">
              <BrandLogo size={scrolled ? 'tablet' : 'desktop'} />
            </a>

            {/* Desktop Navigation */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 xl:gap-8">
              {BRAND_CONFIG.navigation.mainLinks.map((link) => {
                const isActive =
                  activeSection === link.id ||
                  (link.id === 'experiences' && activeSection === 'traditional-weddings') ||
                  (link.id === 'packages' && activeSection === 'rental-packages');

                if (link.hasDropdown) {
                  const items =
                    link.hasDropdown === 'halls'
                      ? BRAND_CONFIG.navigation.hallsDropdown
                      : BRAND_CONFIG.navigation.facilitiesDropdown;
                  const isOpen = openDropdown === link.hasDropdown;

                  return (
                    <div
                      key={link.id}
                      className="relative"
                      onMouseEnter={() => setOpenDropdown(link.hasDropdown)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                        onClick={() =>
                          setOpenDropdown(isOpen ? null : link.hasDropdown)
                        }
                        className={`inline-flex items-center gap-1.5 py-2 font-body text-[14.5px] font-medium transition-colors cursor-pointer ${
                          isActive
                            ? 'text-[#762C3B]'
                            : 'text-[#392F2B] hover:text-[#762C3B]'
                        }`}
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#762C3B]' : 'text-[#85622F]'
                          }`}
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                      </button>
                      {isActive && (
                        <span
                          className="block h-[2px] w-full bg-[#B18A4E] rounded-full"
                          aria-hidden="true"
                        />
                      )}

                      {isOpen && (
                        <div className="absolute left-0 top-full pt-2 w-72 z-50">
                          <div className="rounded-[8px] bg-[#FBF8F1] border border-[#B18A4E]/45 shadow-xl p-2">
                            {items.map((sub) => (
                              <a
                                key={sub.id}
                                href={sub.href}
                                onClick={() => setOpenDropdown(null)}
                                className="flex flex-col px-3.5 py-2.5 rounded-[4px] hover:bg-[#F4EBDE] transition-colors"
                              >
                                <span className="font-body text-sm font-medium text-[#381720]">
                                  {sub.label}
                                </span>
                                {sub.meta && (
                                  <span className="font-body text-[11px] text-[#85622F]">
                                    {sub.meta}
                                  </span>
                                )}
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <div key={link.id} className="relative">
                    <a
                      href={link.href}
                      className={`block py-2 font-body text-[14.5px] font-medium transition-colors ${
                        isActive
                          ? 'text-[#762C3B]'
                          : 'text-[#392F2B] hover:text-[#762C3B]'
                      }`}
                    >
                      {link.label}
                    </a>
                    {isActive && (
                      <span
                        className="block h-[2px] w-full bg-[#B18A4E] rounded-full"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Right CTA & Mobile Trigger */}
            <div className="flex items-center gap-3">
              <div className="hidden lg:block">
                <PrimaryButton
                  href="#venue-enquiry"
                  className="!min-h-[44px] !px-5 !py-2 !text-sm"
                >
                  Plan a Venue Visit
                </PrimaryButton>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open mobile navigation menu"
                aria-expanded={mobileOpen}
                className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[4px] border border-[#B18A4E]/60 text-[#381720] hover:bg-[#F4EBDE] transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Fine Ornamental Brass Divider */}
        <div
          className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#B18A4E]/55 to-transparent"
          aria-hidden="true"
        />
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        heroThumbSrc={heroThumbSrc}
      />
    </>
  );
}

export default Header;

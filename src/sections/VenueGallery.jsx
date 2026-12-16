import { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_FILTERS, GALLERY_ITEMS, GALLERY_NOTICE } from '../data/gallery';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useGalleryNavigation } from '../hooks/useGalleryNavigation';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export function VenueGallery() {
  const [activeFilter, setActiveFilter] = useState('All Spaces');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const closeBtnRef = useRef(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All Spaces') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const visibleItems = useMemo(() => {
    if (showAll || activeFilter !== 'All Spaces') return filteredItems;
    return filteredItems.slice(0, 16);
  }, [filteredItems, showAll, activeFilter]);

  useBodyScrollLock(lightboxOpen);

  const { goNext, goPrev } = useGalleryNavigation({
    isOpen: lightboxOpen,
    itemCount: filteredItems.length,
    currentIndex: lightboxIndex,
    setCurrentIndex: setLightboxIndex,
    onClose: () => setLightboxOpen(false),
  });

  const openLightbox = (itemId) => {
    const idx = filteredItems.findIndex((i) => i.id === itemId);
    setLightboxIndex(idx >= 0 ? idx : 0);
    setLightboxOpen(true);
    setTimeout(() => closeBtnRef.current?.focus(), 30);
  };

  const activeLightboxItem = filteredItems[lightboxIndex] || filteredItems[0];

  return (
    <section
      id="gallery"
      className="bg-[#F4EBDE] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="THE VENUE GALLERY / DISCOVER THE DETAILS"
            title="Beauty in Every Space."
            description="Explore forty-eight representative architectural, ceremonial, dining, accommodation and garden environments across eleven curated themes."
          />
          <p className="font-editorial text-2xl sm:text-3xl text-[#762C3B] shrink-0" data-aos="fade-up">
            A Collection of Beautiful Moments
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div
          className="flex flex-wrap gap-2 mb-8"
          role="group"
          aria-label="Filter gallery by space category"
        >
          {GALLERY_FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setActiveFilter(filter);
                  setLightboxIndex(0);
                }}
                className={`min-h-[40px] px-3.5 py-2 rounded-[4px] text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#762C3B] text-[#FBF8F1] border-[#762C3B]'
                    : 'bg-[#FBF8F1] text-[#381720] border-[#E2D9CC] hover:border-[#B18A4E]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Editorial Asymmetric Architectural Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleItems.map((item, idx) => {
            const isFeature = idx % 7 === 0 && activeFilter === 'All Spaces';
            const isArch = item.aspect === 'portrait';

            return (
              <figure
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={Math.min((idx % 4) * 50, 180)}
                className={`group bg-[#FBF8F1] rounded-[8px] border border-[#E2D9CC] overflow-hidden shadow-sm flex flex-col justify-between ${
                  isFeature ? 'sm:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => openLightbox(item.id)}
                  aria-label={`Open ${item.title} in gallery preview`}
                  className="relative w-full text-left overflow-hidden cursor-pointer block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#762C3B]"
                >
                  <div className={isArch ? 'arch-frame-soft m-3 mb-0 border border-[#B18A4E]/40' : ''}>
                    <ImageWithFallback
                      src={item.src}
                      alt={`${item.title} — ${item.category}`}
                      aspectRatio={isFeature ? '16 / 9' : isArch ? '4 / 5' : '4 / 3'}
                      className="venue-img-zoom"
                    />
                  </div>
                  <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#381720]/75 text-[#FBF8F1] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="px-4 py-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-display text-base font-semibold text-[#381720] truncate">
                      {item.title}
                    </p>
                    <p className="text-[11px] uppercase tracking-wider text-[#85622F]">
                      {item.category}
                    </p>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Toggle Show All 48 Items */}
        {activeFilter === 'All Spaces' && filteredItems.length > 16 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="min-h-[48px] px-7 py-3 rounded-[4px] bg-[#762C3B] text-[#FBF8F1] font-body text-sm font-semibold hover:bg-[#51212D] transition-colors cursor-pointer"
            >
              {showAll
                ? 'Show Compact Gallery View (16 Photos)'
                : `Explore Complete Gallery (${filteredItems.length} Spaces)`}
            </button>
          </div>
        )}

        <div className="mt-8">
          <DemoNotice>{GALLERY_NOTICE}</DemoNotice>
        </div>
      </div>

      {/* Accessible Lightbox */}
      {lightboxOpen && activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#381720]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Venue gallery lightbox"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxOpen(false);
          }}
        >
          <div className="relative w-full max-w-5xl bg-[#FBF8F1] rounded-[12px] border border-[#B18A4E]/55 overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#F4EBDE] border-b border-[#E2D9CC]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#85622F] font-semibold">
                  {activeLightboxItem.category} &bull; {lightboxIndex + 1} of {filteredItems.length}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#381720]">
                  {activeLightboxItem.title}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close gallery lightbox"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md border border-[#E2D9CC] bg-[#FBF8F1] text-[#381720] hover:bg-[#762C3B] hover:text-[#FBF8F1] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#381720]">
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.title}
                className="w-full max-h-[70vh] object-contain mx-auto block"
              />
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous gallery image"
                className="absolute left-3 top-1/2 -translate-y-1/2 min-w-[46px] min-h-[46px] rounded-full bg-[#FBF8F1]/90 text-[#381720] hover:bg-[#762C3B] hover:text-[#FBF8F1] inline-flex items-center justify-center shadow-lg cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next gallery image"
                className="absolute right-3 top-1/2 -translate-y-1/2 min-w-[46px] min-h-[46px] rounded-full bg-[#FBF8F1]/90 text-[#381720] hover:bg-[#762C3B] hover:text-[#FBF8F1] inline-flex items-center justify-center shadow-lg cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="px-5 py-3 bg-[#FBF8F1] border-t border-[#E2D9CC] text-xs text-[#71645D]">
              {GALLERY_NOTICE}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default VenueGallery;

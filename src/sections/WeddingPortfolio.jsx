import { useMemo, useState } from 'react';
import { CELEBRATION_PORTFOLIO, PORTFOLIO_DISCLAIMER } from '../data/celebrationPortfolio';
import { MARRIAGE_HALLS } from '../data/marriageHalls';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import InformationDialog from '../components/InformationDialog';
import PrimaryButton from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';

export function WeddingPortfolio() {
  const [venueFilter, setVenueFilter] = useState('all');
  const [activeConcept, setActiveConcept] = useState(null);

  const featured = useMemo(
    () => CELEBRATION_PORTFOLIO.filter((c) => c.featured),
    []
  );

  const supporting = useMemo(() => {
    const base = CELEBRATION_PORTFOLIO.filter((c) => !c.featured);
    if (venueFilter === 'all') return base;
    return base.filter((c) => c.venueId === venueFilter);
  }, [venueFilter]);

  return (
    <section
      id="wedding-portfolio"
      className="bg-[#FBF8F1] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="WEDDING STORIES / BEAUTIFUL CELEBRATION INSPIRATION"
            title="Every Celebration Has Its Own Beautiful Story."
          />
          <p className="font-editorial text-2xl sm:text-3xl text-[#762C3B] shrink-0" data-aos="fade-up">
            Celebrations We Imagine
          </p>
        </div>

        {/* 4 Dominant Featured Celebration Concepts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-14">
          {featured.map((item, idx) => {
            const asset = ASSET_MANIFEST[item.assetKey];
            return (
              <article
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={Math.min(idx * 65, 220)}
                className="group bg-[#FFFFFF] rounded-[10px] border border-[#E2D9CC] overflow-hidden shadow-md flex flex-col"
              >
                <div className="overflow-hidden">
                  <ImageWithFallback
                    src={asset?.src}
                    alt={asset?.alt || item.title}
                    aspectRatio={idx % 2 === 0 ? '16 / 10' : '3 / 2'}
                    className="venue-img-zoom"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold">
                      <span>{item.venueName}</span>
                      <span>{item.styleLabel}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#381720] mt-2">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#71645D] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveConcept(item)}
                      className="font-body text-sm font-semibold text-[#762C3B] hover:text-[#381720] underline underline-offset-4 decoration-[#B18A4E] cursor-pointer py-1"
                    >
                      Explore Celebration Concept &rarr;
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* 12 Supporting Celebration Concepts with Venue Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <p className="font-display text-xl font-semibold text-[#381720]">
            Supporting Celebration Scenarios
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter celebration concepts by venue">
            <button
              type="button"
              aria-pressed={venueFilter === 'all'}
              onClick={() => setVenueFilter('all')}
              className={`min-h-[38px] px-3 py-1.5 rounded-[4px] text-xs font-medium border cursor-pointer ${
                venueFilter === 'all'
                  ? 'bg-[#762C3B] text-[#FBF8F1] border-[#762C3B]'
                  : 'bg-[#FFFFFF] text-[#392F2B] border-[#E2D9CC]'
              }`}
            >
              All Venues (12)
            </button>
            {MARRIAGE_HALLS.map((h) => (
              <button
                key={h.id}
                type="button"
                aria-pressed={venueFilter === h.id}
                onClick={() => setVenueFilter(h.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-[4px] text-xs font-medium border cursor-pointer ${
                  venueFilter === h.id
                    ? 'bg-[#762C3B] text-[#FBF8F1] border-[#762C3B]'
                    : 'bg-[#FFFFFF] text-[#392F2B] border-[#E2D9CC]'
                }`}
              >
                {h.shortName}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {supporting.map((item, idx) => {
            const asset = ASSET_MANIFEST[item.assetKey];
            return (
              <article
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={Math.min((idx % 4) * 55, 200)}
                className="group bg-[#FFFFFF] rounded-[8px] border border-[#E2D9CC] overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <ImageWithFallback
                    src={asset?.src}
                    alt={asset?.alt || item.title}
                    aspectRatio="4 / 3"
                    className="venue-img-zoom"
                  />
                  <div className="p-4">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#85622F] font-semibold">
                      {item.venueName}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-[#381720] mt-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#71645D] mt-1">{item.styleLabel}</p>
                  </div>
                </div>
                <div className="px-4 pb-4">
                  <button
                    type="button"
                    onClick={() => setActiveConcept(item)}
                    className="text-xs font-semibold text-[#762C3B] hover:text-[#381720] underline underline-offset-4 decoration-[#B18A4E] cursor-pointer"
                  >
                    View Concept Details
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8">
          <DemoNotice>{PORTFOLIO_DISCLAIMER}</DemoNotice>
        </div>
      </div>

      {/* Celebration Detail Dialog */}
      <InformationDialog
        isOpen={Boolean(activeConcept)}
        onClose={() => setActiveConcept(null)}
        title={activeConcept?.title || ''}
        subtitle={
          activeConcept
            ? `${activeConcept.venueName} · ${activeConcept.styleLabel}`
            : ''
        }
        maxWidthClass="max-w-3xl"
      >
        {activeConcept && (
          <div className="space-y-5">
            <div className="rounded-[8px] overflow-hidden border border-[#E2D9CC]">
              <ImageWithFallback
                src={ASSET_MANIFEST[activeConcept.assetKey]?.src}
                alt={ASSET_MANIFEST[activeConcept.assetKey]?.alt || activeConcept.title}
                aspectRatio="16 / 10"
              />
            </div>

            <p className="text-[#392F2B] leading-relaxed">{activeConcept.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F4EBDE]/75 p-4 rounded-[8px] border border-[#E2D9CC] text-sm">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#85622F] font-semibold">
                  Associated Venue Concept
                </p>
                <p className="font-semibold text-[#381720] mt-0.5">{activeConcept.venueName}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#85622F] font-semibold">
                  Wedding Theme Reference
                </p>
                <p className="font-semibold text-[#381720] mt-0.5">{activeConcept.themeName}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#85622F] font-semibold">
                  Related Stage Decoration
                </p>
                <p className="font-semibold text-[#381720] mt-0.5">{activeConcept.stageTitle}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#85622F] font-semibold">
                  Venue Arrangement Concept
                </p>
                <p className="text-[#392F2B] mt-0.5">{activeConcept.arrangementConcept}</p>
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-[#85622F] font-semibold mb-1">
                Decorative Inspiration
              </p>
              <p className="text-sm text-[#71645D]">{activeConcept.decorativeInspiration}</p>
            </div>

            <DemoNotice>{PORTFOLIO_DISCLAIMER}</DemoNotice>

            <div className="flex justify-end">
              <PrimaryButton variant="secondary" onClick={() => setActiveConcept(null)} showIcon={false}>
                Close Concept
              </PrimaryButton>
            </div>
          </div>
        )}
      </InformationDialog>
    </section>
  );
}

export default WeddingPortfolio;

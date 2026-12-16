import { useState } from 'react';
import { MARRIAGE_HALLS, VENUE_SPECIFICATION_NOTICE } from '../data/marriageHalls';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { formatINR, formatNumberIN } from '../utils/formatPrice';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import PrimaryButton from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';
import VenueDetailDialog from '../components/VenueDetailDialog';

function SpecPlaque({ label, value }) {
  return (
    <div className="border-l-2 border-[#B18A4E]/60 pl-3.5 py-0.5">
      <p className="font-body text-[11px] uppercase tracking-[0.14em] text-[#85622F]">{label}</p>
      <p className="font-display text-lg sm:text-xl font-semibold text-[#381720] mt-0.5">{value}</p>
    </div>
  );
}

export function MarriageHallCollection({ onSelectVenueForEnquiry }) {
  const [activeVenue, setActiveVenue] = useState(null);

  const [rajMahal, lotusMahal, heritageMandapam, gardenPavilion] = MARRIAGE_HALLS;

  return (
    <section id="halls" className="bg-[#FBF8F1] leo-section-pad">
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="OUR VENUES / FOUR DISTINCT CELEBRATION EXPERIENCES"
            title="Find the Perfect Setting for Your Special Day."
            description="From grand traditional weddings and elegant receptions to intimate ceremonies and open-air celebrations, explore four fictional venue concepts designed around different celebration styles and guest requirements."
          />
          <p className="font-editorial text-2xl sm:text-3xl text-[#762C3B] shrink-0" data-aos="fade-up">
            The LEO Celebration Collection
          </p>
        </div>

        {/* Venue 01 — Dominant Full-Width Feature: The Grand Raj Mahal */}
        <article
          id="venue-grand-raj-mahal"
          data-aos="fade-up"
          className="group rounded-[10px] overflow-hidden border border-[#E2D9CC] bg-[#FFFFFF] shadow-lg mb-16"
        >
          <div className="relative">
            <ImageWithFallback
              src={ASSET_MANIFEST[rajMahal.primaryAssetKey]?.src}
              alt={ASSET_MANIFEST[rajMahal.primaryAssetKey]?.alt}
              aspectRatio="16 / 9"
              className="max-h-[600px] venue-img-zoom"
              fallbackTitle={rajMahal.name}
            />
            <div className="absolute top-5 left-5 bg-[#381720]/90 text-[#FBF8F1] px-4 py-1.5 rounded-[4px] border border-[#B18A4E]/50 text-xs uppercase tracking-[0.18em]">
              Venue 01 · {rajMahal.environmentType} Flagship Concept
            </div>
          </div>

          <div className="p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6">
                <p className="font-body text-xs uppercase tracking-[0.18em] text-[#85622F] font-semibold">
                  {rajMahal.positioning}
                </p>
                <h3 className="text-venue-title font-semibold text-[#381720] mt-2">
                  {rajMahal.name}
                </h3>
                <p className="mt-4 text-[#71645D] leading-relaxed">{rajMahal.description}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {rajMahal.suggestedEvents.map((ev) => (
                    <span
                      key={ev}
                      className="px-3 py-1 rounded-[4px] bg-[#F4EBDE] text-[#51212D] text-xs font-medium border border-[#E2D9CC]"
                    >
                      {ev}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 bg-[#FBF8F1] p-5 rounded-[8px] border border-[#E2D9CC]">
                  <SpecPlaque label="Seated Audience" value={`${formatNumberIN(rajMahal.seatedCapacity)} guests`} />
                  <SpecPlaque label="Floating Audience" value={`${formatNumberIN(rajMahal.floatingCapacity)} guests`} />
                  <SpecPlaque label="Main Hall Area" value={rajMahal.areaLabel} />
                  <SpecPlaque label="Dining Capacity" value={`${formatNumberIN(rajMahal.diningCapacity)} / sitting`} />
                  <SpecPlaque label="Preparation Rooms" value={rajMahal.preparationRooms} />
                  <SpecPlaque label="Sample Full-Day" value={formatINR(rajMahal.fullDayRentalFee)} />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex gap-2">
                    {[ASSET_MANIFEST.rajMahalChandelier, ASSET_MANIFEST.rajMahalStage, ASSET_MANIFEST.rajMahalDining].map(
                      (thumb, i) => (
                        <div key={i} className="w-16 h-12 rounded-[4px] overflow-hidden border border-[#E2D9CC]">
                          <ImageWithFallback src={thumb.src} alt={thumb.alt} aspectRatio="4 / 3" />
                        </div>
                      )
                    )}
                  </div>
                  <PrimaryButton onClick={() => setActiveVenue(rajMahal)}>
                    Explore The Grand Raj Mahal
                  </PrimaryButton>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Venue 02 — Alternating Editorial Composition: The Lotus Mahal */}
        <article
          id="venue-lotus-mahal"
          data-aos="fade-up"
          className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16 pb-16 border-b border-[#E2D9CC]"
        >
          <div className="lg:col-span-7">
            <div className="rounded-[8px] overflow-hidden border border-[#E2D9CC] shadow-md">
              <ImageWithFallback
                src={ASSET_MANIFEST[lotusMahal.primaryAssetKey]?.src}
                alt={ASSET_MANIFEST[lotusMahal.primaryAssetKey]?.alt}
                aspectRatio="3 / 2"
                className="venue-img-zoom"
                fallbackTitle={lotusMahal.name}
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <p className="font-body text-xs uppercase tracking-[0.18em] text-[#85622F] font-semibold">
              Venue 02 · {lotusMahal.environmentType} Reception Concept
            </p>
            <h3 className="text-venue-title font-semibold text-[#381720]">{lotusMahal.name}</h3>
            <p className="text-sm font-medium text-[#762C3B]">{lotusMahal.positioning}</p>
            <p className="text-[#71645D] leading-relaxed">{lotusMahal.description}</p>

            <div className="grid grid-cols-2 gap-4 bg-[#F4EBDE]/75 p-5 rounded-[8px] border border-[#E2D9CC]">
              <SpecPlaque label="Seated Audience" value={`${formatNumberIN(lotusMahal.seatedCapacity)} guests`} />
              <SpecPlaque label="Floating Audience" value={`${formatNumberIN(lotusMahal.floatingCapacity)} guests`} />
              <SpecPlaque label="Main Hall Area" value={lotusMahal.areaLabel} />
              <SpecPlaque label="Dining Capacity" value={`${formatNumberIN(lotusMahal.diningCapacity)} / sitting`} />
              <SpecPlaque label="Air Conditioning" value="Illustrative A/C" />
              <SpecPlaque label="Sample Full-Day" value={formatINR(lotusMahal.fullDayRentalFee)} />
            </div>

            <PrimaryButton onClick={() => setActiveVenue(lotusMahal)}>
              Explore The Lotus Mahal
            </PrimaryButton>
          </div>
        </article>

        {/* Venue 03 — Reversed Editorial Composition: The Heritage Mandapam */}
        <article
          id="venue-heritage-mandapam"
          data-aos="fade-up"
          className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16 pb-16 border-b border-[#E2D9CC]"
        >
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-5">
            <p className="font-body text-xs uppercase tracking-[0.18em] text-[#85622F] font-semibold">
              Venue 03 · {heritageMandapam.environmentType} Ceremonial Concept
            </p>
            <h3 className="text-venue-title font-semibold text-[#381720]">
              {heritageMandapam.name}
            </h3>
            <p className="text-sm font-medium text-[#762C3B]">{heritageMandapam.positioning}</p>
            <p className="text-[#71645D] leading-relaxed">{heritageMandapam.description}</p>

            <div className="grid grid-cols-2 gap-4 bg-[#F4EBDE]/75 p-5 rounded-[8px] border border-[#E2D9CC]">
              <SpecPlaque label="Seated Audience" value={`${formatNumberIN(heritageMandapam.seatedCapacity)} guests`} />
              <SpecPlaque label="Floating Audience" value={`${formatNumberIN(heritageMandapam.floatingCapacity)} guests`} />
              <SpecPlaque label="Main Hall Area" value={heritageMandapam.areaLabel} />
              <SpecPlaque label="Dining Capacity" value={`${formatNumberIN(heritageMandapam.diningCapacity)} / sitting`} />
              <SpecPlaque label="Preparation Rooms" value="2 room concepts" />
              <SpecPlaque label="Sample Full-Day" value={formatINR(heritageMandapam.fullDayRentalFee)} />
            </div>

            <PrimaryButton onClick={() => setActiveVenue(heritageMandapam)}>
              Explore The Heritage Mandapam
            </PrimaryButton>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="arch-frame-soft arch-brass-outline border border-[#B18A4E]/45 shadow-md">
              <ImageWithFallback
                src={ASSET_MANIFEST[heritageMandapam.primaryAssetKey]?.src}
                alt={ASSET_MANIFEST[heritageMandapam.primaryAssetKey]?.alt}
                aspectRatio="3 / 2"
                className="venue-img-zoom"
                fallbackTitle={heritageMandapam.name}
              />
            </div>
          </div>
        </article>

        {/* Venue 04 — Immersive Landscape Feature: The Garden Pavilion */}
        <article
          id="venue-garden-pavilion"
          data-aos="fade-up"
          className="group rounded-[10px] overflow-hidden border border-[#45675B]/30 bg-[#E5EDE5]/65 shadow-md"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative">
              <ImageWithFallback
                src={ASSET_MANIFEST[gardenPavilion.primaryAssetKey]?.src}
                alt={ASSET_MANIFEST[gardenPavilion.primaryAssetKey]?.alt}
                aspectRatio="16 / 10"
                className="h-full venue-img-zoom"
                fallbackTitle={gardenPavilion.name}
              />
              <div className="absolute top-4 left-4 bg-[#29493E]/90 text-[#FBF8F1] px-3.5 py-1.5 rounded-[4px] text-xs uppercase tracking-[0.18em]">
                Venue 04 · Outdoor Garden Concept
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-9 flex flex-col justify-between gap-6">
              <div>
                <p className="font-body text-xs uppercase tracking-[0.18em] text-[#29493E] font-semibold">
                  {gardenPavilion.positioning}
                </p>
                <h3 className="text-venue-title font-semibold text-[#29493E] mt-2">
                  {gardenPavilion.name}
                </h3>
                <p className="mt-3 text-[#392F2B] leading-relaxed">{gardenPavilion.description}</p>

                <div className="mt-6 grid grid-cols-2 gap-4 bg-[#FBF8F1] p-4 rounded-[8px] border border-[#45675B]/25">
                  <SpecPlaque label="Seated Audience" value={`${formatNumberIN(gardenPavilion.seatedCapacity)} guests`} />
                  <SpecPlaque label="Floating Audience" value={`${formatNumberIN(gardenPavilion.floatingCapacity)} guests`} />
                  <SpecPlaque label="Illustrative Event Area" value={gardenPavilion.areaLabel} />
                  <SpecPlaque label="Dining Capacity" value={`${formatNumberIN(gardenPavilion.diningCapacity)} / sitting`} />
                  <SpecPlaque label="Air Conditioning" value="N/A (Open-Air)" />
                  <SpecPlaque label="Sample Full-Day" value={formatINR(gardenPavilion.fullDayRentalFee)} />
                </div>
              </div>

              <div>
                <PrimaryButton onClick={() => setActiveVenue(gardenPavilion)}>
                  Explore The Garden Pavilion
                </PrimaryButton>
              </div>
            </div>
          </div>
        </article>

        <div className="mt-10">
          <DemoNotice>{VENUE_SPECIFICATION_NOTICE}</DemoNotice>
        </div>
      </div>

      <VenueDetailDialog
        venue={activeVenue}
        isOpen={Boolean(activeVenue)}
        onClose={() => setActiveVenue(null)}
        onSelectForEnquiry={(venueId) => onSelectVenueForEnquiry?.(venueId)}
      />
    </section>
  );
}

export default MarriageHallCollection;

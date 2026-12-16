import { CheckCircle2, Snowflake, Users, Utensils, DoorOpen, Maximize2 } from 'lucide-react';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { RENTAL_PACKAGES } from '../data/rentalPackages';
import { formatINR, formatNumberIN } from '../utils/formatPrice';
import InformationDialog from '../components/InformationDialog';
import ImageWithFallback from '../components/ImageWithFallback';
import PrimaryButton from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';

export function VenueDetailDialog({ venue, isOpen, onClose, onSelectForEnquiry }) {
  if (!venue) return null;

  const relatedPackages = RENTAL_PACKAGES.filter((p) => p.venueId === venue.id);
  const primaryImg = ASSET_MANIFEST[venue.primaryAssetKey];

  return (
    <InformationDialog
      isOpen={isOpen}
      onClose={onClose}
      title={venue.name}
      subtitle={`${venue.environmentType} Venue Concept · ${venue.atmosphereTag}`}
      maxWidthClass="max-w-4xl"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-7 rounded-[8px] overflow-hidden border border-[#E2D9CC]">
            <ImageWithFallback
              src={primaryImg?.src}
              alt={primaryImg?.alt || venue.name}
              aspectRatio="16 / 10"
              fallbackTitle={venue.name}
            />
          </div>
          <div className="md:col-span-5 space-y-3 bg-[#F4EBDE]/70 p-4 rounded-[8px] border border-[#E2D9CC]">
            <p className="font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold">
              Illustrative Hall Specifications
            </p>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between border-b border-[#E2D9CC] pb-2">
                <span className="inline-flex items-center gap-2 text-[#71645D]">
                  <Users className="w-4 h-4 text-[#762C3B]" strokeWidth={1.5} aria-hidden="true" />
                  Seated Audience
                </span>
                <span className="font-semibold text-[#381720]">{formatNumberIN(venue.seatedCapacity)} guests</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#E2D9CC] pb-2">
                <span className="inline-flex items-center gap-2 text-[#71645D]">
                  <Users className="w-4 h-4 text-[#85622F]" strokeWidth={1.5} aria-hidden="true" />
                  Floating Audience
                </span>
                <span className="font-semibold text-[#381720]">{formatNumberIN(venue.floatingCapacity)} guests</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#E2D9CC] pb-2">
                <span className="inline-flex items-center gap-2 text-[#71645D]">
                  <Maximize2 className="w-4 h-4 text-[#85622F]" strokeWidth={1.5} aria-hidden="true" />
                  Hall Area
                </span>
                <span className="font-semibold text-[#381720]">{venue.areaLabel}</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#E2D9CC] pb-2">
                <span className="inline-flex items-center gap-2 text-[#71645D]">
                  <Utensils className="w-4 h-4 text-[#85622F]" strokeWidth={1.5} aria-hidden="true" />
                  Dining per Sitting
                </span>
                <span className="font-semibold text-[#381720]">{formatNumberIN(venue.diningCapacity)} guests</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#E2D9CC] pb-2">
                <span className="inline-flex items-center gap-2 text-[#71645D]">
                  <Snowflake className="w-4 h-4 text-[#85622F]" strokeWidth={1.5} aria-hidden="true" />
                  Climate Concept
                </span>
                <span className="font-medium text-[#381720] text-right">{venue.airConditioned ? 'Illustrative A/C' : 'Outdoor Open-Air'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-[#71645D]">
                  <DoorOpen className="w-4 h-4 text-[#85622F]" strokeWidth={1.5} aria-hidden="true" />
                  Preparation Rooms
                </span>
                <span className="font-medium text-[#381720] text-right">{venue.preparationRooms}</span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-[16px] leading-relaxed text-[#392F2B]">{venue.description}</p>

        {/* Representative Gallery Strip */}
        {venue.galleryAssetKeys?.length > 1 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {venue.galleryAssetKeys.slice(1).map((key) => {
              const asset = ASSET_MANIFEST[key];
              if (!asset) return null;
              return (
                <div key={key} className="rounded-[6px] overflow-hidden border border-[#E2D9CC]">
                  <ImageWithFallback src={asset.src} alt={asset.alt} aspectRatio="16 / 10" />
                </div>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-display text-lg font-semibold text-[#381720] mb-3">
              Representative Facilities &amp; Highlights
            </h4>
            <ul className="space-y-2 text-sm text-[#392F2B]">
              {venue.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#45675B] shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-[#381720] mb-3">
              Suitable Celebration Concepts
            </h4>
            <ul className="space-y-2 text-sm text-[#392F2B] mb-5">
              {venue.suggestedEvents.map((ev) => (
                <li key={ev} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B18A4E]" aria-hidden="true" />
                  <span>{ev}</span>
                </li>
              ))}
            </ul>

            <h4 className="font-display text-lg font-semibold text-[#381720] mb-2">
              Illustrative Rental Packages
            </h4>
            <div className="space-y-2">
              {relatedPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-[6px] bg-[#F4EBDE]/80 border border-[#E2D9CC] text-sm"
                >
                  <div>
                    <p className="font-semibold text-[#381720]">{pkg.title}</p>
                    <p className="text-xs text-[#71645D]">{pkg.durationLabel}</p>
                  </div>
                  <p className="font-display text-lg font-semibold text-[#762C3B]">
                    {formatINR(pkg.baseRentalFee)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-[#FFFFFF] p-4 rounded-[8px] border border-[#E2D9CC]">
          <h4 className="font-display text-base font-semibold text-[#381720] mb-2">
            Relevant Venue Policy Notes
          </h4>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#71645D]">
            {venue.policiesSummary.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>

        <DemoNotice>{venue.disclaimer}</DemoNotice>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-2">
          <PrimaryButton variant="secondary" onClick={onClose} showIcon={false}>
            Close Preview
          </PrimaryButton>
          <PrimaryButton
            variant="primary"
            onClick={() => {
              onSelectForEnquiry(venue.id);
              onClose();
            }}
          >
            Preview Enquiry for {venue.shortName}
          </PrimaryButton>
        </div>
      </div>
    </InformationDialog>
  );
}

export default VenueDetailDialog;

import { useState } from 'react';
import { CheckCircle2, RotateCcw, AlertCircle } from 'lucide-react';
import { MARRIAGE_HALLS } from '../data/marriageHalls';
import { getPackageByVenueAndDuration } from '../data/rentalPackages';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { formatINR } from '../utils/formatPrice';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import PrimaryButton from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';

export function RentalComparisonSection({ onSelectPackageForEnquiry }) {
  const [venueId, setVenueId] = useState('lotus-mahal');
  const [durationType, setDurationType] = useState('full');

  const selectedHall = MARRIAGE_HALLS.find((h) => h.id === venueId) || MARRIAGE_HALLS[1];
  const selectedPkg = getPackageByVenueAndDuration(venueId, durationType);
  const hallAsset = ASSET_MANIFEST[selectedHall.primaryAssetKey];

  const handleReset = () => {
    setVenueId('lotus-mahal');
    setDurationType('full');
  };

  return (
    <section
      id="rental-comparison"
      className="bg-[#FBF8F1] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="YOUR VENUE RENTAL PREVIEW"
            title="Understand the Different Venue Rental Concepts."
            description="Review fixed fictional venue rental fees, sample durations and clear exclusions for any of the four venue concepts."
          />
        </div>

        <div
          className="bg-[#FFFFFF] rounded-[10px] border border-[#B18A4E]/45 shadow-md p-6 sm:p-9"
          data-aos="fade-up"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Static Selection Controls */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold mb-3">
                  1. Select Marriage Hall
                </p>
                <div className="space-y-2">
                  {MARRIAGE_HALLS.map((hall) => {
                    const active = hall.id === venueId;
                    return (
                      <button
                        key={hall.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setVenueId(hall.id)}
                        className={`w-full text-left px-4 py-3 rounded-[6px] border transition-colors cursor-pointer flex items-center justify-between ${
                          active
                            ? 'bg-[#762C3B] text-[#FBF8F1] border-[#762C3B]'
                            : 'bg-[#FBF8F1] text-[#381720] border-[#E2D9CC] hover:border-[#B18A4E]'
                        }`}
                      >
                        <span className="font-display text-lg font-semibold">{hall.name}</span>
                        <span className={`text-xs ${active ? 'text-[#E8D8B7]' : 'text-[#71645D]'}`}>
                          {hall.environmentType}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold mb-3">
                  2. Select Rental Duration
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    {
                      type: 'short',
                      label: 'Short Celebration',
                      hint: venueId === 'garden-pavilion' ? 'Up to 5 hours' : 'Up to 6 hours',
                    },
                    {
                      type: 'full',
                      label: 'Full-Day Celebration',
                      hint: 'Up to 12 hours',
                    },
                  ].map((d) => {
                    const active = durationType === d.type;
                    return (
                      <button
                        key={d.type}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setDurationType(d.type)}
                        className={`text-left p-3.5 rounded-[6px] border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#381720] text-[#FBF8F1] border-[#381720]'
                            : 'bg-[#FBF8F1] text-[#381720] border-[#E2D9CC] hover:border-[#B18A4E]'
                        }`}
                      >
                        <span className="font-display text-base font-semibold block">{d.label}</span>
                        <span className={`text-xs ${active ? 'text-[#E8D8B7]' : 'text-[#71645D]'}`}>
                          {d.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Preview Output */}
            <div className="lg:col-span-7 bg-[#F4EBDE]/75 rounded-[8px] border border-[#E2D9CC] p-6 space-y-5">
              {selectedPkg && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                    <div className="sm:col-span-5 rounded-[6px] overflow-hidden border border-[#E2D9CC]">
                      <ImageWithFallback
                        src={hallAsset?.src}
                        alt={hallAsset?.alt || selectedHall.name}
                        aspectRatio="4 / 3"
                      />
                    </div>
                    <div className="sm:col-span-7">
                      <p className="font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold">
                        {selectedPkg.title}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#381720] mt-1">
                        {selectedHall.name}
                      </h3>
                      <p className="text-sm text-[#71645D] mt-1">
                        Sample Duration: <strong className="text-[#381720]">{selectedPkg.durationLabel}</strong>
                      </p>
                      <div className="mt-3">
                        <span className="text-[11px] uppercase tracking-wider text-[#85622F] block">
                          Illustrative Base Rental Fee
                        </span>
                        <span className="text-rental-price font-semibold text-[#762C3B]">
                          {formatINR(selectedPkg.baseRentalFee)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#E2D9CC]">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#29493E] font-semibold mb-2">
                        Illustrative Included Facilities
                      </p>
                      <ul className="space-y-1.5 text-sm text-[#392F2B]">
                        {selectedPkg.inclusions.map((inc) => (
                          <li key={inc} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#45675B] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#762C3B] font-semibold mb-2">
                        Explicit Exclusions
                      </p>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-[#71645D]">
                        {selectedPkg.exclusions.map((exc) => (
                          <li key={exc} className="flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-[#85622F] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{exc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <p className="text-xs font-medium text-[#51212D] bg-[#FBF8F1] px-4 py-2.5 rounded-[4px] border border-[#E2D9CC]">
                    Catering, decorations, guest rooms and other additional services are not
                    included in this demonstration rental figure.
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <PrimaryButton
                      onClick={() =>
                        onSelectPackageForEnquiry?.({
                          venueId: selectedPkg.venueId,
                          packageId: selectedPkg.id,
                          durationType: selectedPkg.durationType,
                        })
                      }
                      className="flex-1 min-w-[220px]"
                    >
                      Explore This Venue Package
                    </PrimaryButton>
                    <PrimaryButton variant="secondary" onClick={handleReset} icon={RotateCcw}>
                      Reset Rental Preview
                    </PrimaryButton>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8">
          <DemoNotice>
            This is a comparison of fixed fictional venue rental examples, not an actual quotation,
            price guarantee or booking confirmation.
          </DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default RentalComparisonSection;

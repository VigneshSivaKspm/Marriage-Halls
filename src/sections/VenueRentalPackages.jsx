import { CheckCircle2 } from 'lucide-react';
import { MARRIAGE_HALLS } from '../data/marriageHalls';
import { RENTAL_PACKAGES, RENTAL_PRICING_DISCLAIMER } from '../data/rentalPackages';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { formatINR } from '../utils/formatPrice';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export function VenueRentalPackages({ onSelectPackageForEnquiry }) {
  return (
    <section
      id="rental-packages"
      className="bg-[#F4EBDE] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <SectionHeading
          eyebrow="VENUE RENTAL / BEAUTIFUL SPACES, CLEAR INFORMATION"
          title="Find a Celebration Space That Matches Your Vision."
          description="Explore fictional venue rental examples based on different marriage hall spaces and illustrative rental durations."
          className="mb-12"
        />

        {/* Luxury Brochure Presentation grouped by Canonical Hall */}
        <div className="space-y-8">
          {MARRIAGE_HALLS.map((hall, idx) => {
            const hallPackages = RENTAL_PACKAGES.filter((p) => p.venueId === hall.id);
            const asset = ASSET_MANIFEST[hall.primaryAssetKey];

            return (
              <article
                key={hall.id}
                data-aos="fade-up"
                data-aos-delay={Math.min(idx * 65, 220)}
                className="bg-[#FBF8F1] rounded-[10px] border border-[#E2D9CC] shadow-sm overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Hall Overview Plaque */}
                  <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#E2D9CC] flex flex-col">
                    <ImageWithFallback
                      src={asset?.src}
                      alt={asset?.alt || hall.name}
                      aspectRatio="4 / 3"
                    />
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="font-body text-[11px] uppercase tracking-[0.18em] text-[#85622F] font-semibold">
                          {hall.environmentType} Concept · {hall.areaLabel}
                        </p>
                        <h3 className="font-display text-2xl font-semibold text-[#381720] mt-1">
                          {hall.name}
                        </h3>
                        <p className="mt-2 text-sm text-[#71645D]">{hall.positioning}</p>
                      </div>
                      <p className="mt-4 text-xs text-[#85622F] font-medium">
                        Illustrative seated capacity: {hall.seatedCapacity.toLocaleString('en-IN')} guests
                      </p>
                    </div>
                  </div>

                  {/* Half-Day / Short & Full-Day Packages Side by Side */}
                  <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E2D9CC]">
                    {hallPackages.map((pkg) => (
                      <div key={pkg.id} className="p-6 sm:p-7 flex flex-col justify-between gap-5">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold">
                              {pkg.shortLabel}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-[4px] bg-[#F4EBDE] text-[#51212D] text-xs font-medium border border-[#E2D9CC]">
                              {pkg.durationLabel}
                            </span>
                          </div>

                          <h4 className="font-display text-xl font-semibold text-[#381720] mt-2">
                            {pkg.title}
                          </h4>

                          <div className="mt-3 pb-4 border-b border-[#E2D9CC]">
                            <span className="text-[11px] uppercase tracking-wider text-[#71645D] block">
                              Illustrative Rental Fee
                            </span>
                            <span className="text-rental-price font-semibold text-[#762C3B]">
                              {formatINR(pkg.baseRentalFee)}
                            </span>
                          </div>

                          <p className="mt-4 text-xs uppercase tracking-wider text-[#85622F] font-semibold">
                            Illustrative Inclusions
                          </p>
                          <ul className="mt-2 space-y-1.5 text-sm text-[#392F2B]">
                            {pkg.inclusions.map((inc) => (
                              <li key={inc} className="flex items-start gap-2">
                                <CheckCircle2
                                  className="w-4 h-4 text-[#45675B] shrink-0 mt-0.5"
                                  strokeWidth={1.6}
                                  aria-hidden="true"
                                />
                                <span>{inc}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            onSelectPackageForEnquiry?.({
                              venueId: pkg.venueId,
                              packageId: pkg.id,
                              durationType: pkg.durationType,
                            })
                          }
                          className="w-full min-h-[44px] px-4 py-2.5 rounded-[4px] border border-[#B18A4E] text-sm font-semibold text-[#762C3B] hover:bg-[#762C3B] hover:text-[#FBF8F1] hover:border-[#762C3B] transition-colors cursor-pointer"
                        >
                          Select for Enquiry Preview
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8">
          <DemoNotice>{RENTAL_PRICING_DISCLAIMER}</DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default VenueRentalPackages;

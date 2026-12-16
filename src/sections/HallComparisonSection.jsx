import { useMemo, useState } from 'react';
import { MARRIAGE_HALLS } from '../data/marriageHalls';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { formatINR, formatNumberIN } from '../utils/formatPrice';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import PrimaryButton from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';

const AUDIENCE_RANGES = [
  { id: 'exploring', label: 'Exploring Options', min: 0, max: Infinity },
  { id: 'up-to-150', label: 'Up to 150', min: 1, max: 150 },
  { id: '151-350', label: '151–350', min: 151, max: 350 },
  { id: '351-650', label: '351–650', min: 351, max: 650 },
  { id: '651-1200', label: '651–1,200', min: 651, max: 1200 },
  { id: 'above-1200', label: 'Above 1,200', min: 1201, max: Infinity },
];

const ATMOSPHERES = [
  'Exploring Options',
  'Grand Royal Wedding',
  'Contemporary Elegance',
  'Traditional Tamil Ceremony',
  'Outdoor Garden Celebration',
];

export function HallComparisonSection({ onSelectVenueForEnquiry }) {
  const [selectedAudience, setSelectedAudience] = useState('exploring');
  const [selectedAtmosphere, setSelectedAtmosphere] = useState('Exploring Options');
  const [selectedHallId, setSelectedHallId] = useState(MARRIAGE_HALLS[0].id);

  const matchingHalls = useMemo(() => {
    return MARRIAGE_HALLS.filter((hall) => {
      let audienceOk = true;
      if (selectedAudience === 'up-to-150') audienceOk = hall.seatedCapacity >= 150;
      else if (selectedAudience === '151-350') audienceOk = hall.seatedCapacity >= 350;
      else if (selectedAudience === '351-650') audienceOk = hall.seatedCapacity >= 650;
      else if (selectedAudience === '651-1200') audienceOk = hall.seatedCapacity >= 1200;
      else if (selectedAudience === 'above-1200') audienceOk = hall.seatedCapacity > 1200;

      const atmoOk =
        selectedAtmosphere === 'Exploring Options' ||
        hall.atmosphereTag === selectedAtmosphere;

      return audienceOk && atmoOk;
    });
  }, [selectedAudience, selectedAtmosphere]);

  const matchingIds = useMemo(() => new Set(matchingHalls.map((h) => h.id)), [matchingHalls]);
  const hasFiltersActive =
    selectedAudience !== 'exploring' || selectedAtmosphere !== 'Exploring Options';

  const activeHall =
    MARRIAGE_HALLS.find((h) => h.id === selectedHallId) || MARRIAGE_HALLS[0];

  return (
    <section id="hall-comparison" className="bg-[#FBF8F1] leo-section-pad border-t border-[#E2D9CC]">
      <div className="leo-container">
        <SectionHeading
          eyebrow="CHOOSE YOUR CELEBRATION SPACE"
          title="Every Celebration Has Its Own Perfect Scale."
          description="Compare the four fictional venue concepts by their illustrative size, atmosphere, dining arrangements and sample rental information."
        />

        {/* Interactive Filter Controls */}
        <div
          className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 bg-[#F4EBDE]/75 p-6 rounded-[8px] border border-[#E2D9CC]"
          data-aos="fade-up"
        >
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#85622F] mb-3">
              Illustrative Audience Range
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Illustrative Audience Range">
              {AUDIENCE_RANGES.map((opt) => {
                const active = selectedAudience === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedAudience(opt.id)}
                    className={`min-h-[42px] px-3.5 py-2 rounded-[4px] text-sm font-medium transition-colors cursor-pointer border ${
                      active
                        ? 'bg-[#762C3B] text-[#FBF8F1] border-[#762C3B]'
                        : 'bg-[#FBF8F1] text-[#392F2B] border-[#E2D9CC] hover:border-[#B18A4E]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#85622F] mb-3">
              Preferred Atmosphere
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Preferred Atmosphere">
              {ATMOSPHERES.map((atmo) => {
                const active = selectedAtmosphere === atmo;
                return (
                  <button
                    key={atmo}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedAtmosphere(atmo)}
                    className={`min-h-[42px] px-3.5 py-2 rounded-[4px] text-sm font-medium transition-colors cursor-pointer border ${
                      active
                        ? 'bg-[#762C3B] text-[#FBF8F1] border-[#762C3B]'
                        : 'bg-[#FBF8F1] text-[#392F2B] border-[#E2D9CC] hover:border-[#B18A4E]'
                    }`}
                  >
                    {atmo}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* No-match explicit warning */}
        {hasFiltersActive && matchingHalls.length === 0 && (
          <div
            role="status"
            className="mt-6 p-5 rounded-[8px] bg-[#F5E5E4] border border-[#955A64]/45 text-[#51212D] text-sm font-medium"
          >
            None of the fictional hall specifications match this audience scenario. Actual venue
            suitability requires professionally verified capacity information.
          </div>
        )}

        {/* Canonical Comparison Table (Contained responsive scroll) */}
        <div
          className="mt-8 rounded-[8px] border border-[#E2D9CC] bg-[#FFFFFF] shadow-sm overflow-x-auto leo-scroll-subtle"
          data-aos="fade-up"
        >
          <table className="w-full min-w-[740px] border-collapse text-left">
            <thead>
              <tr className="bg-[#F4EBDE]/80 border-b border-[#E2D9CC]">
                <th scope="col" className="py-5 px-5 font-body text-xs uppercase tracking-[0.16em] text-[#85622F] w-52">
                  Feature
                </th>
                {MARRIAGE_HALLS.map((hall) => {
                  const isMatch = hasFiltersActive && matchingIds.has(hall.id);
                  const isSelected = selectedHallId === hall.id;
                  const thumb = ASSET_MANIFEST[hall.primaryAssetKey];
                  return (
                    <th
                      key={hall.id}
                      scope="col"
                      className={`py-5 px-4 align-top transition-colors ${
                        isMatch ? 'bg-[#F5E5E4]/65' : ''
                      } ${isSelected ? 'ring-2 ring-inset ring-[#762C3B]/45' : ''}`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedHallId(hall.id)}
                        className="text-left w-full group cursor-pointer"
                      >
                        <div className="w-24 h-16 rounded-[4px] overflow-hidden border border-[#E2D9CC] mb-3">
                          <ImageWithFallback src={thumb?.src} alt={thumb?.alt || hall.name} aspectRatio="7 / 5" />
                        </div>
                        <span className="font-display text-lg font-semibold text-[#381720] group-hover:text-[#762C3B] block">
                          {hall.shortName}
                        </span>
                        <span className="font-body text-[11px] font-normal text-[#71645D] block mt-0.5">
                          {hall.atmosphereTag}
                        </span>
                        {isMatch && (
                          <span className="inline-block mt-2 px-2 py-0.5 rounded bg-[#762C3B] text-[#FBF8F1] text-[10px] font-semibold uppercase tracking-wider">
                            Matches Filter
                          </span>
                        )}
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2D9CC] text-sm">
              <tr>
                <th scope="row" className="py-4 px-5 font-semibold text-[#381720] bg-[#FBF8F1]/60">
                  Seated Guests
                </th>
                {MARRIAGE_HALLS.map((h) => (
                  <td key={h.id} className={`py-4 px-4 ${hasFiltersActive && matchingIds.has(h.id) ? 'bg-[#F5E5E4]/35 font-semibold text-[#381720]' : ''}`}>
                    {formatNumberIN(h.seatedCapacity)}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="py-4 px-5 font-semibold text-[#381720] bg-[#FBF8F1]/60">
                  Floating Guests
                </th>
                {MARRIAGE_HALLS.map((h) => (
                  <td key={h.id} className={`py-4 px-4 ${hasFiltersActive && matchingIds.has(h.id) ? 'bg-[#F5E5E4]/35' : ''}`}>
                    {formatNumberIN(h.floatingCapacity)}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="py-4 px-5 font-semibold text-[#381720] bg-[#FBF8F1]/60">
                  Area
                </th>
                {MARRIAGE_HALLS.map((h) => (
                  <td key={h.id} className={`py-4 px-4 ${hasFiltersActive && matchingIds.has(h.id) ? 'bg-[#F5E5E4]/35' : ''}`}>
                    {h.areaLabel}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="py-4 px-5 font-semibold text-[#381720] bg-[#FBF8F1]/60">
                  Dining per Sitting
                </th>
                {MARRIAGE_HALLS.map((h) => (
                  <td key={h.id} className={`py-4 px-4 ${hasFiltersActive && matchingIds.has(h.id) ? 'bg-[#F5E5E4]/35' : ''}`}>
                    {formatNumberIN(h.diningCapacity)}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="py-4 px-5 font-semibold text-[#381720] bg-[#FBF8F1]/60">
                  Environment
                </th>
                {MARRIAGE_HALLS.map((h) => (
                  <td key={h.id} className={`py-4 px-4 ${hasFiltersActive && matchingIds.has(h.id) ? 'bg-[#F5E5E4]/35' : ''}`}>
                    {h.environmentType}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="py-4 px-5 font-semibold text-[#381720] bg-[#FBF8F1]/60">
                  A/C Concept
                </th>
                {MARRIAGE_HALLS.map((h) => (
                  <td key={h.id} className={`py-4 px-4 ${hasFiltersActive && matchingIds.has(h.id) ? 'bg-[#F5E5E4]/35' : ''}`}>
                    {h.airConditioned ? 'Yes' : 'No'}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="py-4 px-5 font-semibold text-[#381720] bg-[#FBF8F1]/60">
                  Dedicated Preparation Rooms
                </th>
                {MARRIAGE_HALLS.map((h) => (
                  <td key={h.id} className={`py-4 px-4 ${hasFiltersActive && matchingIds.has(h.id) ? 'bg-[#F5E5E4]/35' : ''}`}>
                    {h.preparationRoomsShort}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="py-4 px-5 font-semibold text-[#381720] bg-[#FBF8F1]/60">
                  Full-Day Rental Example
                </th>
                {MARRIAGE_HALLS.map((h) => (
                  <td key={h.id} className={`py-4 px-4 font-display text-lg font-semibold text-[#762C3B] ${hasFiltersActive && matchingIds.has(h.id) ? 'bg-[#F5E5E4]/35' : ''}`}>
                    {formatINR(h.fullDayRentalFee)}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Selected Venue Action Bar */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-[8px] bg-[#F4EBDE] border border-[#E2D9CC]">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold">
              Selected Concept for Enquiry Preview
            </p>
            <p className="font-display text-xl font-semibold text-[#381720]">
              {activeHall.name} — {formatINR(activeHall.fullDayRentalFee)} Full-Day Example
            </p>
          </div>
          <PrimaryButton onClick={() => onSelectVenueForEnquiry?.(activeHall.id)}>
            Explore Selected Venue
          </PrimaryButton>
        </div>

        <div className="mt-6">
          <DemoNotice>
            All comparison figures are illustrative demonstration concepts. Selecting filters highlights
            matching examples without guaranteeing verified venue capacity or availability.
          </DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default HallComparisonSection;

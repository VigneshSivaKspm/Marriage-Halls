import { Bus, Car, MapPin, ParkingCircle } from 'lucide-react';
import { SHARED_VENUE_FACILITIES } from '../data/sharedVenueFacilities';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export function ParkingAndTransport() {
  return (
    <section
      id="parking-transport"
      className="bg-[#F4EBDE] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="ARRIVE WITH EASE / GUEST CONVENIENCE"
              title="Make the Celebration Comfortable From the Moment Guests Arrive."
            />

            <div className="bg-[#FBF8F1] p-5 rounded-[8px] border border-[#E2D9CC]">
              <div className="flex items-center gap-3 mb-3">
                <ParkingCircle className="w-6 h-6 text-[#762C3B]" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="font-display text-2xl font-semibold text-[#381720]">
                    {SHARED_VENUE_FACILITIES.totalSharedParkingSpaces} Shared Car Parking Spaces
                  </p>
                  <p className="text-xs text-[#85622F] uppercase tracking-wider font-semibold">
                    Fictional Complex-Wide Arrival Concept
                  </p>
                </div>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#392F2B]">
                {SHARED_VENUE_FACILITIES.parkingHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B18A4E] mt-2 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold mb-3">
                Transportation &amp; Arrival Considerations
              </p>
              <div className="grid grid-cols-2 gap-2.5 text-sm text-[#392F2B]">
                {SHARED_VENUE_FACILITIES.transportConsiderations.map((t) => (
                  <div
                    key={t}
                    className="flex items-center gap-2 bg-[#FBF8F1]/80 px-3 py-2 rounded-[4px] border border-[#E2D9CC]"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#45675B] shrink-0" aria-hidden="true" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5" data-aos="fade-up">
            <div className="rounded-[8px] overflow-hidden border border-[#E2D9CC] shadow-md">
              <ImageWithFallback
                src={ASSET_MANIFEST.parkingArrival.src}
                alt={ASSET_MANIFEST.parkingArrival.alt}
                aspectRatio="16 / 10"
              />
            </div>

            {/* Conceptual Arrival & Parking Diagram (SVG) */}
            <div className="bg-[#FBF8F1] rounded-[8px] border border-[#E2D9CC] p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="font-display text-base font-semibold text-[#381720]">
                  Conceptual Arrival &amp; Parking Flow
                </p>
                <div className="flex items-center gap-3 text-xs text-[#71645D]">
                  <span className="inline-flex items-center gap-1">
                    <Car className="w-3.5 h-3.5 text-[#762C3B]" aria-hidden="true" /> Cars
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Bus className="w-3.5 h-3.5 text-[#45675B]" aria-hidden="true" /> Group Coaches
                  </span>
                </div>
              </div>
              <svg
                viewBox="0 0 640 160"
                className="w-full h-auto"
                role="img"
                aria-label="Conceptual arrival diagram showing portico drop-off, accessible parking zone, shared car bays and service access lane"
              >
                <rect x="8" y="8" width="624" height="144" rx="8" fill="#F4EBDE" stroke="#D8C6AF" />
                <rect x="26" y="28" width="170" height="44" rx="4" fill="#762C3B" />
                <text x="111" y="54" textAnchor="middle" fill="#FBF8F1" fontSize="12" fontFamily="Jost, sans-serif">
                  Senior Drop-Off Portico
                </text>
                <rect x="218" y="28" width="190" height="44" rx="4" fill="#45675B" />
                <text x="313" y="54" textAnchor="middle" fill="#FBF8F1" fontSize="12" fontFamily="Jost, sans-serif">
                  Accessible Arrival Zone
                </text>
                <rect x="430" y="28" width="184" height="44" rx="4" fill="#B18A4E" />
                <text x="522" y="54" textAnchor="middle" fill="#FBF8F1" fontSize="12" fontFamily="Jost, sans-serif">
                  Service &amp; Vendor Lane
                </text>
                <rect x="26" y="92" width="382" height="42" rx="4" fill="#FBF8F1" stroke="#B18A4E" />
                <text x="217" y="117" textAnchor="middle" fill="#381720" fontSize="12" fontFamily="Jost, sans-serif">
                  350 Shared Car Parking Concept &amp; Two-Wheeler Zone
                </text>
                <rect x="430" y="92" width="184" height="42" rx="4" fill="#E5EDE5" stroke="#45675B" />
                <text x="522" y="117" textAnchor="middle" fill="#29493E" fontSize="12" fontFamily="Jost, sans-serif">
                  Coach &amp; Bus Bay Concept
                </text>
              </svg>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <DemoNotice>
            Shared parking figures represent a fictional complex-wide illustration and are not
            available simultaneously in full to every hall. Real venue road access and traffic
            arrangements must be confirmed directly with a real property.
          </DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default ParkingAndTransport;

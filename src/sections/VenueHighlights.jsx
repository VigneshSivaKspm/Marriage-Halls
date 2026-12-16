import { BedDouble, Building2, Flower2, Landmark, ParkingCircle, Users } from 'lucide-react';
import { VENUE_HIGHLIGHTS } from '../data/sectionContent';
import { SHARED_VENUE_FACILITIES } from '../data/sharedVenueFacilities';
import { ASSET_MANIFEST } from '../data/assetManifest';
import DemoNotice from '../components/DemoNotice';
import ImageWithFallback from '../components/ImageWithFallback';

const ICON_MAP = {
  Landmark,
  Users,
  BedDouble,
  ParkingCircle,
  Building2,
  Flower2,
};

export function VenueHighlights() {
  return (
    <section
      id="venue-highlights"
      className="bg-[#F4EBDE] border-y border-[#E2D9CC] py-16 sm:py-20"
    >
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12" data-aos="fade-up">
          <div className="max-w-2xl">
            <p className="font-body text-xs uppercase tracking-[0.2em] text-[#85622F] font-semibold mb-2">
              ILLUSTRATIVE VENUE SPECIFICATIONS — DEMONSTRATION ONLY
            </p>
            <h2 className="text-secondary-display font-semibold text-[#381720]">
              Beautiful Spaces. Thoughtfully Considered Details.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block w-20 h-14 rounded-[4px] overflow-hidden border border-[#B18A4E]/45">
              <ImageWithFallback
                src={ASSET_MANIFEST.heritageEntrance.src}
                alt={ASSET_MANIFEST.heritageEntrance.alt}
                aspectRatio="4 / 3"
              />
            </div>
            <div className="hidden sm:block w-20 h-14 rounded-[4px] overflow-hidden border border-[#B18A4E]/45">
              <ImageWithFallback
                src={ASSET_MANIFEST.brassLamp.src}
                alt={ASSET_MANIFEST.brassLamp.alt}
                aspectRatio="4 / 3"
              />
            </div>
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
          {VENUE_HIGHLIGHTS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Landmark;
            return (
              <div
                key={item.label}
                data-aos="fade-up"
                data-aos-delay={Math.min(idx * 65, 320)}
                className="bg-[#FBF8F1] border border-[#E2D9CC] rounded-[8px] p-5 flex flex-col justify-between shadow-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <Icon className="w-5 h-5 text-[#85622F]" strokeWidth={1.5} aria-hidden="true" />
                  <span className="h-px w-8 bg-[#B18A4E]/50" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-capacity-figure font-semibold text-[#762C3B] tracking-tight">
                    {item.figure}
                  </p>
                  <p className="mt-2 font-body text-sm text-[#392F2B] leading-snug">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8">
          <DemoNotice>
            <strong>Illustrative venue specifications — demonstration only.</strong>{' '}
            {SHARED_VENUE_FACILITIES.sharedNotice} These values are fictional venue specifications,
            not verified operating facilities.
          </DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default VenueHighlights;

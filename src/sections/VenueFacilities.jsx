import {
  Accessibility,
  Armchair,
  Bath,
  BedDouble,
  Castle,
  ConciergeBell,
  CookingPot,
  DoorOpen,
  Flower2,
  Landmark,
  Monitor,
  ParkingCircle,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Users,
  Utensils,
  Zap,
} from 'lucide-react';
import { VENUE_FACILITIES } from '../data/venueFacilities';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

const ICON_MAP = {
  Castle,
  Snowflake,
  Sparkles,
  Utensils,
  DoorOpen,
  Armchair,
  BedDouble,
  ParkingCircle,
  CookingPot,
  Accessibility,
  Landmark,
  Bath,
  Zap,
  Monitor,
  Users,
  Flower2,
  ShieldCheck,
  ConciergeBell,
};

export function VenueFacilities() {
  return (
    <section
      id="facilities"
      className="bg-[#E5EDE5]/75 leo-section-pad border-t border-[#45675B]/20"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="FACILITIES / COMFORT IN EVERY DETAIL"
              title="Thoughtfully Designed Around Your Family and Guests."
              description="Eighteen illustrative facility areas distinguishing hall-specific concepts, shared complex-wide hospitality amenities and items requiring direct verification."
            />
          </div>

          <div className="lg:col-span-6 grid grid-cols-12 gap-3.5" data-aos="fade-up">
            <div className="col-span-7 rounded-[8px] overflow-hidden border border-[#45675B]/25 shadow-sm">
              <ImageWithFallback
                src={ASSET_MANIFEST.grandEntrance.src}
                alt={ASSET_MANIFEST.grandEntrance.alt}
                aspectRatio="4 / 3"
              />
            </div>
            <div className="col-span-5 grid grid-rows-2 gap-3.5">
              <div className="rounded-[6px] overflow-hidden border border-[#45675B]/25">
                <ImageWithFallback
                  src={ASSET_MANIFEST.luxuryLobby.src}
                  alt={ASSET_MANIFEST.luxuryLobby.alt}
                  aspectRatio="16 / 9"
                />
              </div>
              <div className="rounded-[6px] overflow-hidden border border-[#45675B]/25">
                <ImageWithFallback
                  src={ASSET_MANIFEST.accessibleCorridor.src}
                  alt={ASSET_MANIFEST.accessibleCorridor.alt}
                  aspectRatio="16 / 9"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Eighteen Illustrative Facilities Directory */}
        <div className="bg-[#FBF8F1] rounded-[10px] border border-[#45675B]/25 p-6 sm:p-9 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {VENUE_FACILITIES.map((fac, idx) => {
              const Icon = ICON_MAP[fac.iconName] || Sparkles;
              const badgeColor =
                fac.scope === 'Hall-specific'
                  ? 'bg-[#F4EBDE] text-[#762C3B] border-[#B18A4E]/40'
                  : fac.scope === 'Shared complex facility'
                    ? 'bg-[#E5EDE5] text-[#29493E] border-[#45675B]/30'
                    : 'bg-[#FBF8F1] text-[#71645D] border-[#E2D9CC]';

              return (
                <div
                  key={fac.id}
                  data-aos="fade-up"
                  data-aos-delay={Math.min((idx % 6) * 50, 250)}
                  className="pb-5 border-b border-[#E2D9CC] flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-[6px] bg-[#E5EDE5] text-[#29493E] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-semibold text-[#381720]">
                        {fac.title}
                      </h3>
                    </div>
                    <span
                      className={`inline-block mt-1 px-2 py-0.5 rounded-[4px] border text-[10.5px] font-medium ${badgeColor}`}
                    >
                      {fac.scope}
                    </span>
                    <p className="mt-1.5 text-sm text-[#71645D] leading-relaxed">
                      {fac.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8">
          <DemoNotice variant="jade">
            Facility descriptions distinguish illustrative hall-specific features, complex-wide
            shared facilities (32 guest rooms and 350 parking spaces), and operational details that
            must be verified with a real venue provider prior to booking.
          </DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default VenueFacilities;

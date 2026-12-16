import { BedDouble, CheckCircle2, Users } from 'lucide-react';
import {
  ACCOMMODATION_PRICING_NOTICE,
  ACCOMMODATION_ROOMS,
  SHARED_VENUE_FACILITIES,
} from '../data/sharedVenueFacilities';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { formatINR } from '../utils/formatPrice';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export function GuestAccommodation() {
  const totalRooms = ACCOMMODATION_ROOMS.reduce((sum, r) => sum + r.sampleRoomCount, 0);

  return (
    <section
      id="guest-accommodation"
      className="bg-[#FBF8F1] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="STAY CLOSE TO THE CELEBRATION"
              title="Comfortable Moments Before and After the Celebration."
              description="Explore fictional guest accommodation concepts inspired by the convenience of staying close to important family celebrations."
            />
          </div>

          {/* Canonical Inventory Summary (Totals 32 Rooms) */}
          <div
            className="lg:col-span-5 bg-[#E5EDE5]/75 border border-[#45675B]/30 rounded-[8px] p-5"
            data-aos="fade-up"
          >
            <div className="flex items-center justify-between border-b border-[#45675B]/20 pb-2.5 mb-2.5">
              <span className="font-body text-xs uppercase tracking-[0.16em] text-[#29493E] font-semibold">
                Illustrative Shared Inventory
              </span>
              <span className="font-display text-2xl font-semibold text-[#29493E]">
                {totalRooms} Rooms Total
              </span>
            </div>
            <p className="text-xs text-[#29493E]/90 leading-relaxed">
              {SHARED_VENUE_FACILITIES.sharedNotice}
            </p>
          </div>
        </div>

        {/* Three Accommodation Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {ACCOMMODATION_ROOMS.map((room, idx) => {
            const asset = ASSET_MANIFEST[room.assetKey];
            return (
              <article
                key={room.id}
                data-aos="fade-up"
                data-aos-delay={Math.min(idx * 75, 220)}
                className="bg-[#FFFFFF] rounded-[10px] border border-[#E2D9CC] overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <ImageWithFallback
                    src={asset?.src}
                    alt={asset?.alt || room.title}
                    aspectRatio="3 / 2"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#85622F] font-semibold uppercase tracking-[0.14em]">
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="w-3.5 h-3.5" aria-hidden="true" />
                        {room.sampleRoomCount} Sample Rooms
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" aria-hidden="true" />
                        {room.illustrativeOccupancy}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-[#381720] mt-2">
                      {room.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#71645D] leading-relaxed">
                      {room.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-sm text-[#392F2B]">
                      {room.features.map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#45675B] shrink-0"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#F4EBDE]/70 border-t border-[#E2D9CC] flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-wider text-[#85622F] font-semibold">
                    Illustrative Nightly Rental
                  </span>
                  <span className="font-display text-2xl font-semibold text-[#762C3B]">
                    {formatINR(room.nightlyPrice)}
                    <span className="text-xs font-body font-normal text-[#71645D]"> / room</span>
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8">
          <DemoNotice>{ACCOMMODATION_PRICING_NOTICE}</DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default GuestAccommodation;

import { useState } from 'react';
import { Clock } from 'lucide-react';
import { SCHEDULE_DISCLAIMER, WEDDING_SCHEDULES } from '../data/weddingSchedules';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export function WeddingScheduleInspiration() {
  const [activeId, setActiveId] = useState(WEDDING_SCHEDULES[0].id);
  const current = WEDDING_SCHEDULES.find((s) => s.id === activeId) || WEDDING_SCHEDULES[0];
  const asset = ASSET_MANIFEST[current.assetKey];

  return (
    <section
      id="wedding-schedules"
      className="bg-[#FBF8F1] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <SectionHeading
          eyebrow="THE WEDDING JOURNEY / EVERY MOMENT MATTERS"
          title="Imagine a Beautifully Organised Celebration."
          description="Explore four illustrative wedding-day flow examples demonstrating how ceremony, photography, dining and hospitality transitions may unfold."
          className="mb-10"
        />

        {/* Schedule Switcher */}
        <div className="flex flex-wrap gap-2.5 mb-8" role="group" aria-label="Celebration schedule formats">
          {WEDDING_SCHEDULES.map((sched) => {
            const active = sched.id === current.id;
            return (
              <button
                key={sched.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveId(sched.id)}
                className={`min-h-[44px] px-4 py-2.5 rounded-[4px] text-sm font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#762C3B] text-[#FBF8F1] border-[#762C3B]'
                    : 'bg-[#FFFFFF] text-[#381720] border-[#E2D9CC] hover:border-[#B18A4E]'
                }`}
              >
                {sched.title}
              </button>
            );
          })}
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#FFFFFF] rounded-[10px] border border-[#E2D9CC] p-6 sm:p-8 shadow-sm"
          data-aos="fade-up"
        >
          {/* Timeline Entries */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E2D9CC] mb-5">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#381720]">
                  {current.title}
                </h3>
                <p className="text-xs text-[#85622F] uppercase tracking-wider font-semibold mt-0.5">
                  {current.venueReference}
                </p>
              </div>
              <span className="px-3 py-1 rounded-[4px] bg-[#F4EBDE] text-xs font-medium text-[#51212D]">
                {current.sampleDuration}
              </span>
            </div>

            <ol className="space-y-3.5">
              {current.entries.map((entry) => (
                <li
                  key={entry.time}
                  className="flex items-center gap-4 p-3 rounded-[6px] bg-[#FBF8F1] border border-[#E2D9CC]"
                >
                  <span className="inline-flex items-center gap-1.5 min-w-[96px] font-semibold text-sm text-[#762C3B]">
                    <Clock className="w-3.5 h-3.5 text-[#85622F]" aria-hidden="true" />
                    {entry.time}
                  </span>
                  <span className="h-4 w-px bg-[#D8C6AF]" aria-hidden="true" />
                  <span className="font-display text-base sm:text-lg text-[#381720]">
                    {entry.activity}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Supporting Photo & Cultural Note */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="rounded-[8px] overflow-hidden border border-[#E2D9CC]">
              <ImageWithFallback
                src={asset?.src}
                alt={asset?.alt || current.title}
                aspectRatio="4 / 3"
              />
            </div>

            <div className="bg-[#F4EBDE]/75 p-5 rounded-[8px] border border-[#E2D9CC] text-sm text-[#392F2B] leading-relaxed">
              <p className="font-semibold text-[#381720] mb-1">Cultural &amp; Timing Note</p>
              <p className="text-xs sm:text-sm text-[#71645D]">
                Illustrative sample times do not represent auspicious muhurtham timings. Actual
                ceremony sequences and timings depend on each family&apos;s cultural traditions and
                chosen specialists.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <DemoNotice>{SCHEDULE_DISCLAIMER}</DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default WeddingScheduleInspiration;

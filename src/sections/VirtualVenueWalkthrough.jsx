import { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, VideoOff } from 'lucide-react';
import { WALKTHROUGH_DISCLOSURE, WALKTHROUGH_STOPS } from '../data/walkthroughStops';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';
import InformationDialog from '../components/InformationDialog';

export function VirtualVenueWalkthrough() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);

  const currentStop = WALKTHROUGH_STOPS[activeIndex];
  const currentAsset = ASSET_MANIFEST[currentStop.assetKey];
  const progressPercent = Math.round(((activeIndex + 1) / WALKTHROUGH_STOPS.length) * 100);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + WALKTHROUGH_STOPS.length) % WALKTHROUGH_STOPS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % WALKTHROUGH_STOPS.length);
  };

  return (
    <section
      id="venue-walkthrough"
      className="bg-[#F4EBDE] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="VENUE EXPERIENCE / DISCOVER EVERY SPACE"
            title="Picture Yourself Here."
            description="Explore a guided photographic walkthrough of the fictional venue complex, from the grand entrance to the ceremony spaces and guest hospitality areas."
          />
          <p className="font-editorial text-2xl sm:text-3xl text-[#762C3B] shrink-0" data-aos="fade-up">
            Walk Through Your Celebration
          </p>
        </div>

        {/* Main Walkthrough Stage */}
        <div
          className="bg-[#FBF8F1] rounded-[10px] border border-[#E2D9CC] shadow-lg overflow-hidden"
          data-aos="fade-up"
        >
          {/* Progress Bar */}
          <div className="h-1.5 w-full bg-[#E2D9CC]" aria-hidden="true">
            <div
              className="h-full bg-[#762C3B] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Large Central Photograph */}
            <div className="lg:col-span-8 relative bg-[#381720]">
              <ImageWithFallback
                src={currentAsset?.src}
                alt={currentAsset?.alt || currentStop.title}
                aspectRatio="16 / 10"
                fallbackTitle={currentStop.title}
              />
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                aria-label={`Open full preview of ${currentStop.title}`}
                className="absolute top-4 right-4 min-h-[42px] px-3.5 py-2 rounded-[4px] bg-[#381720]/85 text-[#FBF8F1] border border-[#B18A4E]/60 text-xs font-medium inline-flex items-center gap-2 hover:bg-[#762C3B] transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Full View</span>
              </button>
              <div className="absolute bottom-4 left-4 bg-[#381720]/88 text-[#FBF8F1] px-3.5 py-1.5 rounded-[4px] border border-[#B18A4E]/45 text-xs">
                Stop {currentStop.number} of {WALKTHROUGH_STOPS.length}
              </div>
            </div>

            {/* Stop Details & Controls */}
            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="font-body text-xs uppercase tracking-[0.18em] text-[#85622F] font-semibold">
                  {currentStop.venueRef}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#381720] mt-2">
                  Stop {currentStop.number} — {currentStop.title}
                </h3>
                <p className="mt-3 text-[#71645D] leading-relaxed">{currentStop.description}</p>

                <div className="mt-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous walkthrough stop"
                    className="min-w-[46px] min-h-[46px] inline-flex items-center justify-center rounded-[4px] border border-[#B18A4E] text-[#381720] hover:bg-[#762C3B] hover:text-[#FBF8F1] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next walkthrough stop"
                    className="min-w-[46px] min-h-[46px] px-4 inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#762C3B] text-[#FBF8F1] font-medium text-sm hover:bg-[#51212D] transition-colors cursor-pointer flex-1"
                  >
                    <span>Next Space</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Honest Video Availability Note */}
              <div className="rounded-[6px] bg-[#F4EBDE]/75 border border-[#E2D9CC] p-3.5 flex items-start gap-2.5 text-xs text-[#71645D]">
                <VideoOff className="w-4 h-4 shrink-0 mt-0.5 text-[#85622F]" aria-hidden="true" />
                <span>
                  A playable venue video tour is currently unavailable for this demonstration. Please
                  explore the 12 guided photographic stops instead (not a 360-degree measured tour).
                </span>
              </div>
            </div>
          </div>

          {/* Numbered Thumbnail Strip */}
          <div className="p-4 sm:p-5 bg-[#F4EBDE]/65 border-t border-[#E2D9CC]">
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2">
              {WALKTHROUGH_STOPS.map((stop, idx) => {
                const active = idx === activeIndex;
                const asset = ASSET_MANIFEST[stop.assetKey];
                return (
                  <button
                    key={stop.id}
                    type="button"
                    aria-current={active ? 'step' : undefined}
                    onClick={() => setActiveIndex(idx)}
                    className={`text-left rounded-[6px] overflow-hidden border transition-all cursor-pointer ${
                      active
                        ? 'ring-2 ring-[#762C3B] border-[#762C3B] bg-[#FFFFFF]'
                        : 'border-[#E2D9CC] bg-[#FBF8F1] opacity-85 hover:opacity-100'
                    }`}
                  >
                    <ImageWithFallback src={asset?.src} alt={stop.title} aspectRatio="16 / 10" />
                    <div className="px-2 py-1.5">
                      <span className="block text-[10px] font-semibold text-[#85622F]">
                        {stop.number}
                      </span>
                      <span className="block text-[11px] font-medium text-[#381720] truncate">
                        {stop.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8">
          <DemoNotice>{WALKTHROUGH_DISCLOSURE}</DemoNotice>
        </div>
      </div>

      <InformationDialog
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title={`Stop ${currentStop.number} — ${currentStop.title}`}
        subtitle={currentStop.venueRef}
        maxWidthClass="max-w-4xl"
      >
        <div className="rounded-[8px] overflow-hidden border border-[#E2D9CC] mb-4">
          <ImageWithFallback
            src={currentAsset?.src}
            alt={currentAsset?.alt || currentStop.title}
            aspectRatio="16 / 10"
          />
        </div>
        <p className="text-[#392F2B] mb-4">{currentStop.description}</p>
        <DemoNotice>{WALKTHROUGH_DISCLOSURE}</DemoNotice>
      </InformationDialog>
    </section>
  );
}

export default VirtualVenueWalkthrough;

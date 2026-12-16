import { useState } from 'react';
import { STAGE_COLLECTION_NOTICE, WEDDING_STAGES } from '../data/weddingStages';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export function WeddingStageCollection() {
  const [activeId, setActiveId] = useState(WEDDING_STAGES[0].id);
  const activeStage = WEDDING_STAGES.find((s) => s.id === activeId) || WEDDING_STAGES[0];
  const stageAsset = ASSET_MANIFEST[activeStage.assetKey];

  return (
    <section
      id="wedding-stages"
      className="bg-[#F4EBDE] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="WEDDING STAGE / THE HEART OF THE CELEBRATION"
            title="Create a Beautiful Backdrop for Your Most Treasured Moments."
          />
          <p className="font-editorial text-2xl sm:text-3xl text-[#762C3B] shrink-0" data-aos="fade-up">
            The Ceremony Canvas
          </p>
        </div>

        {/* Interactive Stage Viewer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" data-aos="fade-up">
          {/* Selected Stage Arch Display */}
          <div className="lg:col-span-7 bg-[#FBF8F1] p-5 sm:p-6 rounded-[10px] border border-[#E2D9CC] shadow-md">
            <div className="arch-frame-soft arch-brass-outline border border-[#B18A4E]/45">
              <ImageWithFallback
                src={stageAsset?.src}
                alt={stageAsset?.alt || activeStage.title}
                aspectRatio="16 / 9"
                fallbackTitle={activeStage.title}
              />
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-start justify-between gap-5">
              <div>
                <p className="font-body text-xs uppercase tracking-[0.18em] text-[#85622F] font-semibold">
                  Stage {activeStage.number} · Decorative Inspiration
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#381720] mt-1">
                  {activeStage.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#71645D] leading-relaxed max-w-xl">
                  {activeStage.style}
                </p>
              </div>

              <div className="shrink-0">
                <p className="font-body text-[11px] uppercase tracking-[0.16em] text-[#85622F] mb-2">
                  Illustrative Palette
                </p>
                <div className="flex items-center gap-2">
                  {activeStage.palette.map((hex) => (
                    <div key={hex} className="flex flex-col items-center gap-1">
                      <span
                        className="w-7 h-7 rounded-full border border-[#392F2B]/20 shadow-inner"
                        style={{ backgroundColor: hex }}
                        title={hex}
                        aria-label={`Colour swatch ${hex}`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E2D9CC] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-body text-xs uppercase tracking-[0.15em] text-[#85622F] font-semibold mb-1.5">
                  Suitable Venue Concepts
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeStage.suitableVenues.map((v) => (
                    <span
                      key={v}
                      className="px-2.5 py-1 rounded-[4px] bg-[#F4EBDE] text-[#381720] text-xs font-medium"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-body text-xs uppercase tracking-[0.15em] text-[#85622F] font-semibold mb-1.5">
                  General Celebration Applications
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeStage.applications.map((a) => (
                    <span
                      key={a}
                      className="px-2.5 py-1 rounded-[4px] bg-[#E5EDE5] text-[#29493E] text-xs font-medium"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 12 Stage Concept Selector Directory */}
          <div className="lg:col-span-5">
            <p className="font-body text-xs uppercase tracking-[0.18em] text-[#85622F] font-semibold mb-3">
              Select a Stage Inspiration (12 Concepts)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {WEDDING_STAGES.map((stage) => {
                const isActive = stage.id === activeStage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveId(stage.id)}
                    className={`w-full text-left px-4 py-3 rounded-[6px] border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                      isActive
                        ? 'bg-[#762C3B] text-[#FBF8F1] border-[#762C3B] shadow-sm'
                        : 'bg-[#FBF8F1] text-[#381720] border-[#E2D9CC] hover:border-[#B18A4E]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`font-editorial text-lg shrink-0 ${
                          isActive ? 'text-[#E8D8B7]' : 'text-[#85622F]'
                        }`}
                      >
                        {stage.number}
                      </span>
                      <span className="font-display text-base font-medium truncate">
                        {stage.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
                      {stage.palette.slice(0, 3).map((hex) => (
                        <span
                          key={hex}
                          className="w-3 h-3 rounded-full border border-white/40"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8">
          <DemoNotice>{STAGE_COLLECTION_NOTICE}</DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default WeddingStageCollection;

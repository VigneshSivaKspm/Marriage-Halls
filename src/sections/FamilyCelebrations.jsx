import { FAMILY_CELEBRATIONS } from '../data/sectionContent';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';

export function FamilyCelebrations() {
  return (
    <section
      id="family-celebrations"
      className="bg-[#FBF8F1] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Dominant + 3 Supporting Photos */}
          <div className="lg:col-span-5 space-y-4" data-aos="fade-up">
            <div className="rounded-[8px] overflow-hidden border border-[#E2D9CC] shadow-md">
              <ImageWithFallback
                src={ASSET_MANIFEST.familyGathering.src}
                alt={ASSET_MANIFEST.familyGathering.alt}
                aspectRatio="3 / 2"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-[6px] overflow-hidden border border-[#E2D9CC]">
                <ImageWithFallback
                  src={ASSET_MANIFEST.outdoorReception.src}
                  alt={ASSET_MANIFEST.outdoorReception.alt}
                  aspectRatio="4 / 3"
                />
              </div>
              <div className="rounded-[6px] overflow-hidden border border-[#E2D9CC]">
                <ImageWithFallback
                  src={ASSET_MANIFEST.weddingTableDecor.src}
                  alt={ASSET_MANIFEST.weddingTableDecor.alt}
                  aspectRatio="4 / 3"
                />
              </div>
              <div className="rounded-[6px] overflow-hidden border border-[#E2D9CC]">
                <ImageWithFallback
                  src={ASSET_MANIFEST.archesWedding.src}
                  alt={ASSET_MANIFEST.archesWedding.alt}
                  aspectRatio="4 / 3"
                />
              </div>
            </div>
          </div>

          {/* Compact 12-Item Celebration Directory */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="BEYOND WEDDINGS / EVERY OCCASION DESERVES CELEBRATION"
              title="A Beautiful Setting for Every Meaningful Milestone."
              description="While grand and traditional weddings remain at the heart of LEO Marriage Halls, our four space concepts gracefully adapt to life's cherished gatherings."
            />

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
              {FAMILY_CELEBRATIONS.map((item) => (
                <div
                  key={item.title}
                  className="border-b border-[#E2D9CC] pb-3.5"
                >
                  <h3 className="font-display text-lg font-semibold text-[#381720]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#71645D]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FamilyCelebrations;

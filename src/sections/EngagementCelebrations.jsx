import { ENGAGEMENT_CONCEPTS } from '../data/sectionContent';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';

export function EngagementCelebrations() {
  return (
    <section
      id="engagement-celebrations"
      className="bg-[#F5E5E4]/65 leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              eyebrow="THE FIRST CHAPTER / SMALLER MOMENTS, BEAUTIFUL MEMORIES"
              title="Celebrate Every Step of the Journey."
              description="Warm, intimate venue spaces thoughtfully suited for engagements, family welcomes and joyful pre-wedding traditions."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {ENGAGEMENT_CONCEPTS.map((item, idx) => (
                <div
                  key={item.id}
                  data-aos="fade-up"
                  data-aos-delay={Math.min(idx * 50, 260)}
                  className="bg-[#FBF8F1] p-4 rounded-[8px] border border-[#D6A5A9]/55"
                >
                  <h3 className="font-display text-lg font-semibold text-[#51212D]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#71645D] leading-relaxed">{item.note}</p>
                </div>
              ))}
            </div>

            <p className="text-xs text-[#71645D] italic">
              Observance of pre-wedding rituals varies by family tradition. External wedding planning
              or entertainment services are independent of venue rental.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4" data-aos="fade-up">
            <div className="col-span-2 rounded-[8px] overflow-hidden border border-[#D6A5A9]/60 shadow-md">
              <ImageWithFallback
                src={ASSET_MANIFEST.engagementFloral.src}
                alt={ASSET_MANIFEST.engagementFloral.alt}
                aspectRatio="16 / 10"
              />
            </div>
            <div className="rounded-[8px] overflow-hidden border border-[#D6A5A9]/60">
              <ImageWithFallback
                src={ASSET_MANIFEST.gardenArchPhoto.src}
                alt={ASSET_MANIFEST.gardenArchPhoto.alt}
                aspectRatio="4 / 5"
              />
            </div>
            <div className="rounded-[8px] overflow-hidden border border-[#D6A5A9]/60">
              <ImageWithFallback
                src={ASSET_MANIFEST.pujaWelcome.src}
                alt={ASSET_MANIFEST.pujaWelcome.alt}
                aspectRatio="4 / 5"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EngagementCelebrations;

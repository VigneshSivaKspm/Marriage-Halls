import { MARRIAGE_HALLS } from '../data/marriageHalls';
import { DINING_STYLES, TRADITIONAL_FEAST_DISHES } from '../data/sectionContent';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { formatNumberIN } from '../utils/formatPrice';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import PrimaryButton from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';

export function DiningExperienceSection() {
  return (
    <section
      id="dining-experience"
      className="bg-[#F4EBDE] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="HOSPITALITY / SHARE THE JOY OF CELEBRATION"
            title="Beautiful Celebrations Deserve Beautiful Hospitality."
            description="Explore dining environments inspired by the warmth of traditional South Indian wedding feasts and the elegance of contemporary banquet experiences."
          />
          <div data-aos="fade-up" className="shrink-0">
            <PrimaryButton href="#kitchen-catering" variant="secondary">
              Explore Dining and Hospitality Information
            </PrimaryButton>
          </div>
        </div>

        {/* Four Dining Experience Styles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {DINING_STYLES.map((style, idx) => {
            const asset = ASSET_MANIFEST[style.assetKey];
            return (
              <article
                key={style.id}
                data-aos="fade-up"
                data-aos-delay={Math.min(idx * 65, 220)}
                className="bg-[#FBF8F1] rounded-[8px] overflow-hidden border border-[#E2D9CC] shadow-sm flex flex-col"
              >
                <ImageWithFallback
                  src={asset?.src}
                  alt={asset?.alt || style.title}
                  aspectRatio="16 / 10"
                />
                <div className="p-5 flex-1">
                  <h3 className="font-display text-xl font-semibold text-[#381720]">
                    {style.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#71645D] leading-relaxed">
                    {style.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dining Capacities & Traditional Feast Inspiration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Canonical Per-Sitting Dining Capacities */}
          <div
            className="lg:col-span-6 bg-[#FBF8F1] rounded-[8px] border border-[#E2D9CC] p-6 sm:p-7"
            data-aos="fade-up"
          >
            <p className="font-body text-xs uppercase tracking-[0.18em] text-[#85622F] font-semibold mb-2">
              Illustrative Dining Capacities per Sitting
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#381720] mb-5">
              Space for Every Family Sitting
            </h3>
            <div className="divide-y divide-[#E2D9CC]">
              {MARRIAGE_HALLS.map((hall) => (
                <div key={hall.id} className="py-3.5 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-lg font-semibold text-[#381720]">
                      {hall.name}
                    </p>
                    <p className="text-xs text-[#71645D]">{hall.environmentType} Environment</p>
                  </div>
                  <p className="font-display text-xl font-semibold text-[#762C3B]">
                    {formatNumberIN(hall.diningCapacity)} guests
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-[#71645D]">
              These are fictional dining arrangement examples, not approved occupancy figures.
            </p>
          </div>

          {/* Illustrative Traditional Wedding Feast Inspiration */}
          <div
            className="lg:col-span-6 bg-[#29493E] text-[#FBF8F1] rounded-[8px] border border-[#45675B] p-6 sm:p-7"
            data-aos="fade-up"
            data-aos-delay="90"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center mb-5">
              <div className="sm:col-span-5 rounded-[6px] overflow-hidden border border-[#E8D8B7]/35">
                <ImageWithFallback
                  src={ASSET_MANIFEST.diningBananaLeafAlt.src}
                  alt={ASSET_MANIFEST.diningBananaLeafAlt.alt}
                  aspectRatio="4 / 3"
                />
              </div>
              <div className="sm:col-span-7">
                <p className="font-body text-xs uppercase tracking-[0.18em] text-[#E8D8B7]">
                  Cultural Feast Inspiration
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#FBF8F1] mt-1">
                  Traditional South Indian Wedding Feast
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {TRADITIONAL_FEAST_DISHES.map((dish) => (
                <span
                  key={dish}
                  className="px-3 py-1.5 rounded-[4px] bg-[#45675B]/75 border border-[#E5EDE5]/20 text-xs sm:text-sm text-[#FBF8F1]"
                >
                  {dish}
                </span>
              ))}
            </div>

            <p className="mt-5 text-xs text-[#E5EDE5]/85 leading-relaxed">
              Food items shown are presentation inspirations only. Catering services and menus are
              not automatically included in venue rental packages.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <DemoNotice>
            Food and catering services are not automatically included in base hall rental prices.
            Actual menus, per-sitting capacity and external catering arrangements must be confirmed
            separately.
          </DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default DiningExperienceSection;

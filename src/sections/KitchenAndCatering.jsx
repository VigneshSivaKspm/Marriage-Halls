import { KITCHEN_AREAS } from '../data/sectionContent';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export function KitchenAndCatering() {
  return (
    <section
      id="kitchen-catering"
      className="bg-[#FBF8F1] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4" data-aos="fade-up">
            <div className="rounded-[8px] overflow-hidden border border-[#E2D9CC] shadow-md">
              <ImageWithFallback
                src={ASSET_MANIFEST.kitchenPrep.src}
                alt={ASSET_MANIFEST.kitchenPrep.alt}
                aspectRatio="3 / 2"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-[6px] overflow-hidden border border-[#E2D9CC]">
                <ImageWithFallback
                  src={ASSET_MANIFEST.kitchenEquipment.src}
                  alt={ASSET_MANIFEST.kitchenEquipment.alt}
                  aspectRatio="4 / 3"
                />
              </div>
              <div className="rounded-[6px] overflow-hidden border border-[#E2D9CC]">
                <ImageWithFallback
                  src={ASSET_MANIFEST.diningBanquet.src}
                  alt={ASSET_MANIFEST.diningBanquet.alt}
                  aspectRatio="4 / 3"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              eyebrow="DINING SUPPORT / THOUGHTFUL PREPARATION"
              title="Supporting the Hospitality Behind Every Celebration."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {KITCHEN_AREAS.map((area, idx) => (
                <div
                  key={area.title}
                  data-aos="fade-up"
                  data-aos-delay={Math.min(idx * 45, 240)}
                  className="bg-[#FFFFFF] p-4 rounded-[8px] border border-[#E2D9CC]"
                >
                  <p className="font-editorial text-lg text-[#B18A4E]">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#381720] mt-1">
                    {area.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#71645D] leading-relaxed">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>

            <DemoNotice>
              Kitchen facilities and catering arrangements are illustrative. Actual kitchen
              suitability, food safety requirements, catering permissions, menus, dietary
              requirements and commercial terms must be confirmed with the venue and relevant
              catering professionals.
            </DemoNotice>
          </div>
        </div>
      </div>
    </section>
  );
}

export default KitchenAndCatering;

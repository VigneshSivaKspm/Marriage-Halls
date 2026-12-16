import { TRADITIONAL_CEREMONIES } from '../data/sectionContent';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import PrimaryButton from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';

export function TraditionalTamilWeddings() {
  return (
    <section id="traditional-weddings" className="bg-[#FBF8F1] leo-section-pad border-t border-[#E2D9CC]">
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-14">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="TRADITION / THE BEAUTY OF TIMELESS CEREMONIES"
              title="Rooted in Tradition. Made for Beautiful Beginnings."
              description="Explore venue concepts inspired by meaningful Tamil wedding traditions, sacred ceremonial moments, family gatherings and the beauty of traditional South Indian hospitality."
            />
            <div className="mt-6">
              <PrimaryButton href="#wedding-stages" variant="secondary">
                Explore Traditional Wedding Venue Concepts
              </PrimaryButton>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-center" data-aos="fade-up">
            <div className="col-span-7 arch-frame-soft arch-brass-outline border border-[#B18A4E]/45 shadow-md">
              <ImageWithFallback
                src={ASSET_MANIFEST.tamilMandap.src}
                alt={ASSET_MANIFEST.tamilMandap.alt}
                aspectRatio="4 / 5"
              />
            </div>
            <div className="col-span-5 space-y-4">
              <div className="rounded-[6px] overflow-hidden border border-[#E2D9CC] shadow-sm">
                <ImageWithFallback
                  src={ASSET_MANIFEST.garlandStitching.src}
                  alt={ASSET_MANIFEST.garlandStitching.alt}
                  aspectRatio="4 / 3"
                />
              </div>
              <div className="rounded-[6px] overflow-hidden border border-[#E2D9CC] shadow-sm">
                <ImageWithFallback
                  src={ASSET_MANIFEST.diningBananaLeaf.src}
                  alt={ASSET_MANIFEST.diningBananaLeaf.alt}
                  aspectRatio="4 / 3"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Eight Traditional Ceremony Inspirations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRADITIONAL_CEREMONIES.map((ceremony, idx) => (
            <div
              key={ceremony.id}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 55, 280)}
              className="bg-[#FFFFFF] p-6 rounded-[8px] border border-[#E2D9CC] shadow-sm flex flex-col justify-between"
            >
              <div>
                <p className="font-editorial text-xl text-[#B18A4E]">
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#381720] mt-2">
                  {ceremony.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#71645D] leading-relaxed">
                  {ceremony.description}
                </p>
              </div>
              <div className="mt-5 h-px w-12 bg-[#B18A4E]/60" aria-hidden="true" />
            </div>
          ))}
        </div>

        <div className="mt-8">
          <DemoNotice>
            Family customs, rituals and ceremonial sequences vary richly across Tamil Nadu and
            diverse communities. These conceptual inspirations welcome every family&apos;s own
            traditions without prescribing religious procedures.
          </DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default TraditionalTamilWeddings;

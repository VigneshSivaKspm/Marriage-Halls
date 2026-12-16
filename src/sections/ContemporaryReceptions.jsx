import { RECEPTION_CONCEPTS } from '../data/sectionContent';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import PrimaryButton from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';

export function ContemporaryReceptions() {
  return (
    <section
      id="contemporary-receptions"
      className="bg-[#381720] text-[#FBF8F1] leo-section-pad burgundy-lattice-bg"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
          <div className="lg:col-span-7">
            <SectionHeading
              dark
              eyebrow="ELEGANCE / CONTEMPORARY CELEBRATIONS"
              title="Celebrate Love in a Setting as Beautiful as the Moment."
              description="Spacious reception halls designed for refined evening hospitality, graceful lighting and welcoming guest seating."
            />
          </div>
          <div className="lg:col-span-5 lg:text-right" data-aos="fade-up">
            <PrimaryButton href="#wedding-atelier" variant="dark">
              Discover Reception Venue Inspiration
            </PrimaryButton>
          </div>
        </div>

        {/* Panoramic Reception Visual Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-12" data-aos="fade-up">
          <div className="lg:col-span-8 rounded-[8px] overflow-hidden border border-[#B18A4E]/45 shadow-xl">
            <ImageWithFallback
              src={ASSET_MANIFEST.receptionPanoramic.src}
              alt={ASSET_MANIFEST.receptionPanoramic.alt}
              aspectRatio="16 / 9"
            />
          </div>
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-5">
            <div className="rounded-[8px] overflow-hidden border border-[#B18A4E]/45">
              <ImageWithFallback
                src={ASSET_MANIFEST.receptionTable.src}
                alt={ASSET_MANIFEST.receptionTable.alt}
                aspectRatio="16 / 10"
              />
            </div>
            <div className="rounded-[8px] overflow-hidden border border-[#B18A4E]/45">
              <ImageWithFallback
                src={ASSET_MANIFEST.receptionSoftLight.src}
                alt={ASSET_MANIFEST.receptionSoftLight.alt}
                aspectRatio="16 / 10"
              />
            </div>
          </div>
        </div>

        {/* Eight Reception Environment Concepts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {RECEPTION_CONCEPTS.map((rec, idx) => (
            <div
              key={rec.id}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 55, 280)}
              className="bg-[#51212D]/75 border border-[#65404A] rounded-[8px] p-5"
            >
              <p className="font-body text-xs uppercase tracking-[0.18em] text-[#E8D8B7]">
                Concept {String(idx + 1).padStart(2, '0')}
              </p>
              <h3 className="font-display text-xl font-semibold text-[#FBF8F1] mt-2">
                {rec.title}
              </h3>
              <p className="mt-2 text-sm text-[#F4EBDE]/80 leading-relaxed">{rec.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <DemoNotice variant="dark">
            Reception styling and floral themes are visual inspiration only and are not automatically
            included in base hall rental packages.
          </DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default ContemporaryReceptions;

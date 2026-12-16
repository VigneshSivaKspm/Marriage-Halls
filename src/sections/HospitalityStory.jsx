import { HOSPITALITY_VALUES } from '../data/sectionContent';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';

export function HospitalityStory() {
  return (
    <section id="hospitality-story" className="bg-[#F4EBDE] leo-section-pad border-t border-[#E2D9CC]">
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Editorial Architectural Collage */}
          <div className="lg:col-span-6 relative" data-aos="fade-up">
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-8 arch-frame-signature arch-brass-outline border border-[#B18A4E]/45 shadow-lg">
                <ImageWithFallback
                  src={ASSET_MANIFEST.heritageArchway.src}
                  alt={ASSET_MANIFEST.heritageArchway.alt}
                  aspectRatio="4 / 5"
                  fallbackTitle="Heritage Hospitality Corridor"
                />
              </div>
              <div className="col-span-4 space-y-4">
                <div className="rounded-[6px] overflow-hidden border border-[#B18A4E]/45 shadow-md">
                  <ImageWithFallback
                    src={ASSET_MANIFEST.brassLamp.src}
                    alt={ASSET_MANIFEST.brassLamp.alt}
                    aspectRatio="3 / 4"
                    fallbackTitle="Traditional Brass Lamp"
                  />
                </div>
                <div className="rounded-[6px] overflow-hidden border border-[#B18A4E]/45 shadow-md">
                  <ImageWithFallback
                    src={ASSET_MANIFEST.grandEntrance.src}
                    alt={ASSET_MANIFEST.grandEntrance.alt}
                    aspectRatio="4 / 3"
                    fallbackTitle="Venue Entrance"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Hospitality Story Copy */}
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="OUR PHILOSOPHY / CELEBRATIONS WITH HEART"
              title="More Than a Venue. A Place That Becomes Part of Your Story."
              tamilText="குடும்பங்கள் ஒன்றிணையும் இடம். இனிய நினைவுகள் உருவாகும் தருணம்."
            />

            <div className="space-y-4 text-[#392F2B] leading-relaxed">
              <p>
                LEO Marriage Halls represents a contemporary wedding venue concept inspired by the
                warmth of South Indian hospitality and the timeless significance of family
                celebrations.
              </p>
              <p>
                From the sacred moments of a traditional wedding ceremony to the joy of an elegant
                reception, our fictional venue collection brings together beautiful architectural
                spaces, thoughtfully considered guest facilities and meaningful celebration
                environments.
              </p>
              <p>
                Our demonstration philosophy celebrates the importance of family, tradition, comfort
                and the small details that make a special day unforgettable.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-[#FBF8F1] p-5 rounded-[8px] border border-[#E2D9CC]">
                <p className="font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold">
                  Our Mission
                </p>
                <p className="mt-2 text-sm text-[#392F2B] leading-relaxed">
                  To showcase elegant wedding venue concepts where beautiful celebration spaces,
                  meaningful traditions and thoughtful guest experiences come together.
                </p>
              </div>
              <div className="bg-[#FBF8F1] p-5 rounded-[8px] border border-[#E2D9CC]">
                <p className="font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold">
                  Our Vision
                </p>
                <p className="mt-2 text-sm text-[#392F2B] leading-relaxed">
                  To represent a premium marriage hall destination inspired by cultural heritage,
                  contemporary hospitality and memorable family celebrations.
                </p>
              </div>
            </div>

            <blockquote className="editorial-caption-line font-display italic text-xl text-[#762C3B] py-1">
              “Every family deserves a beautiful place to celebrate its most meaningful moments.”
            </blockquote>
          </div>
        </div>

        {/* Eight Hospitality Values */}
        <div className="mt-16 pt-12 border-t border-[#E2D9CC]">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-[#85622F] font-semibold mb-6">
            Eight Pillars of Hospitality
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOSPITALITY_VALUES.map((val, idx) => (
              <div
                key={val.title}
                data-aos="fade-up"
                data-aos-delay={Math.min(idx * 55, 280)}
                className="bg-[#FBF8F1] p-5 rounded-[8px] border border-[#E2D9CC]"
              >
                <span className="font-editorial text-2xl text-[#B18A4E]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-lg font-semibold text-[#381720] mt-2">
                  {val.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#71645D] leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HospitalityStory;

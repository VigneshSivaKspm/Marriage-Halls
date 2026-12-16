import { CheckCircle2 } from 'lucide-react';
import { PREPARATION_SUITES } from '../data/sectionContent';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export function BridalAndGroomRooms() {
  const bridalImg = ASSET_MANIFEST[PREPARATION_SUITES.bridal.assetKey];
  const groomImg = ASSET_MANIFEST[PREPARATION_SUITES.groom.assetKey];

  return (
    <section
      id="preparation-rooms"
      className="bg-[#F4EBDE] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <SectionHeading
          eyebrow="PRIVATE MOMENTS / COMFORT BEFORE THE CELEBRATION"
          title="A Beautiful Space to Prepare for Your Beautiful Day."
          className="mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* The Pearl Bridal Suite */}
          <article
            data-aos="fade-up"
            className="bg-[#FBF8F1] rounded-[10px] border border-[#E2D9CC] overflow-hidden shadow-md flex flex-col"
          >
            <ImageWithFallback
              src={bridalImg?.src}
              alt={bridalImg?.alt || PREPARATION_SUITES.bridal.name}
              aspectRatio="4 / 3"
            />
            <div className="p-6 sm:p-8 flex-1">
              <p className="font-body text-xs uppercase tracking-[0.18em] text-[#85622F] font-semibold">
                Bridal Suite Concept
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#381720] mt-1">
                {PREPARATION_SUITES.bridal.name}
              </h3>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#392F2B]">
                {PREPARATION_SUITES.bridal.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[#762C3B] shrink-0 mt-0.5"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* The Heritage Groom Suite */}
          <article
            data-aos="fade-up"
            data-aos-delay="100"
            className="bg-[#FBF8F1] rounded-[10px] border border-[#E2D9CC] overflow-hidden shadow-md flex flex-col"
          >
            <ImageWithFallback
              src={groomImg?.src}
              alt={groomImg?.alt || PREPARATION_SUITES.groom.name}
              aspectRatio="4 / 3"
            />
            <div className="p-6 sm:p-8 flex-1">
              <p className="font-body text-xs uppercase tracking-[0.18em] text-[#85622F] font-semibold">
                Groom Suite Concept
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#381720] mt-1">
                {PREPARATION_SUITES.groom.name}
              </h3>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#392F2B]">
                {PREPARATION_SUITES.groom.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[#45675B] shrink-0 mt-0.5"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        {/* Additional Family Preparation Concepts */}
        <div
          className="mt-8 bg-[#FBF8F1] rounded-[8px] border border-[#E2D9CC] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
          data-aos="fade-up"
        >
          <p className="font-display text-lg font-semibold text-[#381720] shrink-0">
            Additional Family Preparation Concepts
          </p>
          <div className="flex flex-wrap gap-2.5">
            {PREPARATION_SUITES.familyConcepts.map((c) => (
              <span
                key={c}
                className="px-3.5 py-1.5 rounded-[4px] bg-[#F4EBDE] border border-[#E2D9CC] text-xs sm:text-sm text-[#51212D]"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <DemoNotice>
            Preparation suite descriptions are illustrative concepts; actual room allocation,
            privacy locks and inclusions depend on the selected hall and written rental terms.
          </DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default BridalAndGroomRooms;

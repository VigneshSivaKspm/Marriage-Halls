import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { FAMILY_PERSPECTIVES } from '../data/sectionContent';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export function FamilyPerspectives() {
  const [index, setIndex] = useState(0);
  const current = FAMILY_PERSPECTIVES[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + FAMILY_PERSPECTIVES.length) % FAMILY_PERSPECTIVES.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % FAMILY_PERSPECTIVES.length);
  };

  return (
    <section
      id="family-perspectives"
      className="bg-[#FBF8F1] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <SectionHeading
          eyebrow="THE EXPERIENCES FAMILIES VALUE"
          title="Beautiful Spaces. Meaningful Family Memories."
          description="The following fictional perspectives illustrate what families may value when choosing a marriage hall for an important celebration."
          className="mb-12"
        />

        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F4EBDE] rounded-[10px] border border-[#E2D9CC] p-6 sm:p-10 shadow-sm"
          data-aos="fade-up"
        >
          <div className="lg:col-span-5">
            <div className="arch-frame-soft arch-brass-outline border border-[#B18A4E]/45">
              <ImageWithFallback
                src={ASSET_MANIFEST.heritageEntrance.src}
                alt={ASSET_MANIFEST.heritageEntrance.alt}
                aspectRatio="4 / 3"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6" aria-live="polite">
            <Quote className="w-9 h-9 text-[#B18A4E]" strokeWidth={1.3} aria-hidden="true" />
            <blockquote className="font-display text-2xl sm:text-3xl text-[#381720] leading-snug">
              “{current.quote}”
            </blockquote>
            <div className="pt-2 border-t border-[#D8C6AF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-display text-lg font-semibold text-[#762C3B]">
                  {current.author}
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-[#85622F]">
                  {current.context} &bull; Fictional Demonstration Perspective
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous fictional perspective"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border border-[#B18A4E] bg-[#FBF8F1] text-[#381720] hover:bg-[#762C3B] hover:text-[#FBF8F1] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <span className="text-xs font-medium text-[#71645D] px-2">
                  {index + 1} / {FAMILY_PERSPECTIVES.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next fictional perspective"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border border-[#B18A4E] bg-[#FBF8F1] text-[#381720] hover:bg-[#762C3B] hover:text-[#FBF8F1] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <DemoNotice>
            All perspectives shown are fictional demonstration statements illustrating general family
            priorities. They are not verified customer testimonials or reviews.
          </DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default FamilyPerspectives;

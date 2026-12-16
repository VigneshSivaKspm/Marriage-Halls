import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQS } from '../data/sectionContent';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';

export function FAQ() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  return (
    <section id="faq" className="bg-[#F4EBDE] leo-section-pad border-t border-[#E2D9CC]">
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <SectionHeading
              eyebrow="A LITTLE MORE CLARITY"
              title="Everything You May Want to Know Before Choosing Your Venue."
            />
            <div className="arch-frame-soft arch-brass-outline border border-[#B18A4E]/45 shadow-md" data-aos="fade-up">
              <ImageWithFallback
                src={ASSET_MANIFEST.heritageMandapamMain.src}
                alt={ASSET_MANIFEST.heritageMandapamMain.alt}
                aspectRatio="4 / 3"
              />
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#D8C6AF] border-y border-[#D8C6AF]" data-aos="fade-up">
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `${faq.id}-panel`;
              const btnId = `${faq.id}-button`;

              return (
                <div key={faq.id} className="bg-[#FBF8F1]/65">
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? '' : faq.id)}
                      className="w-full min-h-[60px] px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FBF8F1] transition-colors cursor-pointer"
                    >
                      <span className="font-display text-lg sm:text-xl font-semibold text-[#381720]">
                        {faq.question}
                      </span>
                      <span className="w-8 h-8 rounded-full border border-[#B18A4E] flex items-center justify-center shrink-0 text-[#762C3B]">
                        {isOpen ? (
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="px-5 pb-5 pt-1 text-sm sm:text-base text-[#71645D] leading-relaxed"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;

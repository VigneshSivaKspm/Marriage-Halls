import { CheckCircle2, Sparkles } from 'lucide-react';
import { VENDOR_CATEGORIES, VENDOR_COORDINATION_CHECKS } from '../data/sectionContent';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export function DecorationAndVendors() {
  return (
    <section
      id="decoration-vendors"
      className="bg-[#F4EBDE] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="MAKE IT YOUR OWN / CREATIVE FLEXIBILITY"
              title="Bring Your Celebration Vision Into the Venue."
              description="Understanding how external wedding specialists collaborate with a marriage hall helps families plan decoration, catering, photography and logistics seamlessly."
            />

            <div>
              <p className="font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold mb-3">
                Ten Illustrative External Vendor Categories
              </p>
              <div className="flex flex-wrap gap-2">
                {VENDOR_CATEGORIES.map((cat) => (
                  <span
                    key={cat}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-[#FBF8F1] border border-[#E2D9CC] text-xs sm:text-sm font-medium text-[#381720]"
                  >
                    <Sparkles className="w-3 h-3 text-[#B18A4E]" aria-hidden="true" />
                    {cat}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-[#FBF8F1] p-6 rounded-[8px] border border-[#E2D9CC]">
              <p className="font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold mb-3">
                Essential Venue Coordination Considerations
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#392F2B]">
                {VENDOR_COORDINATION_CHECKS.map((check) => (
                  <li key={check} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#45675B] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{check}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4" data-aos="fade-up">
            <div className="col-span-2 rounded-[8px] overflow-hidden border border-[#E2D9CC] shadow-md">
              <ImageWithFallback
                src={ASSET_MANIFEST.tamilMandap.src}
                alt={ASSET_MANIFEST.tamilMandap.alt}
                aspectRatio="16 / 10"
              />
            </div>
            <div className="rounded-[6px] overflow-hidden border border-[#E2D9CC]">
              <ImageWithFallback
                src={ASSET_MANIFEST.jasmineGarland.src}
                alt={ASSET_MANIFEST.jasmineGarland.alt}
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
          </div>
        </div>

        <div className="mt-8">
          <DemoNotice>
            Third-party vendor services, decorations, catering and photography are not included in
            base venue rental. No preferred vendor partnerships or external vendor availabilities are
            claimed.
          </DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default DecorationAndVendors;

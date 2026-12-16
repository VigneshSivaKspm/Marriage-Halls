import { Accessibility } from 'lucide-react';
import { ACCESSIBILITY_CONSIDERATIONS } from '../data/sectionContent';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export function AccessibilityAndComfort() {
  return (
    <section
      id="accessibility-comfort"
      className="bg-[#E5EDE5]/80 leo-section-pad border-t border-[#45675B]/20"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="HOSPITALITY FOR EVERY GENERATION"
              title="Every Guest Should Feel Welcome."
              description="Weddings unite elders, children and extended family under one roof. These ten considerations outline what thoughtful venue accessibility encompasses."
            />
          </div>
          <div className="lg:col-span-5 rounded-[8px] overflow-hidden border border-[#45675B]/30 shadow-md" data-aos="fade-up">
            <ImageWithFallback
              src={ASSET_MANIFEST.accessibleCorridor.src}
              alt={ASSET_MANIFEST.accessibleCorridor.alt}
              aspectRatio="16 / 10"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {ACCESSIBILITY_CONSIDERATIONS.map((item, idx) => (
            <div
              key={item.title}
              data-aos="fade-up"
              data-aos-delay={Math.min((idx % 5) * 55, 220)}
              className="bg-[#FBF8F1] p-5 rounded-[8px] border border-[#45675B]/25 shadow-sm"
            >
              <Accessibility className="w-5 h-5 text-[#29493E] mb-3" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-[#381720]">{item.title}</h3>
              <p className="mt-1.5 text-sm text-[#71645D] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <DemoNotice variant="jade">
            These are general accessibility and guest comfort considerations. Actual venue
            accessibility features, lift availability, mobility arrangements and compliance must be
            verified before booking.
          </DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default AccessibilityAndComfort;

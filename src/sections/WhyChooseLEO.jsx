import { CheckCircle2 } from 'lucide-react';
import { CONTENT_COUNTS, VENUE_DIFFERENTIATORS } from '../data/sectionContent';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';

export function WhyChooseLEO() {
  return (
    <section
      id="why-choose-leo"
      className="bg-[#381720] text-[#FBF8F1] leo-section-pad burgundy-lattice-bg"
    >
      <div className="leo-container">
        <SectionHeading
          dark
          eyebrow="THE LEO VENUE PHILOSOPHY"
          title="Because Your Special Day Deserves Thoughtful Details."
          description="Twelve illustrative venue differentiators and actual website content highlights demonstrating our commitment to serene South Indian wedding hospitality."
          className="mb-12"
        />

        {/* Website Content Highlights Strip */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4 mb-12"
          data-aos="fade-up"
        >
          {CONTENT_COUNTS.map((item) => (
            <div
              key={item.label}
              className="bg-[#51212D]/85 border border-[#B18A4E]/45 rounded-[8px] p-4 text-center"
            >
              <p className="text-capacity-figure font-semibold text-[#E8D8B7]">{item.figure}</p>
              <p className="mt-1.5 text-xs text-[#F4EBDE]/90 leading-snug">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Twelve Differentiators */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {VENUE_DIFFERENTIATORS.map((diff, idx) => (
            <div
              key={diff.title}
              data-aos="fade-up"
              data-aos-delay={Math.min((idx % 4) * 55, 220)}
              className="bg-[#51212D]/65 border border-[#65404A] rounded-[8px] p-5"
            >
              <div className="flex items-center gap-2 text-[#E8D8B7] mb-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span className="font-body text-xs uppercase tracking-wider">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#FBF8F1]">{diff.title}</h3>
              <p className="mt-2 text-sm text-[#F4EBDE]/80 leading-relaxed">{diff.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <DemoNotice variant="dark">
            Displayed figures reflect implemented demonstration website content counts rather than
            commercial performance metrics, completed bookings or operational awards.
          </DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseLEO;

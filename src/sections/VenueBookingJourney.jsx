import { BOOKING_JOURNEY_STAGES } from '../data/sectionContent';
import SectionHeading from '../components/SectionHeading';
import PrimaryButton from '../components/PrimaryButton';

export function VenueBookingJourney() {
  return (
    <section
      id="booking-journey"
      className="bg-[#FBF8F1] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="YOUR VENUE JOURNEY / FROM DISCOVERY TO CELEBRATION"
            title="Beautiful Beginnings Start With the Right Information."
            description="Seven clear stages illustrating how families typically move from online venue exploration to verified in-person confirmation."
          />
          <div data-aos="fade-up" className="shrink-0">
            <PrimaryButton href="#venue-enquiry">Preview Your Venue Enquiry</PrimaryButton>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {BOOKING_JOURNEY_STAGES.map((stage, idx) => (
            <div
              key={stage.step}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 55, 300)}
              className="relative bg-[#FFFFFF] rounded-[8px] border border-[#E2D9CC] p-5 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-editorial text-2xl text-[#762C3B] font-semibold">
                    {stage.step}
                  </span>
                  <span className="h-px flex-1 ml-3 bg-[#B18A4E]/45" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#381720] leading-snug">
                  {stage.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#71645D] leading-relaxed">
                  {stage.description}
                </p>
              </div>
              <div className="mt-4 h-1 w-8 rounded-full bg-[#B18A4E]/60" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default VenueBookingJourney;

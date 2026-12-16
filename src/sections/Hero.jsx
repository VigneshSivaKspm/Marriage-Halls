import { ASSET_MANIFEST } from '../data/assetManifest';
import PrimaryButton from '../components/PrimaryButton';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

const HERO_STRIP_HIGHLIGHTS = [
  'Four Illustrative Venue Spaces',
  'Traditional and Contemporary Wedding Concepts',
  'Dedicated Dining Experiences',
  'Guest Accommodation Concepts',
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative bg-[#FBF8F1] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24 overflow-hidden heritage-lattice-bg"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 xl:col-span-6 relative z-10">
            <p className="hero-reveal-step-1 font-body text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-[#85622F] mb-4">
              LEO MARRIAGE HALLS / WEDDING &amp; CELEBRATION VENUES
            </p>

            <h1 className="hero-reveal-step-2 text-hero-display font-semibold text-[#381720] tracking-tight">
              Where Beautiful{' '}
              <span className="block">
                Beginnings Become
              </span>{' '}
              <span className="text-[#85622F] italic font-medium">Forever Memories.</span>
            </h1>

            <p
              lang="ta"
              className="hero-reveal-step-2 font-tamil-serif text-base sm:text-lg text-[#762C3B] mt-5"
            >
              மங்கலமான தொடக்கங்கள், மறக்க முடியாத நினைவுகள்.
            </p>

            <p className="hero-reveal-step-3 mt-5 text-base sm:text-[17.5px] leading-relaxed text-[#71645D] max-w-xl">
              Discover elegant marriage halls, beautiful ceremonial spaces and thoughtfully designed
              guest facilities — inspired by the warmth of South Indian traditions and the
              sophistication of contemporary wedding celebrations.
            </p>

            {/* Primary and Secondary CTAs */}
            <div className="hero-reveal-step-3 mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <PrimaryButton href="#halls" variant="primary">
                Explore Our Marriage Halls
              </PrimaryButton>
              <PrimaryButton href="#venue-enquiry" variant="secondary">
                Plan a Venue Visit
              </PrimaryButton>
            </div>

            {/* Compact Architectural Information Strip */}
            <div className="hero-reveal-step-3 mt-10 pt-6 border-t border-[#E2D9CC] grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {HERO_STRIP_HIGHLIGHTS.map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm text-[#392F2B]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B18A4E] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 max-w-xl">
              <DemoNotice>
                Fictional marriage hall and wedding venue demonstration. Highlighted venue
                concepts describe static demonstration content rather than verified operating facilities.
              </DemoNotice>
            </div>
          </div>

          {/* Right Layered Architectural Arch Composition */}
          <div className="lg:col-span-6 xl:col-span-6 relative">
            <div className="relative mx-auto max-w-[600px] lg:max-w-none lg:pl-6">
              {/* Dominant Oversized Architectural Arch Frame */}
              <div className="arch-frame-signature arch-brass-outline shadow-2xl border border-[#B18A4E]/45 bg-[#F4EBDE]">
                <ImageWithFallback
                  src={ASSET_MANIFEST.heroMain.src}
                  alt={ASSET_MANIFEST.heroMain.alt}
                  priority
                  aspectRatio="4 / 5"
                  className="max-h-[700px]"
                  fallbackTitle="A Place for Forever"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#381720]/85 via-[#381720]/30 to-transparent p-6 sm:p-8 text-[#FBF8F1]">
                  <p className="font-editorial text-xl sm:text-2xl tracking-wide text-[#E8D8B7]">
                    A Place for Forever
                  </p>
                  <p className="font-body text-xs sm:text-sm text-[#FBF8F1]/90 mt-1">
                    Illustrative Grand Ceremonial Hall Concept — LEO Celebration Palace
                  </p>
                </div>
              </div>

              {/* Supporting Photograph 01 — Traditional Wedding Mandapam */}
              <div
                className="hidden sm:block absolute -left-4 lg:-left-10 bottom-20 w-44 md:w-52 rounded-[6px] overflow-hidden border-4 border-[#FBF8F1] shadow-xl bg-[#F4EBDE]"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <ImageWithFallback
                  src={ASSET_MANIFEST.heroMandapamSupport.src}
                  alt={ASSET_MANIFEST.heroMandapamSupport.alt}
                  aspectRatio="3 / 4"
                  fallbackTitle="Traditional Mandapam"
                />
                <div className="px-3 py-2 bg-[#FBF8F1] text-[11px] font-medium text-[#51212D] border-t border-[#E2D9CC]">
                  Traditional Mandapam Concept
                </div>
              </div>

              {/* Supporting Photograph 02 — Contemporary Reception */}
              <div
                className="hidden sm:block absolute -right-2 lg:-right-4 top-12 w-44 md:w-52 rounded-[6px] overflow-hidden border-4 border-[#FBF8F1] shadow-xl bg-[#F4EBDE]"
                data-aos="fade-up"
                data-aos-delay="180"
              >
                <ImageWithFallback
                  src={ASSET_MANIFEST.heroReceptionSupport.src}
                  alt={ASSET_MANIFEST.heroReceptionSupport.alt}
                  aspectRatio="4 / 3"
                  fallbackTitle="Reception Environment"
                />
                <div className="px-3 py-2 bg-[#FBF8F1] text-[11px] font-medium text-[#51212D] border-t border-[#E2D9CC]">
                  Contemporary Reception Concept
                </div>
              </div>
            </div>

            {/* Mobile Supporting Photographs Row */}
            <div className="grid grid-cols-2 gap-3 mt-4 sm:hidden">
              <div className="rounded-[6px] overflow-hidden border border-[#E2D9CC] bg-[#FFFFFF]">
                <ImageWithFallback
                  src={ASSET_MANIFEST.heroMandapamSupport.src}
                  alt={ASSET_MANIFEST.heroMandapamSupport.alt}
                  aspectRatio="4 / 3"
                />
                <p className="p-2 text-[11px] font-medium text-[#51212D]">
                  Traditional Mandapam Concept
                </p>
              </div>
              <div className="rounded-[6px] overflow-hidden border border-[#E2D9CC] bg-[#FFFFFF]">
                <ImageWithFallback
                  src={ASSET_MANIFEST.heroReceptionSupport.src}
                  alt={ASSET_MANIFEST.heroReceptionSupport.alt}
                  aspectRatio="4 / 3"
                />
                <p className="p-2 text-[11px] font-medium text-[#51212D]">
                  Contemporary Reception Concept
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

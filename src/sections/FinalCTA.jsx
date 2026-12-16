import BRAND_CONFIG from '../config/brand';
import { ASSET_MANIFEST } from '../data/assetManifest';
import PrimaryButton from '../components/PrimaryButton';
import OrnamentalDivider from '../components/OrnamentalDivider';

export function FinalCTA() {
  return (
    <section
      id="final-cta"
      className="relative overflow-hidden bg-[#381720] text-[#FBF8F1] py-24 sm:py-32"
    >
      {/* Background Venue Photograph with Controlled Royal Burgundy Overlay */}
      <img
        src={ASSET_MANIFEST.finalCtaBg.src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#381720]/85 via-[#51212D]/82 to-[#381720]/95"
        aria-hidden="true"
      />

      <div className="leo-container relative z-10 text-center max-w-4xl mx-auto" data-aos="fade-up">
        <p className="font-body text-xs uppercase tracking-[0.22em] text-[#E8D8B7] font-semibold mb-4">
          {BRAND_CONFIG.tagline}
        </p>

        <h2 className="text-section-display font-semibold text-[#FBF8F1]">
          Your Beautiful Beginning{' '}
          <span className="block text-[#E8D8B7] italic font-medium">
            Deserves a Beautiful Place.
          </span>
        </h2>

        <p
          lang="ta"
          className="font-tamil-serif text-lg sm:text-xl text-[#F1E2C3] mt-5"
        >
          உங்கள் வாழ்வின் அழகான தொடக்கத்திற்கு, ஒரு அழகான இடம்.
        </p>

        <OrnamentalDivider dark className="max-w-xs mx-auto my-6" />

        <p className="text-base sm:text-lg text-[#F4EBDE]/90 leading-relaxed max-w-2xl mx-auto">
          From timeless Tamil wedding traditions to elegant contemporary receptions, discover
          celebration spaces inspired by beautiful memories, meaningful family moments and
          thoughtful hospitality.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <PrimaryButton href="#venue-enquiry" variant="dark">
            Explore Your Wedding Venue
          </PrimaryButton>
          <PrimaryButton href="#halls" variant="darkOutline">
            Discover Our Marriage Halls
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}

export default FinalCTA;

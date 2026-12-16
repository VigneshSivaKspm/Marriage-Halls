import { useCallback, useEffect, useState } from 'react';
import AOS from 'aos';
import THEME_CONFIG from './config/theme';
import { ASSET_MANIFEST } from './data/assetManifest';
import { useReducedMotion } from './hooks/useReducedMotion';

// Navigation, Footer & Floating Controls
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Chapter I — Welcome to LEO Marriage Halls (Sections 02–06)
import Hero from './sections/Hero';
import VenueHighlights from './sections/VenueHighlights';
import MarriageHallCollection from './sections/MarriageHallCollection';
import HallComparisonSection from './sections/HallComparisonSection';
import HospitalityStory from './sections/HospitalityStory';

// Chapter II — Explore the Wedding Experience (Sections 07–13)
import TraditionalTamilWeddings from './sections/TraditionalTamilWeddings';
import ContemporaryReceptions from './sections/ContemporaryReceptions';
import EngagementCelebrations from './sections/EngagementCelebrations';
import FamilyCelebrations from './sections/FamilyCelebrations';
import WeddingStageCollection from './sections/WeddingStageCollection';
import InteractiveWeddingAtelier from './sections/InteractiveWeddingAtelier';
import VirtualVenueWalkthrough from './sections/VirtualVenueWalkthrough';

// Chapter III — Comfort for Every Guest (Sections 14–22)
import VenueFacilities from './sections/VenueFacilities';
import DiningExperienceSection from './sections/DiningExperienceSection';
import KitchenAndCatering from './sections/KitchenAndCatering';
import BridalAndGroomRooms from './sections/BridalAndGroomRooms';
import GuestAccommodation from './sections/GuestAccommodation';
import ParkingAndTransport from './sections/ParkingAndTransport';
import AccessibilityAndComfort from './sections/AccessibilityAndComfort';
import VenueTechnology from './sections/VenueTechnology';
import ConceptualHallLayouts from './sections/ConceptualHallLayouts';

// Chapter IV — Plan Your Celebration (Sections 23–32)
import WeddingPortfolio from './sections/WeddingPortfolio';
import VenueRentalPackages from './sections/VenueRentalPackages';
import RentalComparisonSection from './sections/RentalComparisonSection';
import AvailabilityCalendarSection from './sections/AvailabilityCalendarSection';
import WeddingScheduleInspiration from './sections/WeddingScheduleInspiration';
import DecorationAndVendors from './sections/DecorationAndVendors';
import VenueBookingJourney from './sections/VenueBookingJourney';
import VenuePolicies from './sections/VenuePolicies';
import HospitalityTeam from './sections/HospitalityTeam';
import RegionalAudience from './sections/RegionalAudience';

// Chapter V — Begin Your Next Chapter (Sections 33–40)
import WhyChooseLEO from './sections/WhyChooseLEO';
import WeddingJournal from './sections/WeddingJournal';
import VenueGallery from './sections/VenueGallery';
import FamilyPerspectives from './sections/FamilyPerspectives';
import VenueEnquiry from './sections/VenueEnquiry';
import FAQ from './sections/FAQ';
import FinalCTA from './sections/FinalCTA';
import Contact from './sections/Contact';

export function App() {
  const prefersReducedMotion = useReducedMotion();
  const [enquiryPrefill, setEnquiryPrefill] = useState(null);

  useEffect(() => {
    AOS.init({
      duration: prefersReducedMotion ? 0 : THEME_CONFIG.aos.duration,
      easing: THEME_CONFIG.aos.easing,
      offset: THEME_CONFIG.aos.offset,
      once: THEME_CONFIG.aos.once,
      mirror: THEME_CONFIG.aos.mirror,
      disable: prefersReducedMotion,
    });
  }, [prefersReducedMotion]);

  const scrollToEnquiryWithPrefill = useCallback((payload) => {
    setEnquiryPrefill({ ...payload, _ts: Date.now() });
    const target = document.getElementById('venue-enquiry');
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  }, [prefersReducedMotion]);

  return (
    <div className="min-h-screen flex flex-col max-w-[1920px] mx-auto bg-[#FBF8F1] text-[#392F2B]">
      <a href="#main-content" className="skip-to-content">
        Skip to Main Content
      </a>

      {/* Section 01 — Premium Heritage Venue Navigation */}
      <Header heroThumbSrc={ASSET_MANIFEST.heroMain.src} />

      <main id="main-content" className="flex-1">
        {/* Chapter I — Welcome to LEO Marriage Halls */}
        <Hero />
        <VenueHighlights />
        <MarriageHallCollection
          onSelectVenueForEnquiry={(venueId) => scrollToEnquiryWithPrefill({ venueId })}
        />
        <HallComparisonSection
          onSelectVenueForEnquiry={(venueId) => scrollToEnquiryWithPrefill({ venueId })}
        />
        <HospitalityStory />

        {/* Chapter II — Explore the Wedding Experience */}
        <TraditionalTamilWeddings />
        <ContemporaryReceptions />
        <EngagementCelebrations />
        <FamilyCelebrations />
        <WeddingStageCollection />
        <InteractiveWeddingAtelier
          onTransferToEnquiry={(atelierPrefs) => scrollToEnquiryWithPrefill(atelierPrefs)}
        />
        <VirtualVenueWalkthrough />

        {/* Chapter III — Comfort for Every Guest */}
        <VenueFacilities />
        <DiningExperienceSection />
        <KitchenAndCatering />
        <BridalAndGroomRooms />
        <GuestAccommodation />
        <ParkingAndTransport />
        <AccessibilityAndComfort />
        <VenueTechnology />
        <ConceptualHallLayouts />

        {/* Chapter IV — Plan Your Celebration */}
        <WeddingPortfolio />
        <VenueRentalPackages
          onSelectPackageForEnquiry={(pkgPrefs) => scrollToEnquiryWithPrefill(pkgPrefs)}
        />
        <RentalComparisonSection
          onSelectPackageForEnquiry={(pkgPrefs) => scrollToEnquiryWithPrefill(pkgPrefs)}
        />
        <AvailabilityCalendarSection />
        <WeddingScheduleInspiration />
        <DecorationAndVendors />
        <VenueBookingJourney />
        <VenuePolicies />
        <HospitalityTeam />
        <RegionalAudience />

        {/* Chapter V — Begin Your Next Chapter */}
        <WhyChooseLEO />
        <WeddingJournal />
        <VenueGallery />
        <FamilyPerspectives />
        <VenueEnquiry prefill={enquiryPrefill} />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>

      {/* Section 41 — Premium Heritage Footer & Mandatory Developer Attribution */}
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;

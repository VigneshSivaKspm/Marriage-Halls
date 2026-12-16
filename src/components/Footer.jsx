import { useState } from 'react';
import BRAND_CONFIG from '../config/brand';
import BrandLogo from './BrandLogo';
import OrnamentalDivider from './OrnamentalDivider';
import InformationDialog from './InformationDialog';
import DeveloperCredit from './DeveloperCredit';

const LEGAL_MODAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy — Demo',
    subtitle: 'LEO Marriage Halls Demonstration',
    body: 'This website is a static, frontend-only marriage hall demonstration. It does not collect, transmit, store or process any personal information, cookies, tracking pixels, geolocation data or form submissions. All identity fields in the enquiry preview are permanently disabled.',
  },
  terms: {
    title: 'Terms & Conditions — Demo',
    subtitle: 'LEO Marriage Halls Demonstration',
    body: 'All venue names, architectural images, capacities, room inventories, packages, policies and schedules are fictional demonstration content intended to illustrate website design capabilities. They do not represent an active commercial offer or legally binding agreement.',
  },
  rental: {
    title: 'Venue Rental Disclaimer',
    subtitle: 'Illustrative Pricing Notice',
    body: 'Displayed rental fees (ranging from ₹45,000 to ₹2,75,000) and durations are fictional examples only. Catering, decoration, guest accommodation, electricity, audio-visual equipment, photography, additional hours and taxes are excluded unless separately agreed in writing with a real venue operator.',
  },
  availability: {
    title: 'Venue Availability Disclaimer',
    subtitle: 'Illustrative Calendar Notice',
    body: 'The 30-day sample calendar displays static numbered days and fictional sample statuses (Sample Open, Sample Enquiry, Sample Reserved). It does not reflect live marriage hall availability, real dates or actual reservations.',
  },
};

export function Footer() {
  const [activeLegal, setActiveLegal] = useState(null);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#381720] text-[#FBF8F1] border-t border-[#65404A]">
      {/* Top Footer Heritage Statement */}
      <div className="leo-container pt-16 pb-12 text-center">
        <p className="text-secondary-display font-semibold text-[#FBF8F1] max-w-3xl mx-auto leading-tight">
          Beautiful Celebrations.
          <span className="block text-[#E8D8B7]">Meaningful Traditions.</span>
          <span className="block">Memories for a Lifetime.</span>
        </p>
        <p className="mt-4 font-body text-sm uppercase tracking-[0.22em] text-[#E8D8B7]">
          {BRAND_CONFIG.tagline}
        </p>
        <OrnamentalDivider dark className="max-w-md mx-auto mt-8" />
      </div>

      {/* Main Footer Columns */}
      <div className="leo-container pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="dark" size="desktop" />
            <p className="text-sm text-[#F4EBDE]/85 leading-relaxed">
              A premium wedding venue website demonstration celebrating traditional South Indian
              marriage hall environments, contemporary wedding spaces, thoughtful guest hospitality
              and beautiful family celebrations.
            </p>
            <div className="pt-2 text-xs text-[#E8D8B7]/90 space-y-1">
              <p>{BRAND_CONFIG.contact.locationFull}</p>
              <p>{BRAND_CONFIG.contact.telephone} (Placeholder)</p>
              <p>{BRAND_CONFIG.contact.generalEmail}</p>
              <p>{BRAND_CONFIG.contact.weddingEmail}</p>
              <p>Sample Office Hours: Monday–Sunday, 9 AM–7 PM</p>
            </div>
          </div>

          {/* Explore Our Venues */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-lg font-semibold text-[#E8D8B7] mb-4">
              Explore Our Venues
            </h3>
            <ul className="space-y-2 text-sm text-[#F4EBDE]/85">
              <li><a href="#venue-grand-raj-mahal" className="hover:text-[#E8D8B7]">The Grand Raj Mahal</a></li>
              <li><a href="#venue-lotus-mahal" className="hover:text-[#E8D8B7]">The Lotus Mahal</a></li>
              <li><a href="#venue-heritage-mandapam" className="hover:text-[#E8D8B7]">The Heritage Mandapam</a></li>
              <li><a href="#venue-garden-pavilion" className="hover:text-[#E8D8B7]">The Garden Pavilion</a></li>
              <li><a href="#hall-comparison" className="hover:text-[#E8D8B7]">Compare Our Halls</a></li>
              <li><a href="#venue-walkthrough" className="hover:text-[#E8D8B7]">Venue Walkthrough</a></li>
            </ul>
          </div>

          {/* Wedding Experiences */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-lg font-semibold text-[#E8D8B7] mb-4">
              Wedding Experiences
            </h3>
            <ul className="space-y-2 text-sm text-[#F4EBDE]/85">
              <li><a href="#traditional-weddings" className="hover:text-[#E8D8B7]">Traditional Tamil Weddings</a></li>
              <li><a href="#contemporary-receptions" className="hover:text-[#E8D8B7]">Wedding Receptions</a></li>
              <li><a href="#engagement-celebrations" className="hover:text-[#E8D8B7]">Engagement Celebrations</a></li>
              <li><a href="#family-celebrations" className="hover:text-[#E8D8B7]">Intimate &amp; Family Events</a></li>
              <li><a href="#wedding-stages" className="hover:text-[#E8D8B7]">Wedding Stage Collection</a></li>
              <li><a href="#wedding-atelier" className="hover:text-[#E8D8B7]">Wedding Atelier</a></li>
            </ul>
          </div>

          {/* Venue Facilities */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-lg font-semibold text-[#E8D8B7] mb-4">
              Venue Facilities
            </h3>
            <ul className="space-y-2 text-sm text-[#F4EBDE]/85">
              <li><a href="#dining-experience" className="hover:text-[#E8D8B7]">Dining Halls</a></li>
              <li><a href="#kitchen-catering" className="hover:text-[#E8D8B7]">Kitchen Facilities</a></li>
              <li><a href="#preparation-rooms" className="hover:text-[#E8D8B7]">Bridal &amp; Groom Rooms</a></li>
              <li><a href="#guest-accommodation" className="hover:text-[#E8D8B7]">Guest Accommodation</a></li>
              <li><a href="#parking-transport" className="hover:text-[#E8D8B7]">Parking</a></li>
              <li><a href="#accessibility-comfort" className="hover:text-[#E8D8B7]">Accessibility</a></li>
              <li><a href="#venue-technology" className="hover:text-[#E8D8B7]">Supporting Facilities</a></li>
            </ul>
          </div>

          {/* Plan Your Celebration */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-lg font-semibold text-[#E8D8B7] mb-4">
              Plan Your Celebration
            </h3>
            <ul className="space-y-2 text-sm text-[#F4EBDE]/85">
              <li><a href="#rental-packages" className="hover:text-[#E8D8B7]">Venue Rental Packages</a></li>
              <li><a href="#rental-comparison" className="hover:text-[#E8D8B7]">Rental Comparison</a></li>
              <li><a href="#sample-calendar" className="hover:text-[#E8D8B7]">Sample Availability Calendar</a></li>
              <li><a href="#wedding-schedules" className="hover:text-[#E8D8B7]">Schedule Inspiration</a></li>
              <li><a href="#venue-policies" className="hover:text-[#E8D8B7]">Venue Policies</a></li>
              <li><a href="#venue-enquiry" className="hover:text-[#E8D8B7]">Venue Enquiry Preview</a></li>
              <li><a href="#wedding-journal" className="hover:text-[#E8D8B7]">Wedding Journal</a></li>
              <li><a href="#faq" className="hover:text-[#E8D8B7]">Frequently Asked Questions</a></li>
            </ul>
          </div>
        </div>

        {/* Social Media Placeholders & Mandatory Disclaimer */}
        <div className="mt-12 pt-8 border-t border-[#65404A] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#E8D8B7]">
              <span className="uppercase tracking-wider font-semibold">Social Placeholders:</span>
              {BRAND_CONFIG.socialPlaceholders.map((s) => (
                <span key={s.name} className="px-2.5 py-1 rounded bg-[#51212D] border border-[#65404A]">
                  {s.name} (Demo)
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#F4EBDE]/90">
              <span>&copy; {currentYear} {BRAND_CONFIG.businessName}. All Rights Reserved.</span>
              <button
                type="button"
                onClick={() => setActiveLegal('privacy')}
                className="underline underline-offset-4 hover:text-[#E8D8B7] cursor-pointer"
              >
                Privacy Policy — Demo
              </button>
              <button
                type="button"
                onClick={() => setActiveLegal('terms')}
                className="underline underline-offset-4 hover:text-[#E8D8B7] cursor-pointer"
              >
                Terms &amp; Conditions — Demo
              </button>
              <button
                type="button"
                onClick={() => setActiveLegal('rental')}
                className="underline underline-offset-4 hover:text-[#E8D8B7] cursor-pointer"
              >
                Venue Rental Disclaimer
              </button>
              <button
                type="button"
                onClick={() => setActiveLegal('availability')}
                className="underline underline-offset-4 hover:text-[#E8D8B7] cursor-pointer"
              >
                Venue Availability Disclaimer
              </button>
              <span className="px-2 py-0.5 rounded bg-[#51212D] border border-[#B18A4E]/45 text-[#E8D8B7]">
                Demonstration Website
              </span>
            </div>
          </div>

          <p className="text-xs text-[#F4EBDE]/80 leading-relaxed bg-[#51212D]/60 p-4 rounded-[6px] border border-[#65404A]">
            {BRAND_CONFIG.businessName} is a fictional wedding venue website created solely for
            portfolio and demonstration purposes. All marriage halls, venue specifications, seating
            capacities, parking figures, room counts, rental prices, facilities, availability
            examples, celebration portfolios, team profiles, testimonials and contact information
            are illustrative. No actual marriage hall operations, venue reservations, room
            bookings, confirmed wedding dates or verified hospitality services are represented.
          </p>
        </div>
      </div>

      {/* Absolute Bottom Developer Attribution */}
      <DeveloperCredit />

      {/* Legal / Disclaimer Static Modal */}
      <InformationDialog
        isOpen={Boolean(activeLegal)}
        onClose={() => setActiveLegal(null)}
        title={activeLegal ? LEGAL_MODAL_CONTENT[activeLegal].title : ''}
        subtitle={activeLegal ? LEGAL_MODAL_CONTENT[activeLegal].subtitle : ''}
        maxWidthClass="max-w-xl"
      >
        {activeLegal && (
          <p className="text-sm sm:text-base text-[#392F2B] leading-relaxed">
            {LEGAL_MODAL_CONTENT[activeLegal].body}
          </p>
        )}
      </InformationDialog>
    </footer>
  );
}

export default Footer;

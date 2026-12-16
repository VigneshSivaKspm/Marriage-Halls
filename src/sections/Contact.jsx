import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import BRAND_CONFIG from '../config/brand';
import { ASSET_MANIFEST } from '../data/assetManifest';
import BrandLogo from '../components/BrandLogo';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import PrimaryButton from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';

export function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#FBF8F1] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Panel — Illustrative Contact Card */}
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="WE WELCOME YOUR CELEBRATION"
              title="Every Beautiful Celebration Begins With a Conversation."
            />

            <div className="bg-[#FFFFFF] rounded-[10px] border border-[#E2D9CC] p-6 sm:p-8 shadow-sm space-y-6" data-aos="fade-up">
              <BrandLogo />

              <div className="space-y-4 text-sm text-[#392F2B]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#762C3B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#381720]">Sample Venue Location</p>
                    <p>{BRAND_CONFIG.businessName}</p>
                    <p>{BRAND_CONFIG.contact.locationFull}</p>
                    <p className="text-xs text-[#71645D] italic mt-0.5">
                      {BRAND_CONFIG.contact.addressNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#762C3B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#381720]">Placeholder Telephone</p>
                    <p>{BRAND_CONFIG.contact.telephone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#762C3B] shrink-0 mt-1" aria-hidden="true" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 w-full">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#85622F] font-semibold">
                        General Venue Enquiries
                      </p>
                      <p className="break-all">{BRAND_CONFIG.contact.generalEmail}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#85622F] font-semibold">
                        Wedding Enquiries
                      </p>
                      <p className="break-all">{BRAND_CONFIG.contact.weddingEmail}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#85622F] font-semibold">
                        Accommodation Enquiries
                      </p>
                      <p className="break-all">{BRAND_CONFIG.contact.accommodationEmail}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#85622F] font-semibold">
                        Venue Information
                      </p>
                      <p className="break-all">{BRAND_CONFIG.contact.venueInfoEmail}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#762C3B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#381720]">Illustrative Office Hours</p>
                    <p>{BRAND_CONFIG.contact.officeHours}</p>
                    <p className="text-xs text-[#71645D] mt-0.5">
                      {BRAND_CONFIG.contact.officeHoursNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2D9CC]">
                <p className="text-xs uppercase tracking-wider text-[#85622F] font-semibold mb-2">
                  Social Media Placeholders (Demonstration Only)
                </p>
                <div className="flex flex-wrap gap-2">
                  {BRAND_CONFIG.socialPlaceholders.map((soc) => (
                    <span
                      key={soc.name}
                      className="px-3 py-1 rounded-[4px] bg-[#F4EBDE] border border-[#E2D9CC] text-xs text-[#51212D]"
                    >
                      {soc.name} &middot; {soc.handle}
                    </span>
                  ))}
                </div>
              </div>

              <PrimaryButton href="#venue-enquiry" className="w-full sm:w-auto">
                Open Enquiry Preview
              </PrimaryButton>
            </div>

            <DemoNotice>
              All contact numbers, email addresses, location placeholders and office hours are
              non-operational demonstration details. No Google Maps API or external messaging is
              connected.
            </DemoNotice>
          </div>

          {/* Right Panel — Venue Entrance & Architectural Facade */}
          <div className="lg:col-span-6 space-y-5" data-aos="fade-up">
            <div className="arch-frame-signature arch-brass-outline border border-[#B18A4E]/45 shadow-lg">
              <ImageWithFallback
                src={ASSET_MANIFEST.contactEntrance.src}
                alt={ASSET_MANIFEST.contactEntrance.alt}
                aspectRatio="4 / 3"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-[8px] overflow-hidden border border-[#E2D9CC]">
                <ImageWithFallback
                  src={ASSET_MANIFEST.heritageEntrance.src}
                  alt={ASSET_MANIFEST.heritageEntrance.alt}
                  aspectRatio="16 / 10"
                />
              </div>
              <div className="rounded-[8px] border border-[#E2D9CC] bg-[#F4EBDE] p-4 flex flex-col justify-center">
                <p className="font-body text-[11px] uppercase tracking-[0.16em] text-[#85622F] font-semibold">
                  Conceptual Location Card
                </p>
                <p className="font-display text-lg font-semibold text-[#381720] mt-1">
                  Coimbatore Heritage District (Illustrative)
                </p>
                <p className="text-xs text-[#71645D] mt-1">
                  Exact coordinates and road directions will appear once deployed for a verified venue.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

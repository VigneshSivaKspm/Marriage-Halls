import { MapPin } from 'lucide-react';
import { REGIONAL_AUDIENCE } from '../data/sectionContent';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export function RegionalAudience() {
  return (
    <section
      id="regional-audience"
      className="bg-[#F4EBDE] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              eyebrow="WELCOME TO FAMILIES FROM NEAR AND FAR"
              title="Bringing Families Together Across Tamil Nadu."
              description="Illustrative regional communities and neighbouring cities from which wedding guests often travel to gather for family celebrations."
            />

            <div>
              <p className="font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold mb-3">
                Kongu &amp; Western Tamil Nadu Audience Examples
              </p>
              <div className="flex flex-wrap gap-2">
                {REGIONAL_AUDIENCE.primary.map((city) => (
                  <span
                    key={city}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-[#FBF8F1] border border-[#E2D9CC] text-xs sm:text-sm text-[#381720]"
                  >
                    <MapPin className="w-3 h-3 text-[#85622F]" aria-hidden="true" />
                    {city}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold mb-3">
                Extended South Indian Guest Connections
              </p>
              <div className="flex flex-wrap gap-2">
                {REGIONAL_AUDIENCE.extended.map((city) => (
                  <span
                    key={city}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-[#E5EDE5] border border-[#45675B]/30 text-xs sm:text-sm font-medium text-[#29493E]"
                  >
                    <MapPin className="w-3 h-3 text-[#45675B]" aria-hidden="true" />
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4" data-aos="fade-up">
            <div className="rounded-[8px] overflow-hidden border border-[#E2D9CC] shadow-md">
              <ImageWithFallback
                src={ASSET_MANIFEST.regionalTamilNadu.src}
                alt={ASSET_MANIFEST.regionalTamilNadu.alt}
                aspectRatio="16 / 10"
              />
            </div>

            {/* Original Schematic Regional Inspiration Graphic */}
            <div className="bg-[#FBF8F1] rounded-[8px] border border-[#E2D9CC] p-4">
              <svg
                viewBox="0 0 460 150"
                className="w-full h-auto"
                role="img"
                aria-label="Conceptual schematic showing Coimbatore hospitality hub connecting regional families across Tamil Nadu"
              >
                <rect x="6" y="6" width="448" height="138" rx="8" fill="#FBF8F1" stroke="#E2D9CC" />
                {[
                  [65, 40, 'Ooty & Nilgiris'],
                  [170, 32, 'Erode & Salem'],
                  [305, 34, 'Chennai'],
                  [395, 58, 'Trichy & Thanjavur'],
                  [365, 114, 'Madurai'],
                  [195, 118, 'Pollachi & Palani'],
                  [75, 110, 'Kochi & Bengaluru'],
                ].map(([x, y, label], i) => (
                  <g key={i}>
                    <line x1="230" y1="75" x2={x} y2={y} stroke="#B18A4E" strokeDasharray="3 3" />
                    <circle cx={x} cy={y} r="4" fill="#45675B" />
                    <text
                      x={x}
                      y={y < 70 ? y - 10 : y + 16}
                      textAnchor="middle"
                      fill="#51212D"
                      fontSize="10"
                      fontFamily="Jost, sans-serif"
                    >
                      {label}
                    </text>
                  </g>
                ))}
                <circle cx="230" cy="75" r="18" fill="#762C3B" />
                <text x="230" y="79" textAnchor="middle" fill="#FBF8F1" fontSize="9.5" fontFamily="Jost, sans-serif">
                  Coimbatore
                </text>
              </svg>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <DemoNotice>{REGIONAL_AUDIENCE.disclaimer}</DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default RegionalAudience;

import { useState } from 'react';
import { HALL_LAYOUTS, HALL_LAYOUT_DISCLAIMER } from '../data/hallLayouts';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';

function LayoutSVG({ layoutId, alt }) {
  return (
    <svg
      viewBox="0 0 640 380"
      className="w-full h-auto rounded-[8px] border border-[#E2D9CC] bg-[#FBF8F1]"
      role="img"
      aria-label={alt}
    >
      {/* Subtle architectural boundary */}
      <rect x="14" y="14" width="612" height="352" rx="10" fill="#FBF8F1" stroke="#D8C6AF" strokeWidth="1.5" />
      <rect x="24" y="24" width="592" height="332" rx="6" fill="none" stroke="#E2D9CC" strokeDasharray="4 4" />

      {layoutId === 'layout-traditional' && (
        <>
          <rect x="190" y="38" width="260" height="64" rx="6" fill="#762C3B" />
          <text x="320" y="75" textAnchor="middle" fill="#FBF8F1" fontSize="14" fontFamily="Playfair Display, serif">
            Wedding Stage / Mandapam Zone
          </text>
          <rect x="120" y="122" width="400" height="58" rx="4" fill="#F4EBDE" stroke="#B18A4E" />
          <text x="320" y="156" textAnchor="middle" fill="#381720" fontSize="13" fontFamily="Jost, sans-serif">
            Family &amp; Elder Seating Concept
          </text>
          <rect x="85" y="198" width="210" height="92" rx="4" fill="#E8D8B7" opacity="0.7" />
          <rect x="345" y="198" width="210" height="92" rx="4" fill="#E8D8B7" opacity="0.7" />
          <text x="190" y="248" textAnchor="middle" fill="#381720" fontSize="12" fontFamily="Jost, sans-serif">
            Guest Seating Zone
          </text>
          <text x="450" y="248" textAnchor="middle" fill="#381720" fontSize="12" fontFamily="Jost, sans-serif">
            Guest Seating Zone
          </text>
          <rect x="85" y="304" width="220" height="36" rx="4" fill="#E5EDE5" stroke="#45675B" />
          <text x="195" y="326" textAnchor="middle" fill="#29493E" fontSize="12" fontFamily="Jost, sans-serif">
            Welcome &amp; Arrival Area
          </text>
          <rect x="335" y="304" width="220" height="36" rx="4" fill="#F5E5E4" stroke="#955A64" />
          <text x="445" y="326" textAnchor="middle" fill="#51212D" fontSize="12" fontFamily="Jost, sans-serif">
            Dining Hall Reference
          </text>
        </>
      )}

      {layoutId === 'layout-theatre' && (
        <>
          <rect x="160" y="38" width="320" height="62" rx="6" fill="#51212D" />
          <text x="320" y="74" textAnchor="middle" fill="#FBF8F1" fontSize="14" fontFamily="Playfair Display, serif">
            Reception Presentation Stage
          </text>
          <rect x="292" y="114" width="56" height="175" rx="4" fill="#F4EBDE" stroke="#B18A4E" />
          <text x="320" y="206" textAnchor="middle" fill="#85622F" fontSize="11" fontFamily="Jost, sans-serif" transform="rotate(-90 320 206)">
            Ceremonial Greeting Promenade
          </text>
          <rect x="70" y="122" width="200" height="162" rx="4" fill="#E8D8B7" opacity="0.68" />
          <rect x="370" y="122" width="200" height="162" rx="4" fill="#E8D8B7" opacity="0.68" />
          <text x="170" y="206" textAnchor="middle" fill="#381720" fontSize="13" fontFamily="Jost, sans-serif">
            Theatre Seating Left
          </text>
          <text x="470" y="206" textAnchor="middle" fill="#381720" fontSize="13" fontFamily="Jost, sans-serif">
            Theatre Seating Right
          </text>
          <rect x="140" y="304" width="360" height="36" rx="4" fill="#E5EDE5" stroke="#45675B" />
          <text x="320" y="326" textAnchor="middle" fill="#29493E" fontSize="12" fontFamily="Jost, sans-serif">
            Foyer Welcome &amp; Refreshment Corridor
          </text>
        </>
      )}

      {layoutId === 'layout-banquet' && (
        <>
          <rect x="200" y="38" width="240" height="54" rx="6" fill="#762C3B" />
          <text x="320" y="70" textAnchor="middle" fill="#FBF8F1" fontSize="14" fontFamily="Playfair Display, serif">
            Focal Celebration Stage
          </text>
          {[
            [140, 152], [320, 152], [500, 152],
            [140, 240], [320, 240], [500, 240],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="34" fill="#F4EBDE" stroke="#B18A4E" strokeWidth="1.5" />
              <text x={cx} y={cy + 4} textAnchor="middle" fill="#381720" fontSize="11" fontFamily="Jost, sans-serif">
                Banquet Table
              </text>
            </g>
          ))}
          <rect x="110" y="304" width="420" height="36" rx="4" fill="#E5EDE5" stroke="#45675B" />
          <text x="320" y="326" textAnchor="middle" fill="#29493E" fontSize="12" fontFamily="Jost, sans-serif">
            Hospitality Service Zone &amp; Dining Reference
          </text>
        </>
      )}

      {layoutId === 'layout-intimate' && (
        <>
          <rect x="215" y="42" width="210" height="56" rx="6" fill="#762C3B" />
          <text x="320" y="75" textAnchor="middle" fill="#FBF8F1" fontSize="14" fontFamily="Playfair Display, serif">
            Intimate Ceremony Dais
          </text>
          <path d="M130 132 Q320 265 510 132 L460 265 Q320 310 180 265 Z" fill="#F5E5E4" stroke="#955A64" />
          <text x="320" y="218" textAnchor="middle" fill="#51212D" fontSize="13" fontFamily="Jost, sans-serif">
            Close-Circle Family Seating
          </text>
          <rect x="90" y="302" width="210" height="38" rx="4" fill="#F4EBDE" stroke="#B18A4E" />
          <text x="195" y="325" textAnchor="middle" fill="#381720" fontSize="12" fontFamily="Jost, sans-serif">
            Family Waiting Lounge
          </text>
          <rect x="340" y="302" width="210" height="38" rx="4" fill="#E5EDE5" stroke="#45675B" />
          <text x="445" y="325" textAnchor="middle" fill="#29493E" fontSize="12" fontFamily="Jost, sans-serif">
            Dining Entry Reference
          </text>
        </>
      )}

      {layoutId === 'layout-garden' && (
        <>
          <rect x="34" y="34" width="572" height="312" rx="12" fill="#E5EDE5" opacity="0.55" />
          <path d="M235 96 A85 52 0 0 1 405 96" fill="none" stroke="#45675B" strokeWidth="8" />
          <text x="320" y="88" textAnchor="middle" fill="#29493E" fontSize="14" fontFamily="Playfair Display, serif">
            Garden Ceremony Floral Arch
          </text>
          <rect x="115" y="132" width="175" height="125" rx="8" fill="#FBF8F1" stroke="#45675B" />
          <rect x="350" y="132" width="175" height="125" rx="8" fill="#FBF8F1" stroke="#45675B" />
          <text x="202" y="198" textAnchor="middle" fill="#29493E" fontSize="12" fontFamily="Jost, sans-serif">
            Lawn Seating Left
          </text>
          <text x="437" y="198" textAnchor="middle" fill="#29493E" fontSize="12" fontFamily="Jost, sans-serif">
            Lawn Seating Right
          </text>
          <rect x="130" y="286" width="380" height="40" rx="6" fill="#F4EBDE" stroke="#B18A4E" />
          <text x="320" y="311" textAnchor="middle" fill="#381720" fontSize="12" fontFamily="Jost, sans-serif">
            Outdoor Hospitality Terrace &amp; Welcome Pavilion
          </text>
        </>
      )}

      {layoutId === 'layout-corporate' && (
        <>
          <rect x="150" y="38" width="340" height="58" rx="4" fill="#381720" />
          <text x="320" y="72" textAnchor="middle" fill="#FBF8F1" fontSize="14" fontFamily="Playfair Display, serif">
            Presentation &amp; Recognition Stage
          </text>
          <rect x="75" y="120" width="145" height="150" rx="4" fill="#F4EBDE" stroke="#B18A4E" />
          <rect x="247" y="120" width="145" height="150" rx="4" fill="#F4EBDE" stroke="#B18A4E" />
          <rect x="420" y="120" width="145" height="150" rx="4" fill="#F4EBDE" stroke="#B18A4E" />
          <text x="147" y="198" textAnchor="middle" fill="#381720" fontSize="12" fontFamily="Jost, sans-serif">
            Block A
          </text>
          <text x="319" y="198" textAnchor="middle" fill="#381720" fontSize="12" fontFamily="Jost, sans-serif">
            Block B
          </text>
          <text x="492" y="198" textAnchor="middle" fill="#381720" fontSize="12" fontFamily="Jost, sans-serif">
            Block C
          </text>
          <rect x="75" y="295" width="490" height="42" rx="4" fill="#E5EDE5" stroke="#45675B" />
          <text x="320" y="320" textAnchor="middle" fill="#29493E" fontSize="12" fontFamily="Jost, sans-serif">
            Registration Welcome Foyer &amp; Banquet Dining Access
          </text>
        </>
      )}
    </svg>
  );
}

export function ConceptualHallLayouts() {
  const [activeId, setActiveId] = useState(HALL_LAYOUTS[0].id);
  const current = HALL_LAYOUTS.find((l) => l.id === activeId) || HALL_LAYOUTS[0];

  return (
    <section
      id="hall-layouts"
      className="bg-[#F4EBDE] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="SPACE PLANNING / DIFFERENT WAYS TO CELEBRATE"
            title="Imagine How Your Celebration Could Come Together."
          />
          <p className="font-editorial text-2xl sm:text-3xl text-[#762C3B] shrink-0" data-aos="fade-up">
            Explore the Space
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" data-aos="fade-up">
          {/* 6 Layout Selector Buttons */}
          <div className="lg:col-span-4 space-y-2.5">
            {HALL_LAYOUTS.map((layout, idx) => {
              const active = layout.id === current.id;
              return (
                <button
                  key={layout.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveId(layout.id)}
                  className={`w-full text-left p-4 rounded-[8px] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#762C3B] text-[#FBF8F1] border-[#762C3B]'
                      : 'bg-[#FBF8F1] text-[#381720] border-[#E2D9CC] hover:border-[#B18A4E]'
                  }`}
                >
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-wider ${
                      active ? 'text-[#E8D8B7]' : 'text-[#85622F]'
                    }`}
                  >
                    Concept {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="block font-display text-lg font-semibold mt-0.5">
                    {layout.title}
                  </span>
                  <span
                    className={`block text-xs mt-1 ${
                      active ? 'text-[#FBF8F1]/85' : 'text-[#71645D]'
                    }`}
                  >
                    {layout.subtitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive Conceptual Diagram Viewer */}
          <div className="lg:col-span-8 bg-[#FFFFFF] p-6 rounded-[10px] border border-[#E2D9CC] shadow-md space-y-5">
            <LayoutSVG layoutId={current.id} alt={current.alt} />

            <div className="space-y-3">
              <h3 className="font-display text-2xl font-semibold text-[#381720]">
                {current.title}
              </h3>
              <p className="text-sm sm:text-base text-[#71645D] leading-relaxed">
                {current.description}
              </p>

              <div className="pt-2 flex flex-wrap gap-2">
                {current.zones.map((z) => (
                  <span
                    key={z}
                    className="px-3 py-1 rounded-[4px] bg-[#F4EBDE] border border-[#E2D9CC] text-xs font-medium text-[#51212D]"
                  >
                    {z}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <DemoNotice>{HALL_LAYOUT_DISCLAIMER}</DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default ConceptualHallLayouts;

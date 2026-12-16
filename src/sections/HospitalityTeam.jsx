import { ConciergeBell } from 'lucide-react';
import { HOSPITALITY_DIRECTOR, HOSPITALITY_TEAM, TEAM_NOTICE } from '../data/hospitalityTeam';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

function getInitials(name) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function HospitalityTeam() {
  return (
    <section
      id="hospitality-team"
      className="bg-[#FBF8F1] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <SectionHeading
          eyebrow="THE PEOPLE BEHIND THE CELEBRATION"
          title="Thoughtful Hospitality Begins With Thoughtful People."
          description="Meet the fictional hospitality leadership and coordination roles illustrating how a dedicated venue team supports families."
          className="mb-12"
        />

        {/* Dominant Venue Director Profile */}
        <article
          data-aos="fade-up"
          className="bg-[#FFFFFF] rounded-[10px] border border-[#E2D9CC] shadow-md overflow-hidden mb-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-4 relative bg-[#381720] text-[#FBF8F1] p-8 flex flex-col items-center justify-center text-center min-h-[280px] burgundy-lattice-bg">
              <div className="w-28 h-28 rounded-full border-2 border-[#B18A4E] bg-[#51212D] flex items-center justify-center shadow-lg mb-4">
                <span className="font-editorial text-4xl text-[#E8D8B7] tracking-wider">
                  {getInitials(HOSPITALITY_DIRECTOR.name)}
                </span>
              </div>
              <p className="font-body text-[11px] uppercase tracking-[0.2em] text-[#E8D8B7]">
                Conceptual Leadership Profile
              </p>
              <div className="mt-4 w-full max-w-[200px] rounded-[6px] overflow-hidden border border-[#B18A4E]/45 opacity-85">
                <ImageWithFallback
                  src={ASSET_MANIFEST.luxuryLobby.src}
                  alt={ASSET_MANIFEST.luxuryLobby.alt}
                  aspectRatio="16 / 9"
                />
              </div>
            </div>
            <div className="lg:col-span-8 p-6 sm:p-10 space-y-5 flex flex-col justify-center">
              <div>
                <p className="font-body text-xs uppercase tracking-[0.18em] text-[#85622F] font-semibold">
                  {HOSPITALITY_DIRECTOR.role} · Fictional Profile
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#381720] mt-1">
                  {HOSPITALITY_DIRECTOR.name}
                </h3>
              </div>

              <blockquote className="editorial-caption-line font-display italic text-lg sm:text-xl text-[#51212D] leading-relaxed">
                “{HOSPITALITY_DIRECTOR.message}”
              </blockquote>

              <div className="flex flex-wrap gap-2 pt-2">
                {HOSPITALITY_DIRECTOR.focusAreas.map((f) => (
                  <span
                    key={f}
                    className="px-3 py-1 rounded-[4px] bg-[#F4EBDE] border border-[#E2D9CC] text-xs font-medium text-[#381720]"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* Seven Supporting Fictional Coordinator Profiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOSPITALITY_TEAM.map((member, idx) => (
            <article
              key={member.id}
              data-aos="fade-up"
              data-aos-delay={Math.min((idx % 4) * 55, 220)}
              className="bg-[#FFFFFF] rounded-[8px] border border-[#E2D9CC] p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 rounded-full bg-[#F4EBDE] border border-[#B18A4E]/60 flex items-center justify-center">
                    <span className="font-editorial text-xl font-semibold text-[#762C3B]">
                      {getInitials(member.name)}
                    </span>
                  </div>
                  <ConciergeBell className="w-4 h-4 text-[#B18A4E]" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#85622F] font-semibold">
                  Fictional Demonstration Role
                </p>
                <h3 className="font-display text-xl font-semibold text-[#381720] mt-1">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-[#762C3B]">{member.role}</p>
                <ul className="mt-4 pt-3 border-t border-[#E2D9CC] space-y-1.5 text-xs text-[#71645D]">
                  {member.focus.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B18A4E]" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <DemoNotice>{TEAM_NOTICE}</DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default HospitalityTeam;

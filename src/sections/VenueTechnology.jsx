import {
  Camera,
  Lightbulb,
  Mic,
  Monitor,
  Music,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Wifi,
  Zap,
} from 'lucide-react';
import { VENUE_TECHNOLOGY_AREAS } from '../data/sectionContent';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

const TECH_ICONS = {
  Snowflake,
  Zap,
  Lightbulb,
  Music,
  Mic,
  Monitor,
  Wifi,
  Camera,
  Sparkles,
  ShieldCheck,
};

export function VenueTechnology() {
  return (
    <section
      id="venue-technology"
      className="bg-[#FBF8F1] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="SUPPORTING THE CELEBRATION"
              title="Modern Conveniences for Meaningful Traditions."
              description="Ten supporting technical and housekeeping considerations families typically review alongside venue coordinators."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {VENUE_TECHNOLOGY_AREAS.map((area, idx) => {
                const Icon = TECH_ICONS[area.icon] || Sparkles;
                return (
                  <div
                    key={area.title}
                    data-aos="fade-up"
                    data-aos-delay={Math.min(idx * 45, 220)}
                    className="flex items-center gap-3 p-3.5 rounded-[6px] bg-[#FFFFFF] border border-[#E2D9CC]"
                  >
                    <Icon className="w-4 h-4 text-[#762C3B] shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    <span className="font-body text-sm font-medium text-[#381720]">
                      {area.title}
                    </span>
                  </div>
                );
              })}
            </div>

            <DemoNotice>
              Technical items listed are illustrative planning concepts. Actual electrical load
              capacities, generator backup, cooling performance, Wi-Fi speeds and AV inventory
              require confirmation from relevant professionals.
            </DemoNotice>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4" data-aos="fade-up">
            <div className="col-span-2 rounded-[8px] overflow-hidden border border-[#E2D9CC] shadow-md">
              <ImageWithFallback
                src={ASSET_MANIFEST.rajMahalChandelier.src}
                alt={ASSET_MANIFEST.rajMahalChandelier.alt}
                aspectRatio="16 / 9"
              />
            </div>
            <div className="rounded-[6px] overflow-hidden border border-[#E2D9CC]">
              <ImageWithFallback
                src={ASSET_MANIFEST.eventLighting.src}
                alt={ASSET_MANIFEST.eventLighting.alt}
                aspectRatio="4 / 3"
              />
            </div>
            <div className="rounded-[6px] overflow-hidden border border-[#E2D9CC]">
              <ImageWithFallback
                src={ASSET_MANIFEST.lotusMahalMain.src}
                alt={ASSET_MANIFEST.lotusMahalMain.alt}
                aspectRatio="4 / 3"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default VenueTechnology;

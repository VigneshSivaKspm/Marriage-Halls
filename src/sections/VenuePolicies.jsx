import { useState } from 'react';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import { VENUE_POLICIES } from '../data/sectionContent';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';

export function VenuePolicies() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="venue-policies"
      className="bg-[#F4EBDE] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <SectionHeading
          eyebrow="TRANSPARENCY / KNOW BEFORE YOU BOOK"
          title="Beautiful Celebrations Begin With Clear Expectations."
          description="Twelve foundational policy areas every family should verify in writing when evaluating a marriage hall."
          className="mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4" data-aos="fade-up">
          {VENUE_POLICIES.map((policy, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `policy-panel-${policy.number}`;
            const btnId = `policy-btn-${policy.number}`;

            return (
              <div
                key={policy.number}
                className="bg-[#FBF8F1] rounded-[8px] border border-[#E2D9CC] overflow-hidden"
              >
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full min-h-[56px] px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FFFFFF]/70 transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <ShieldCheck
                        className="w-4 h-4 text-[#762C3B] shrink-0"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span className="font-body text-xs font-semibold text-[#85622F]">
                        {policy.number}
                      </span>
                      <span className="font-display text-lg font-semibold text-[#381720]">
                        {policy.title}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#85622F] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="px-5 pb-4 pt-1 text-sm text-[#71645D] leading-relaxed border-t border-[#E2D9CC]/70 bg-[#FFFFFF]/60"
                  >
                    {policy.description}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8">
          <DemoNotice>
            These are general venue booking considerations provided for demonstration purposes. They
            do not constitute an actual venue contract, refund policy, legal agreement or verified
            commercial terms.
          </DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default VenuePolicies;

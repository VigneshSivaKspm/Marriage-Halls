import { useEffect, useMemo, useState } from 'react';
import { Lock, RotateCcw, Eye } from 'lucide-react';
import { MARRIAGE_HALLS } from '../data/marriageHalls';
import { RENTAL_PACKAGES, getPackageByVenueAndDuration } from '../data/rentalPackages';
import { WEDDING_THEMES } from '../data/weddingThemes';
import { WEDDING_STAGES } from '../data/weddingStages';
import { ENQUIRY_OPTIONS } from '../data/sectionContent';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { formatINR } from '../utils/formatPrice';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import PrimaryButton from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';

export const DEFAULT_ENQUIRY_PREFS = {
  celebrationType: 'Traditional Tamil Wedding',
  venueId: 'grand-raj-mahal',
  audienceSize: '351–650',
  planningPeriod: 'Early Venue Exploration',
  durationType: 'full',
  packageId: 'pkg-raj-full',
  themeId: 'royal-tamil-heritage',
  stageId: 'stage-01',
  diningPreference: 'Traditional Banana Leaf Dining',
  accommodationPreference: 'Exploring Accommodation',
  roomRequirement: '6–10 Rooms',
  venueEnvironment: 'Grand Indoor Marriage Hall',
  facilityPreferences: ['Air-Conditioned Hall Concept', 'Dedicated Dining Environment'],
  budgetScenario: 'Above ₹2,00,000–₹3,00,000',
  visitInterest: 'Explore Venue Photographs',
};

export function VenueEnquiry({ prefill }) {
  const [prefs, setPrefs] = useState(DEFAULT_ENQUIRY_PREFS);
  const [previewShown, setPreviewShown] = useState(false);

  // Sync incoming non-personal preferences from Hall Comparison, Wedding Atelier or Rental Preview
  useEffect(() => {
    if (!prefill) return;
    setPrefs((prev) => {
      const nextVenueId = prefill.venueId || prev.venueId;
      const nextDuration = prefill.durationType || prev.durationType;
      const matchedPkg =
        (prefill.packageId && RENTAL_PACKAGES.find((p) => p.id === prefill.packageId)) ||
        getPackageByVenueAndDuration(nextVenueId, nextDuration === 'short' ? 'short' : 'full');

      const nextEnv =
        nextVenueId === 'garden-pavilion'
          ? 'Outdoor Garden Pavilion'
          : nextVenueId === 'heritage-mandapam'
            ? 'Traditional Mandapam'
            : nextVenueId === 'lotus-mahal'
              ? 'Contemporary Reception Hall'
              : 'Grand Indoor Marriage Hall';

      return {
        ...prev,
        venueId: nextVenueId,
        durationType: matchedPkg ? matchedPkg.durationType : prev.durationType,
        packageId: matchedPkg ? matchedPkg.id : prev.packageId,
        celebrationType: prefill.celebrationType || prev.celebrationType,
        themeId: prefill.themeId || prev.themeId,
        stageId: prefill.stageId || prev.stageId,
        diningPreference: prefill.diningPreference || prev.diningPreference,
        venueEnvironment: nextEnv,
      };
    });
    setPreviewShown(false);
  }, [prefill]);

  const compatiblePackages = useMemo(() => {
    if (prefs.venueId === 'exploring') return RENTAL_PACKAGES;
    return RENTAL_PACKAGES.filter((p) => p.venueId === prefs.venueId);
  }, [prefs.venueId]);

  const selectedHall = MARRIAGE_HALLS.find((h) => h.id === prefs.venueId);
  const selectedPkg = RENTAL_PACKAGES.find((p) => p.id === prefs.packageId);
  const selectedTheme = WEDDING_THEMES.find((t) => t.id === prefs.themeId);
  const selectedStage = WEDDING_STAGES.find((s) => s.id === prefs.stageId);

  const handleHallChange = (newVenueId) => {
    if (newVenueId === 'exploring') {
      setPrefs((prev) => ({
        ...prev,
        venueId: 'exploring',
        venueEnvironment: 'Exploring Venue Environments',
      }));
      return;
    }

    const durationKey = prefs.durationType === 'short' ? 'short' : 'full';
    const compatiblePkg = getPackageByVenueAndDuration(newVenueId, durationKey);
    const nextEnv =
      newVenueId === 'garden-pavilion'
        ? 'Outdoor Garden Pavilion'
        : newVenueId === 'heritage-mandapam'
          ? 'Traditional Mandapam'
          : newVenueId === 'lotus-mahal'
            ? 'Contemporary Reception Hall'
            : 'Grand Indoor Marriage Hall';

    setPrefs((prev) => ({
      ...prev,
      venueId: newVenueId,
      packageId: compatiblePkg ? compatiblePkg.id : prev.packageId,
      venueEnvironment: nextEnv,
    }));
  };

  const handleDurationChange = (newDuration) => {
    const targetDur = newDuration === 'short' ? 'short' : 'full';
    const compatiblePkg =
      prefs.venueId !== 'exploring'
        ? getPackageByVenueAndDuration(prefs.venueId, targetDur)
        : null;
    setPrefs((prev) => ({
      ...prev,
      durationType: newDuration,
      packageId: compatiblePkg ? compatiblePkg.id : prev.packageId,
    }));
  };

  const toggleFacility = (label) => {
    setPrefs((prev) => {
      const exists = prev.facilityPreferences.includes(label);
      return {
        ...prev,
        facilityPreferences: exists
          ? prev.facilityPreferences.filter((x) => x !== label)
          : [...prev.facilityPreferences, label],
      };
    });
  };

  const handleReset = () => {
    setPrefs(DEFAULT_ENQUIRY_PREFS);
    setPreviewShown(false);
  };

  const showRoomReq = prefs.accommodationPreference !== 'No Accommodation Preference';

  return (
    <section
      id="venue-enquiry"
      className="bg-[#FBF8F1] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <SectionHeading
            eyebrow="YOUR NEXT CHAPTER STARTS HERE"
            title="Tell Your Celebration Story Through the Perfect Venue."
            description="Explore how a professional marriage hall website could help families review venue preferences, celebration requirements and illustrative rental information before arranging a verified venue visit."
          />
          <p className="font-editorial text-2xl sm:text-3xl text-[#762C3B] shrink-0" data-aos="fade-up">
            Begin Your Beautiful Celebration — Demo
          </p>
        </div>

        {/* Prominent Top Notice */}
        <DemoNotice className="mb-10">
          <strong>Venue enquiry preview only.</strong> No real booking, appointment or payment
          service is available. Personal identification fields below are strictly disabled to
          protect privacy.
        </DemoNotice>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel — Architectural Composition & 3-Step Flow */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24" data-aos="fade-up">
            <div className="arch-frame-signature arch-brass-outline border border-[#B18A4E]/45 shadow-lg">
              <ImageWithFallback
                src={ASSET_MANIFEST.heroMain.src}
                alt={ASSET_MANIFEST.heroMain.alt}
                aspectRatio="4 / 5"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[6px] overflow-hidden border border-[#E2D9CC]">
                <ImageWithFallback
                  src={ASSET_MANIFEST.tamilMandap.src}
                  alt={ASSET_MANIFEST.tamilMandap.alt}
                  aspectRatio="4 / 3"
                />
              </div>
              <div className="rounded-[6px] overflow-hidden border border-[#E2D9CC]">
                <ImageWithFallback
                  src={ASSET_MANIFEST.diningBananaLeaf.src}
                  alt={ASSET_MANIFEST.diningBananaLeaf.alt}
                  aspectRatio="4 / 3"
                />
              </div>
            </div>

            <div className="bg-[#F4EBDE] rounded-[8px] border border-[#E2D9CC] p-5 space-y-3">
              {[
                ['01', 'Discover Your Venue'],
                ['02', 'Explore Your Celebration Preferences'],
                ['03', 'Preview Your Venue Enquiry'],
              ].map(([num, label]) => (
                <div key={num} className="flex items-center gap-3">
                  <span className="font-editorial text-xl text-[#762C3B] font-semibold">
                    {num}
                  </span>
                  <span className="h-px w-5 bg-[#B18A4E]" aria-hidden="true" />
                  <span className="font-display text-base font-semibold text-[#381720]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Panel — Preference-Only Enquiry Interface */}
          <div
            className="lg:col-span-7 bg-[#FFFFFF] rounded-[10px] border border-[#B18A4E]/45 shadow-lg p-6 sm:p-8"
            data-aos="fade-up"
          >
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#E2D9CC] mb-6">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#381720]">
                  Marriage Hall Enquiry — Demo
                </h3>
                <p className="text-xs text-[#71645D] mt-1">
                  Interactive non-personal preference preview. No data is transmitted or saved.
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setPreviewShown(true);
              }}
              className="space-y-6"
            >
              {/* Strictly Disabled / Non-Editable Personal Fields */}
              <div className="rounded-[8px] bg-[#F4EBDE]/65 border border-[#E2D9CC] p-4 space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#51212D]">
                  <Lock className="w-3.5 h-3.5 text-[#762C3B]" aria-hidden="true" />
                  <span>Disabled Demonstration Identity Fields (No Personal Input Accepted)</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="demo-full-name" className="block text-xs font-medium text-[#71645D] mb-1">
                      Full Name (Disabled Demo Field)
                    </label>
                    <input
                      id="demo-full-name"
                      type="text"
                      disabled
                      readOnly
                      value="Disabled in frontend-only demo"
                      className="w-full min-h-[44px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1]/60 text-xs text-[#71645D] cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label htmlFor="demo-mobile" className="block text-xs font-medium text-[#71645D] mb-1">
                      Mobile Number (Disabled Demo Field)
                    </label>
                    <input
                      id="demo-mobile"
                      type="text"
                      disabled
                      readOnly
                      value="+91 XXXXX XXXXX (Disabled)"
                      className="w-full min-h-[44px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1]/60 text-xs text-[#71645D] cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label htmlFor="demo-email" className="block text-xs font-medium text-[#71645D] mb-1">
                      Email Address (Disabled Demo Field)
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      disabled
                      readOnly
                      value="hello@leomarriagehalls.example (Disabled)"
                      className="w-full min-h-[44px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1]/60 text-xs text-[#71645D] cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label htmlFor="demo-couple" className="block text-xs font-medium text-[#71645D] mb-1">
                      Bride or Groom Name (Disabled Demo Field)
                    </label>
                    <input
                      id="demo-couple"
                      type="text"
                      disabled
                      readOnly
                      value="Disabled — no family names collected"
                      className="w-full min-h-[44px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1]/60 text-xs text-[#71645D] cursor-not-allowed"
                    />
                  </div>
                </div>
              </div>

              {/* Interactive Predefined Venue Preference Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enq-celebration" className="block text-xs font-semibold uppercase tracking-wider text-[#85622F] mb-1.5">
                    Celebration Type
                  </label>
                  <select
                    id="enq-celebration"
                    value={prefs.celebrationType}
                    onChange={(e) => setPrefs((p) => ({ ...p, celebrationType: e.target.value }))}
                    className="w-full min-h-[46px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1] text-sm text-[#381720]"
                  >
                    {ENQUIRY_OPTIONS.celebrationTypes.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-hall" className="block text-xs font-semibold uppercase tracking-wider text-[#85622F] mb-1.5">
                    Preferred Marriage Hall
                  </label>
                  <select
                    id="enq-hall"
                    value={prefs.venueId}
                    onChange={(e) => handleHallChange(e.target.value)}
                    className="w-full min-h-[46px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1] text-sm text-[#381720]"
                  >
                    {MARRIAGE_HALLS.map((h) => (
                      <option key={h.id} value={h.id}>{h.name}</option>
                    ))}
                    <option value="exploring">Exploring Venues</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-audience" className="block text-xs font-semibold uppercase tracking-wider text-[#85622F] mb-1.5">
                    Illustrative Audience Size
                  </label>
                  <select
                    id="enq-audience"
                    value={prefs.audienceSize}
                    onChange={(e) => setPrefs((p) => ({ ...p, audienceSize: e.target.value }))}
                    className="w-full min-h-[46px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1] text-sm text-[#381720]"
                  >
                    {ENQUIRY_OPTIONS.audienceSizes.map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-period" className="block text-xs font-semibold uppercase tracking-wider text-[#85622F] mb-1.5">
                    Illustrative Planning Period
                  </label>
                  <select
                    id="enq-period"
                    value={prefs.planningPeriod}
                    onChange={(e) => setPrefs((p) => ({ ...p, planningPeriod: e.target.value }))}
                    className="w-full min-h-[46px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1] text-sm text-[#381720]"
                  >
                    {ENQUIRY_OPTIONS.planningPeriods.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-duration" className="block text-xs font-semibold uppercase tracking-wider text-[#85622F] mb-1.5">
                    Preferred Rental Duration
                  </label>
                  <select
                    id="enq-duration"
                    value={prefs.durationType}
                    onChange={(e) => handleDurationChange(e.target.value)}
                    className="w-full min-h-[46px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1] text-sm text-[#381720]"
                  >
                    <option value="short">
                      Short Celebration Concept ({prefs.venueId === 'garden-pavilion' ? 'Up to 5 hours' : 'Up to 6 hours'})
                    </option>
                    <option value="full">Full-Day Celebration Concept (Up to 12 hours)</option>
                    <option value="exploring">Exploring Rental Durations</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-package" className="block text-xs font-semibold uppercase tracking-wider text-[#85622F] mb-1.5">
                    Venue Rental Package (Hall-Filtered)
                  </label>
                  <select
                    id="enq-package"
                    value={prefs.packageId}
                    onChange={(e) => {
                      const chosen = RENTAL_PACKAGES.find((p) => p.id === e.target.value);
                      setPrefs((prev) => ({
                        ...prev,
                        packageId: e.target.value,
                        venueId: chosen ? chosen.venueId : prev.venueId,
                        durationType: chosen ? chosen.durationType : prev.durationType,
                      }));
                    }}
                    className="w-full min-h-[46px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1] text-sm text-[#381720]"
                  >
                    {compatiblePackages.map((pkg) => (
                      <option key={pkg.id} value={pkg.id}>
                        {pkg.title} — {formatINR(pkg.baseRentalFee)} ({pkg.durationLabel})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-theme" className="block text-xs font-semibold uppercase tracking-wider text-[#85622F] mb-1.5">
                    Wedding Theme
                  </label>
                  <select
                    id="enq-theme"
                    value={prefs.themeId}
                    onChange={(e) => setPrefs((p) => ({ ...p, themeId: e.target.value }))}
                    className="w-full min-h-[46px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1] text-sm text-[#381720]"
                  >
                    {WEDDING_THEMES.map((t) => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-stage" className="block text-xs font-semibold uppercase tracking-wider text-[#85622F] mb-1.5">
                    Stage Decoration Preference
                  </label>
                  <select
                    id="enq-stage"
                    value={prefs.stageId}
                    onChange={(e) => setPrefs((p) => ({ ...p, stageId: e.target.value }))}
                    className="w-full min-h-[46px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1] text-sm text-[#381720]"
                  >
                    {WEDDING_STAGES.map((s) => (
                      <option key={s.id} value={s.id}>Stage {s.number} — {s.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-dining" className="block text-xs font-semibold uppercase tracking-wider text-[#85622F] mb-1.5">
                    Dining Preference
                  </label>
                  <select
                    id="enq-dining"
                    value={prefs.diningPreference}
                    onChange={(e) => setPrefs((p) => ({ ...p, diningPreference: e.target.value }))}
                    className="w-full min-h-[46px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1] text-sm text-[#381720]"
                  >
                    {ENQUIRY_OPTIONS.diningPreferences.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-accommodation" className="block text-xs font-semibold uppercase tracking-wider text-[#85622F] mb-1.5">
                    Accommodation Preference
                  </label>
                  <select
                    id="enq-accommodation"
                    value={prefs.accommodationPreference}
                    onChange={(e) => setPrefs((p) => ({ ...p, accommodationPreference: e.target.value }))}
                    className="w-full min-h-[46px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1] text-sm text-[#381720]"
                  >
                    {ENQUIRY_OPTIONS.accommodationPreferences.map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>

                {showRoomReq && (
                  <div>
                    <label htmlFor="enq-rooms" className="block text-xs font-semibold uppercase tracking-wider text-[#85622F] mb-1.5">
                      Illustrative Room Requirement (Hypothetical)
                    </label>
                    <select
                      id="enq-rooms"
                      value={prefs.roomRequirement}
                      onChange={(e) => setPrefs((p) => ({ ...p, roomRequirement: e.target.value }))}
                      className="w-full min-h-[46px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1] text-sm text-[#381720]"
                    >
                      {ENQUIRY_OPTIONS.roomRequirements.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label htmlFor="enq-environment" className="block text-xs font-semibold uppercase tracking-wider text-[#85622F] mb-1.5">
                    Preferred Venue Environment
                  </label>
                  <select
                    id="enq-environment"
                    value={prefs.venueEnvironment}
                    onChange={(e) => setPrefs((p) => ({ ...p, venueEnvironment: e.target.value }))}
                    className="w-full min-h-[46px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1] text-sm text-[#381720]"
                  >
                    {ENQUIRY_OPTIONS.venueEnvironments.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-budget" className="block text-xs font-semibold uppercase tracking-wider text-[#85622F] mb-1.5">
                    Illustrative Budget Scenario
                  </label>
                  <select
                    id="enq-budget"
                    value={prefs.budgetScenario}
                    onChange={(e) => setPrefs((p) => ({ ...p, budgetScenario: e.target.value }))}
                    className="w-full min-h-[46px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1] text-sm text-[#381720]"
                  >
                    {ENQUIRY_OPTIONS.budgetScenarios.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-visit" className="block text-xs font-semibold uppercase tracking-wider text-[#85622F] mb-1.5">
                    Venue Visit Interest
                  </label>
                  <select
                    id="enq-visit"
                    value={prefs.visitInterest}
                    onChange={(e) => setPrefs((p) => ({ ...p, visitInterest: e.target.value }))}
                    className="w-full min-h-[46px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1] text-sm text-[#381720]"
                  >
                    {ENQUIRY_OPTIONS.visitInterests.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Conditional Guidance Notes */}
              {(prefs.venueId === 'garden-pavilion' ||
                prefs.celebrationType === 'Traditional Tamil Wedding' ||
                prefs.celebrationType === 'Wedding Reception') && (
                <div className="rounded-[6px] bg-[#E5EDE5]/70 border border-[#45675B]/30 px-4 py-3 text-xs text-[#29493E]">
                  {prefs.venueId === 'garden-pavilion' && (
                    <p>
                      <strong>Outdoor Garden Inspiration:</strong> Open-air ceremonies at The Garden
                      Pavilion include weather contingency planning awareness (up to 5 hrs short /
                      12 hrs full-day concepts).
                    </p>
                  )}
                  {prefs.venueId !== 'garden-pavilion' &&
                    prefs.celebrationType === 'Traditional Tamil Wedding' && (
                      <p>
                        <strong>Traditional Ceremonial Concept:</strong> Pair Royal Tamil Heritage
                        or Jasmine and Jade themes with dedicated morning dining hall access.
                      </p>
                    )}
                  {prefs.venueId !== 'garden-pavilion' &&
                    prefs.celebrationType === 'Wedding Reception' && (
                      <p>
                        <strong>Reception Inspiration:</strong> Ivory and Champagne or Blush Romance
                        themes complement contemporary evening banquet lighting.
                      </p>
                    )}
                </div>
              )}

              {/* Additional Facility Preferences */}
              <div>
                <p className="block text-xs font-semibold uppercase tracking-wider text-[#85622F] mb-2">
                  Additional Facility Preferences
                </p>
                <div className="flex flex-wrap gap-2">
                  {ENQUIRY_OPTIONS.facilityPreferences.map((fac) => {
                    const active = prefs.facilityPreferences.includes(fac);
                    return (
                      <button
                        key={fac}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleFacility(fac)}
                        className={`min-h-[38px] px-3 py-1.5 rounded-[4px] text-xs font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#45675B] text-[#FBF8F1] border-[#45675B]'
                            : 'bg-[#FBF8F1] text-[#392F2B] border-[#E2D9CC] hover:border-[#B18A4E]'
                        }`}
                      >
                        {fac}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Disabled Additional Information Field */}
              <div>
                <label htmlFor="demo-notes" className="block text-xs font-medium text-[#71645D] mb-1">
                  Additional Information (Disabled Demo Field)
                </label>
                <textarea
                  id="demo-notes"
                  rows={2}
                  disabled
                  readOnly
                  value="Free-text input is disabled in this frontend-only demonstration so no personal details, dates or family notes are collected."
                  className="w-full px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1]/60 text-xs text-[#71645D] cursor-not-allowed resize-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <PrimaryButton type="submit" icon={Eye} className="flex-1">
                  Preview My Venue Enquiry
                </PrimaryButton>
                <PrimaryButton type="button" variant="secondary" onClick={handleReset} icon={RotateCcw}>
                  Reset Preferences
                </PrimaryButton>
              </div>
            </form>

            {/* Non-Submission Demonstration Preview Output */}
            {previewShown && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-[8px] border border-[#762C3B]/45 bg-[#F5E5E4]/75 p-5 space-y-3"
              >
                <p className="font-display text-lg font-semibold text-[#381720]">
                  Demonstration Enquiry Summary Preview
                </p>
                <p className="text-sm font-medium text-[#51212D] leading-relaxed">
                  This is a marriage hall website demonstration. No personal information has been
                  collected, no venue enquiry has been submitted, no wedding date has been reserved
                  and no booking or payment request has been created.
                </p>
                <div className="pt-2 border-t border-[#D6A5A9] grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#392F2B]">
                  <p><strong>Celebration:</strong> {prefs.celebrationType}</p>
                  <p><strong>Venue:</strong> {selectedHall ? selectedHall.name : 'Exploring Venues'}</p>
                  <p><strong>Package:</strong> {selectedPkg ? `${selectedPkg.title} (${formatINR(selectedPkg.baseRentalFee)})` : '—'}</p>
                  <p><strong>Theme:</strong> {selectedTheme?.name}</p>
                  <p><strong>Stage:</strong> {selectedStage?.title}</p>
                  <p><strong>Dining:</strong> {prefs.diningPreference}</p>
                  <p><strong>Audience Scenario:</strong> {prefs.audienceSize}</p>
                  <p><strong>Budget Scenario:</strong> {prefs.budgetScenario}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default VenueEnquiry;

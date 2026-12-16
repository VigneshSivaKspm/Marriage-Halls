import { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import { MARRIAGE_HALLS } from '../data/marriageHalls';
import { WEDDING_THEMES } from '../data/weddingThemes';
import { WEDDING_STAGES } from '../data/weddingStages';
import { ENQUIRY_OPTIONS } from '../data/sectionContent';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import PrimaryButton from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';

export const DEFAULT_ATELIER_STATE = {
  celebrationType: ENQUIRY_OPTIONS.atelierOptions.celebrationTypes[0],
  venueId: MARRIAGE_HALLS[0].id,
  themeId: WEDDING_THEMES[0].id,
  stageId: WEDDING_STAGES[0].id,
  floralStyle: ENQUIRY_OPTIONS.atelierOptions.floralStyles[0],
  lightingStyle: ENQUIRY_OPTIONS.atelierOptions.lightingStyles[0],
  seatingStyle: ENQUIRY_OPTIONS.atelierOptions.seatingStyles[0],
  diningExperience: ENQUIRY_OPTIONS.atelierOptions.diningExperiences[0],
};

export function InteractiveWeddingAtelier({ onTransferToEnquiry }) {
  const [state, setState] = useState(DEFAULT_ATELIER_STATE);
  const [revealed, setRevealed] = useState(false);

  const selectedVenue = MARRIAGE_HALLS.find((v) => v.id === state.venueId) || MARRIAGE_HALLS[0];
  const selectedTheme = WEDDING_THEMES.find((t) => t.id === state.themeId) || WEDDING_THEMES[0];
  const selectedStage = WEDDING_STAGES.find((s) => s.id === state.stageId) || WEDDING_STAGES[0];

  const mainPreviewAsset =
    ASSET_MANIFEST[selectedTheme.assetKey] || ASSET_MANIFEST[selectedVenue.primaryAssetKey];
  const stagePreviewAsset = ASSET_MANIFEST[selectedStage.assetKey];
  const venuePreviewAsset = ASSET_MANIFEST[selectedVenue.primaryAssetKey];

  const updateField = (key, value) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setState(DEFAULT_ATELIER_STATE);
    setRevealed(false);
  };

  const handleTransfer = () => {
    onTransferToEnquiry?.({
      celebrationType: state.celebrationType,
      venueId: state.venueId,
      themeId: state.themeId,
      stageId: state.stageId,
      diningPreference: state.diningExperience,
    });
  };

  return (
    <section
      id="wedding-atelier"
      className="bg-[#FBF8F1] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="THE WEDDING ATELIER / BRING YOUR IMAGINATION TO LIFE"
            title="Every Love Story Deserves Its Own Beautiful Setting."
            description="Explore how venue spaces, colour palettes, stage decorations, floral inspiration and wedding atmospheres can come together in a beautifully presented conceptual celebration moodboard."
          />
          <p className="font-editorial text-xl sm:text-2xl text-[#762C3B] shrink-0" data-aos="fade-up">
            The LEO Wedding Atelier
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel — Wedding Moodboard Preview */}
          <div
            className="lg:col-span-6 lg:sticky lg:top-24 rounded-[10px] border border-[#B18A4E]/45 bg-[#FFFFFF] shadow-lg overflow-hidden"
            data-aos="fade-up"
          >
            {/* Dynamic Theme Colour Header Accent Strip */}
            <div className="h-2.5 flex w-full" aria-hidden="true">
              {selectedTheme.palette.map((hex) => (
                <span key={hex} className="flex-1" style={{ backgroundColor: hex }} />
              ))}
            </div>

            <div className="p-5 sm:p-7 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-body text-[11px] uppercase tracking-[0.18em] text-[#85622F] font-semibold">
                    Conceptual Celebration Moodboard
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#381720]">
                    {selectedTheme.name}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-[4px] bg-[#F4EBDE] border border-[#E2D9CC] text-xs font-medium text-[#51212D]">
                  {selectedVenue.shortName}
                </span>
              </div>

              {/* Dominant Representative Moodboard Image */}
              <div className="rounded-[8px] overflow-hidden border border-[#E2D9CC]">
                <ImageWithFallback
                  src={mainPreviewAsset?.src}
                  alt={`${selectedTheme.name} moodboard inspiration`}
                  aspectRatio="16 / 10"
                  fallbackTitle={selectedTheme.name}
                />
              </div>

              {/* Small Supporting Décor Thumbnails */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-[6px] overflow-hidden border border-[#E2D9CC] bg-[#FBF8F1]">
                  <ImageWithFallback
                    src={venuePreviewAsset?.src}
                    alt={selectedVenue.name}
                    aspectRatio="16 / 9"
                  />
                  <p className="px-3 py-1.5 text-[11px] text-[#51212D] font-medium truncate">
                    Hall: {selectedVenue.name}
                  </p>
                </div>
                <div className="rounded-[6px] overflow-hidden border border-[#E2D9CC] bg-[#FBF8F1]">
                  <ImageWithFallback
                    src={stagePreviewAsset?.src}
                    alt={selectedStage.title}
                    aspectRatio="16 / 9"
                  />
                  <p className="px-3 py-1.5 text-[11px] text-[#51212D] font-medium truncate">
                    Stage: {selectedStage.title}
                  </p>
                </div>
              </div>

              <p className="text-[11px] text-[#71645D] italic">
                Representative visual pairing shown. Individual preference combinations illustrate
                conceptual moodboard direction rather than a custom-rendered photograph.
              </p>

              {/* Theme 4-Colour Swatches */}
              <div>
                <p className="font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold mb-2">
                  Canonical Theme Colour Palette
                </p>
                <div className="grid grid-cols-4 gap-2.5">
                  {selectedTheme.palette.map((hex, i) => (
                    <div
                      key={hex}
                      className="rounded-[6px] border border-[#E2D9CC] p-2 bg-[#FBF8F1] text-center"
                    >
                      <span
                        className="block w-full h-7 rounded-[4px] border border-black/10"
                        style={{ backgroundColor: hex }}
                      />
                      <span className="block mt-1.5 text-[10px] font-medium text-[#381720] truncate">
                        {selectedTheme.paletteNames[i]}
                      </span>
                      <span className="block text-[10px] text-[#71645D]">{hex}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Wedding Moodboard Summary */}
              <div
                className={`rounded-[8px] p-4 border transition-colors ${
                  revealed
                    ? 'bg-[#F5E5E4]/65 border-[#762C3B]/45'
                    : 'bg-[#F4EBDE]/70 border-[#E2D9CC]'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <p className="font-display text-lg font-semibold text-[#381720]">
                    Wedding Experience Summary
                  </p>
                  {revealed && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#762C3B]">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      Concept Revealed
                    </span>
                  )}
                </div>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
                  <div>
                    <dt className="text-[#85622F] text-[11px] uppercase tracking-wider">Celebration Type</dt>
                    <dd className="font-medium text-[#381720]">{state.celebrationType}</dd>
                  </div>
                  <div>
                    <dt className="text-[#85622F] text-[11px] uppercase tracking-wider">Selected Hall</dt>
                    <dd className="font-medium text-[#381720]">{selectedVenue.name}</dd>
                  </div>
                  <div>
                    <dt className="text-[#85622F] text-[11px] uppercase tracking-wider">Wedding Theme</dt>
                    <dd className="font-medium text-[#381720]">{selectedTheme.name}</dd>
                  </div>
                  <div>
                    <dt className="text-[#85622F] text-[11px] uppercase tracking-wider">Stage Inspiration</dt>
                    <dd className="font-medium text-[#381720]">{selectedStage.title}</dd>
                  </div>
                  <div>
                    <dt className="text-[#85622F] text-[11px] uppercase tracking-wider">Floral Direction</dt>
                    <dd className="font-medium text-[#381720]">{state.floralStyle}</dd>
                  </div>
                  <div>
                    <dt className="text-[#85622F] text-[11px] uppercase tracking-wider">Lighting Atmosphere</dt>
                    <dd className="font-medium text-[#381720]">{state.lightingStyle}</dd>
                  </div>
                  <div>
                    <dt className="text-[#85622F] text-[11px] uppercase tracking-wider">Seating Inspiration</dt>
                    <dd className="font-medium text-[#381720]">{state.seatingStyle}</dd>
                  </div>
                  <div>
                    <dt className="text-[#85622F] text-[11px] uppercase tracking-wider">Dining Concept</dt>
                    <dd className="font-medium text-[#381720]">{state.diningExperience}</dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <PrimaryButton
                  variant="primary"
                  onClick={() => setRevealed(true)}
                  icon={Sparkles}
                  className="flex-1 min-w-[200px]"
                >
                  Reveal My Wedding Concept
                </PrimaryButton>
                <PrimaryButton
                  variant="secondary"
                  onClick={handleReset}
                  icon={RotateCcw}
                >
                  Reset Wedding Inspiration
                </PrimaryButton>
              </div>

              <PrimaryButton
                variant="dark"
                onClick={handleTransfer}
                className="w-full !border-[#B18A4E]/50"
              >
                Explore Venue Enquiry With These Preferences
              </PrimaryButton>
            </div>
          </div>

          {/* Right Panel — 8-Step Wedding Preference Controls */}
          <div className="lg:col-span-6 space-y-6" data-aos="fade-up">
            {/* Step 01 */}
            <div className="bg-[#FFFFFF] p-5 rounded-[8px] border border-[#E2D9CC]">
              <label className="block font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold mb-3">
                Step 01 — Celebration Type
              </label>
              <div className="flex flex-wrap gap-2">
                {ENQUIRY_OPTIONS.atelierOptions.celebrationTypes.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={state.celebrationType === opt}
                    onClick={() => updateField('celebrationType', opt)}
                    className={`min-h-[40px] px-3 py-1.5 rounded-[4px] text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                      state.celebrationType === opt
                        ? 'bg-[#762C3B] text-[#FBF8F1] border-[#762C3B]'
                        : 'bg-[#FBF8F1] text-[#392F2B] border-[#E2D9CC] hover:border-[#B18A4E]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 02 */}
            <div className="bg-[#FFFFFF] p-5 rounded-[8px] border border-[#E2D9CC]">
              <label className="block font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold mb-3">
                Step 02 — Venue Space
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {MARRIAGE_HALLS.map((hall) => (
                  <button
                    key={hall.id}
                    type="button"
                    aria-pressed={state.venueId === hall.id}
                    onClick={() => updateField('venueId', hall.id)}
                    className={`text-left px-4 py-3 rounded-[6px] border transition-colors cursor-pointer ${
                      state.venueId === hall.id
                        ? 'bg-[#762C3B] text-[#FBF8F1] border-[#762C3B]'
                        : 'bg-[#FBF8F1] text-[#381720] border-[#E2D9CC] hover:border-[#B18A4E]'
                    }`}
                  >
                    <span className="font-display text-base font-semibold block">{hall.name}</span>
                    <span
                      className={`text-xs ${
                        state.venueId === hall.id ? 'text-[#E8D8B7]' : 'text-[#71645D]'
                      }`}
                    >
                      {hall.environmentType} · {hall.seatedCapacity.toLocaleString('en-IN')} Seated
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 03 */}
            <div className="bg-[#FFFFFF] p-5 rounded-[8px] border border-[#E2D9CC]">
              <label className="block font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold mb-3">
                Step 03 — Wedding Theme (8 Signature Themes)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {WEDDING_THEMES.map((theme) => {
                  const active = state.themeId === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => updateField('themeId', theme.id)}
                      className={`text-left p-3.5 rounded-[6px] border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#381720] text-[#FBF8F1] border-[#381720]'
                          : 'bg-[#FBF8F1] text-[#381720] border-[#E2D9CC] hover:border-[#B18A4E]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-base font-semibold">{theme.name}</span>
                        <div className="flex gap-1" aria-hidden="true">
                          {theme.palette.map((c) => (
                            <span
                              key={c}
                              className="w-3 h-3 rounded-full border border-white/40"
                              style={{ backgroundColor: c }}
                            />
                          ))}
                        </div>
                      </div>
                      <p
                        className={`mt-1 text-xs leading-snug ${
                          active ? 'text-[#E8D8B7]/90' : 'text-[#71645D]'
                        }`}
                      >
                        {theme.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 04 */}
            <div className="bg-[#FFFFFF] p-5 rounded-[8px] border border-[#E2D9CC]">
              <label
                htmlFor="atelier-stage-select"
                className="block font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold mb-2.5"
              >
                Step 04 — Stage Decoration (12 Concepts)
              </label>
              <select
                id="atelier-stage-select"
                value={state.stageId}
                onChange={(e) => updateField('stageId', e.target.value)}
                className="w-full min-h-[46px] px-3.5 py-2.5 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1] text-[#381720] font-body text-sm"
              >
                {WEDDING_STAGES.map((stage) => (
                  <option key={stage.id} value={stage.id}>
                    Stage {stage.number} — {stage.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 05 & Step 06 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#FFFFFF] p-5 rounded-[8px] border border-[#E2D9CC]">
                <label
                  htmlFor="atelier-floral-select"
                  className="block font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold mb-2.5"
                >
                  Step 05 — Floral Inspiration
                </label>
                <select
                  id="atelier-floral-select"
                  value={state.floralStyle}
                  onChange={(e) => updateField('floralStyle', e.target.value)}
                  className="w-full min-h-[46px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1] text-sm text-[#381720]"
                >
                  {ENQUIRY_OPTIONS.atelierOptions.floralStyles.map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>

              <div className="bg-[#FFFFFF] p-5 rounded-[8px] border border-[#E2D9CC]">
                <label
                  htmlFor="atelier-lighting-select"
                  className="block font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold mb-2.5"
                >
                  Step 06 — Lighting Atmosphere
                </label>
                <select
                  id="atelier-lighting-select"
                  value={state.lightingStyle}
                  onChange={(e) => updateField('lightingStyle', e.target.value)}
                  className="w-full min-h-[46px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1] text-sm text-[#381720]"
                >
                  {ENQUIRY_OPTIONS.atelierOptions.lightingStyles.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Step 07 & Step 08 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#FFFFFF] p-5 rounded-[8px] border border-[#E2D9CC]">
                <label
                  htmlFor="atelier-seating-select"
                  className="block font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold mb-2.5"
                >
                  Step 07 — Seating Inspiration
                </label>
                <select
                  id="atelier-seating-select"
                  value={state.seatingStyle}
                  onChange={(e) => updateField('seatingStyle', e.target.value)}
                  className="w-full min-h-[46px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1] text-sm text-[#381720]"
                >
                  {ENQUIRY_OPTIONS.atelierOptions.seatingStyles.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <p className="mt-1.5 text-[11px] text-[#71645D]">
                  Conceptual arrangement only, not an approved seating plan.
                </p>
              </div>

              <div className="bg-[#FFFFFF] p-5 rounded-[8px] border border-[#E2D9CC]">
                <label
                  htmlFor="atelier-dining-select"
                  className="block font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold mb-2.5"
                >
                  Step 08 — Dining Experience
                </label>
                <select
                  id="atelier-dining-select"
                  value={state.diningExperience}
                  onChange={(e) => updateField('diningExperience', e.target.value)}
                  className="w-full min-h-[46px] px-3 py-2 rounded-[6px] border border-[#E2D9CC] bg-[#FBF8F1] text-sm text-[#381720]"
                >
                  {ENQUIRY_OPTIONS.atelierOptions.diningExperiences.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <DemoNotice>
            The LEO Wedding Atelier uses predefined visual inspiration and illustrative venue
            concepts. It is not an AI wedding planner, production-ready decoration system or
            confirmed wedding package.
          </DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default InteractiveWeddingAtelier;

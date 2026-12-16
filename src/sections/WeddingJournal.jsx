import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { JOURNAL_ARTICLES, JOURNAL_DISCLAIMER } from '../data/journalArticles';
import { ASSET_MANIFEST } from '../data/assetManifest';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import InformationDialog from '../components/InformationDialog';
import PrimaryButton from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';

export function WeddingJournal() {
  const [activeArticle, setActiveArticle] = useState(null);
  const [featured, ...rest] = JOURNAL_ARTICLES;
  const featuredAsset = ASSET_MANIFEST[featured.assetKey];

  return (
    <section
      id="wedding-journal"
      className="bg-[#FBF8F1] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <SectionHeading
          eyebrow="WEDDING INSPIRATION / THOUGHTFUL VENUE GUIDANCE"
          title="Beautiful Ideas for Your Beautiful Day."
          description="Twelve original venue planning guides exploring marriage hall selection, cultural traditions, dining hospitality, senior comfort and rental transparency."
          className="mb-12"
        />

        {/* Dominant Featured Article */}
        <article
          data-aos="fade-up"
          className="bg-[#FFFFFF] rounded-[10px] border border-[#E2D9CC] shadow-md overflow-hidden mb-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <ImageWithFallback
                src={featuredAsset?.src}
                alt={featuredAsset?.alt || featured.title}
                aspectRatio="16 / 10"
              />
            </div>
            <div className="lg:col-span-6 p-6 sm:p-10 space-y-4">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold">
                <span>Featured Guide · Article {featured.number}</span>
                <span>&bull;</span>
                <span>{featured.category}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#381720]">
                {featured.title}
              </h3>
              <p className="text-[#71645D] leading-relaxed">{featured.excerpt}</p>
              <p className="text-sm text-[#392F2B] leading-relaxed line-clamp-3">
                {featured.content[0]}
              </p>
              <div className="pt-2">
                <PrimaryButton onClick={() => setActiveArticle(featured)} icon={BookOpen}>
                  Read Full Guide
                </PrimaryButton>
              </div>
            </div>
          </div>
        </article>

        {/* Supporting Editorial Directory (11 Articles) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((art, idx) => {
            const asset = ASSET_MANIFEST[art.assetKey];
            return (
              <article
                key={art.id}
                data-aos="fade-up"
                data-aos-delay={Math.min((idx % 3) * 55, 180)}
                className="group bg-[#FFFFFF] rounded-[8px] border border-[#E2D9CC] overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <ImageWithFallback
                    src={asset?.src}
                    alt={asset?.alt || art.title}
                    aspectRatio="16 / 10"
                    className="venue-img-zoom"
                  />
                  <div className="p-5">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#85622F] font-semibold">
                      <span>{art.category}</span>
                      <span>{art.readTime}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#381720] mt-2">
                      {art.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#71645D] leading-relaxed">{art.excerpt}</p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(art)}
                    className="text-sm font-semibold text-[#762C3B] hover:text-[#381720] underline underline-offset-4 decoration-[#B18A4E] cursor-pointer"
                  >
                    Read Article {art.number} &rarr;
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8">
          <DemoNotice>{JOURNAL_DISCLAIMER}</DemoNotice>
        </div>
      </div>

      {/* Article Reading Dialog */}
      <InformationDialog
        isOpen={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
        title={activeArticle?.title || ''}
        subtitle={
          activeArticle
            ? `Article ${activeArticle.number} · ${activeArticle.category} · ${activeArticle.readTime}`
            : ''
        }
        maxWidthClass="max-w-3xl"
      >
        {activeArticle && (
          <div className="space-y-5">
            <div className="rounded-[8px] overflow-hidden border border-[#E2D9CC]">
              <ImageWithFallback
                src={ASSET_MANIFEST[activeArticle.assetKey]?.src}
                alt={ASSET_MANIFEST[activeArticle.assetKey]?.alt || activeArticle.title}
                aspectRatio="16 / 9"
              />
            </div>

            <div className="space-y-4 text-[16px] leading-relaxed text-[#392F2B]">
              {activeArticle.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <DemoNotice>{JOURNAL_DISCLAIMER}</DemoNotice>

            <div className="flex justify-end">
              <PrimaryButton variant="secondary" onClick={() => setActiveArticle(null)} showIcon={false}>
                Close Article
              </PrimaryButton>
            </div>
          </div>
        )}
      </InformationDialog>
    </section>
  );
}

export default WeddingJournal;

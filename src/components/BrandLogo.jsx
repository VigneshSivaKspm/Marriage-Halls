import { useState } from 'react';
import BRAND_CONFIG from '../config/brand';

/**
 * Mandatory Official Brand Lockup
 * Preserves exact logo proportions without modification, recolouring or cropping.
 */
export function BrandLogo({ variant = 'light', size = 'desktop', showSubtitle = true }) {
  const [src, setSrc] = useState(BRAND_CONFIG.logo.localPath);

  const heightClass =
    size === 'mobile'
      ? 'h-8 sm:h-9'
      : size === 'tablet'
        ? 'h-10'
        : 'h-11 lg:h-12';

  const isDarkSurface = variant === 'dark';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <span
        className={
          isDarkSurface
            ? 'inline-flex items-center justify-center rounded-md bg-[#FBF8F1] px-2 py-1.5 shadow-sm'
            : 'inline-flex items-center justify-center'
        }
      >
        <img
          src={src}
          onError={() => {
            if (src !== BRAND_CONFIG.logo.officialUrl) {
              setSrc(BRAND_CONFIG.logo.officialUrl);
            }
          }}
          alt={BRAND_CONFIG.logo.alt}
          className={`${heightClass} w-auto object-contain block`}
          decoding="async"
        />
      </span>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-display font-semibold tracking-tight text-lg sm:text-xl ${
            isDarkSurface ? 'text-[#FBF8F1]' : 'text-[#381720]'
          }`}
        >
          {BRAND_CONFIG.businessName}
        </span>
        {showSubtitle && (
          <span
            className={`font-body text-[11px] uppercase tracking-[0.18em] ${
              isDarkSurface ? 'text-[#E8D8B7]' : 'text-[#85622F]'
            }`}
          >
            {BRAND_CONFIG.supportingSubtitle}
          </span>
        )}
      </div>
    </div>
  );
}

export default BrandLogo;

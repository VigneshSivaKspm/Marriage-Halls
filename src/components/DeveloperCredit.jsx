import BRAND_CONFIG from '../config/brand';

/**
 * Mandatory Legendary One Developer Attribution Component
 * Exact wording: "Crafted By Legendary One"
 * Only "Legendary One" is clickable -> https://www.legendaryone.in/
 */
export function DeveloperCredit() {
  return (
    <div className="developer-credit-bar">
      <p className="developer-credit-line">
        <span className="developer-credit-prefix">{BRAND_CONFIG.developer.prefix}</span>
        <a
          href={BRAND_CONFIG.developer.url}
          target="_blank"
          rel="noopener noreferrer"
          className="developer-credit-link"
        >
          {BRAND_CONFIG.developer.name}
        </a>
      </p>
    </div>
  );
}

export default DeveloperCredit;

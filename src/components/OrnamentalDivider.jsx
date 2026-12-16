/**
 * Subtle antique-brass ornamental divider with minimal kolam-inspired centre diamond.
 */
export function OrnamentalDivider({ className = '', dark = false }) {
  const lineColor = dark ? 'rgba(232, 216, 183, 0.35)' : 'rgba(177, 138, 78, 0.45)';
  const accentColor = dark ? '#E8D8B7' : '#B18A4E';

  return (
    <div className={`ornamental-rule ${className}`} aria-hidden="true">
      <span
        className="h-px flex-1"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${lineColor} 100%)`,
        }}
      />
      <svg
        width="28"
        height="14"
        viewBox="0 0 28 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M14 1L19 7L14 13L9 7L14 1Z"
          stroke={accentColor}
          strokeWidth="1.2"
        />
        <circle cx="4" cy="7" r="1.4" fill={accentColor} />
        <circle cx="24" cy="7" r="1.4" fill={accentColor} />
      </svg>
      <span
        className="h-px flex-1"
        style={{
          background: `linear-gradient(90deg, ${lineColor} 0%, transparent 100%)`,
        }}
      />
    </div>
  );
}

export default OrnamentalDivider;

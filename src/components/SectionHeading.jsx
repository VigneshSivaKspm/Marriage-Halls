import OrnamentalDivider from './OrnamentalDivider';

export function SectionHeading({
  eyebrow,
  title,
  description,
  tamilText,
  align = 'left',
  dark = false,
  className = '',
}) {
  const isCenter = align === 'center';

  return (
    <div
      className={`${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
      data-aos="fade-up"
    >
      {eyebrow && (
        <p
          className={`font-body text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] mb-3 ${
            dark ? 'text-[#E8D8B7]' : 'text-[#85622F]'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-section-display font-semibold ${
          dark ? 'text-[#FBF8F1]' : 'text-[#381720]'
        }`}
      >
        {title}
      </h2>
      {tamilText && (
        <p
          lang="ta"
          className={`font-tamil-serif text-base sm:text-lg mt-3 ${
            dark ? 'text-[#E8D8B7]' : 'text-[#762C3B]'
          }`}
        >
          {tamilText}
        </p>
      )}
      <OrnamentalDivider dark={dark} className={`my-5 ${isCenter ? 'max-w-xs mx-auto' : 'max-w-xs'}`} />
      {description && (
        <p
          className={`text-base sm:text-[17px] leading-relaxed ${
            dark ? 'text-[#F4EBDE]/90' : 'text-[#71645D]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;

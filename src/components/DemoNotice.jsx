import { ShieldCheck } from 'lucide-react';

export function DemoNotice({ children, variant = 'ivory', className = '' }) {
  const styles =
    variant === 'dark'
      ? 'bg-[#51212D]/70 border-[#B18A4E]/45 text-[#F1E2C3]'
      : variant === 'jade'
        ? 'bg-[#E5EDE5] border-[#45675B]/35 text-[#29493E]'
        : 'bg-[#F4EBDE]/75 border-[#B18A4E]/40 text-[#51212D]';

  return (
    <div
      role="note"
      className={`flex items-start gap-3 rounded-[8px] border px-4 py-3 text-xs sm:text-[13px] leading-relaxed ${styles} ${className}`}
    >
      <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#85622F]" strokeWidth={1.6} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

export default DemoNotice;

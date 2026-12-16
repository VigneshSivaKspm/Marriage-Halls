import { ArrowUpRight } from 'lucide-react';

export function PrimaryButton({
  children,
  onClick,
  href,
  variant = 'primary',
  type = 'button',
  className = '',
  icon: CustomIcon,
  showIcon = true,
  ...rest
}) {
  const Icon = CustomIcon || ArrowUpRight;

  const variantClasses = {
    primary:
      'bg-[#762C3B] text-[#FBF8F1] hover:bg-[#51212D] border border-[#762C3B] hover:border-[#51212D]',
    secondary:
      'bg-transparent text-[#762C3B] border border-[#B18A4E] hover:bg-[#F4EBDE] hover:border-[#762C3B]',
    dark:
      'bg-[#E8D8B7] text-[#381720] border border-[#E8D8B7] hover:bg-[#F1E2C3]',
    darkOutline:
      'bg-transparent text-[#FBF8F1] border border-[#E8D8B7]/70 hover:bg-[#51212D] hover:border-[#E8D8B7]',
  }[variant];

  const baseClasses =
    'group inline-flex items-center justify-center gap-2.5 min-h-[54px] px-6 sm:px-7 py-3 rounded-[4px] font-body font-semibold text-[15px] tracking-wide transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

  const content = (
    <>
      <span>{children}</span>
      {showIcon && (
        <Icon
          className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.6}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={`${baseClasses} ${variantClasses} ${className}`} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
      {...rest}
    >
      {content}
    </button>
  );
}

export default PrimaryButton;

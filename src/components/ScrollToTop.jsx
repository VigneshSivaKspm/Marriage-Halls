import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 750);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="fixed bottom-6 right-5 z-30 min-w-[46px] min-h-[46px] inline-flex items-center justify-center rounded-full bg-[#762C3B] text-[#FBF8F1] border border-[#B18A4E]/60 shadow-lg hover:bg-[#51212D] transition-colors cursor-pointer"
    >
      <ArrowUp className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
    </button>
  );
}

export default ScrollToTop;

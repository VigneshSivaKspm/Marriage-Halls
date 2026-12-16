import { useCallback, useEffect } from 'react';

export function useGalleryNavigation({ isOpen, itemCount, currentIndex, setCurrentIndex, onClose }) {
  const goNext = useCallback(() => {
    if (itemCount <= 0) return;
    setCurrentIndex((prev) => (prev + 1) % itemCount);
  }, [itemCount, setCurrentIndex]);

  const goPrev = useCallback(() => {
    if (itemCount <= 0) return;
    setCurrentIndex((prev) => (prev - 1 + itemCount) % itemCount);
  }, [itemCount, setCurrentIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, goNext, goPrev, onClose]);

  return { goNext, goPrev, currentIndex };
}

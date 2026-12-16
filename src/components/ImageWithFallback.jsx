import { useState } from 'react';
import { Landmark } from 'lucide-react';

export function ImageWithFallback({
  src,
  alt,
  className = '',
  containerClassName = '',
  priority = false,
  aspectRatio,
  fallbackTitle = 'LEO Marriage Halls Concept',
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#F4EBDE] ${containerClassName}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {!failed && src ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover block ${className}`}
        />
      ) : (
        <div
          className="w-full h-full min-h-[180px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F4EBDE] to-[#E8D8B7]/60 border border-[#E2D9CC]"
          role="img"
          aria-label={alt || fallbackTitle}
        >
          <Landmark className="w-8 h-8 text-[#85622F] mb-2" strokeWidth={1.4} aria-hidden="true" />
          <span className="font-display text-sm text-[#381720]">{fallbackTitle}</span>
          <span className="font-body text-xs text-[#71645D] mt-1">Representative Visual Concept</span>
        </div>
      )}
    </div>
  );
}

export default ImageWithFallback;

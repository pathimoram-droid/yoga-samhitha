import { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, fallbackSrc, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else {
      setFailed(true);
    }
  };

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#14452F] text-[#FAF8F2] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Flower2 className="w-8 h-8 text-[#D4AF37] mb-2 opacity-80" strokeWidth={1.5} />
        {fallbackTitle && (
          <span className="font-display text-sm tracking-wide text-[#FAF8F2]/90">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
}

import React, { useEffect, useState } from 'react';
import { Utensils } from 'lucide-react';

interface SlideImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const SlideImage: React.FC<SlideImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#292524] via-[#1C1917] to-[#450A0A] text-[#FAF6F0]/80 p-4 text-center ${className}`}
        role="img"
        aria-label={alt || fallbackLabel || 'Mantra Masala visual'}
      >
        <Utensils className="w-7 h-7 text-[#F59E0B] mb-2 opacity-80" />
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B] font-bold">
          {fallbackLabel || alt || 'Mantra Masala'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

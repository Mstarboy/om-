import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function MediaImage({ src, alt, className = '', fallbackLabel }: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1528] via-[#13264B] to-[#1D4ED8] text-slate-200 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-7 h-7 opacity-75 mb-1.5" />
        {fallbackLabel && (
          <span className="text-xs font-medium tracking-tight opacity-85 px-3 text-center">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

import Image from 'next/image';
import React from 'react';

interface VidaLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Vida Medical Centre brand lockup rendered from the official `/images/vida_logo.jpg` asset.
 */
export default function VidaLogo({ variant = 'dark', className = '' }: VidaLogoProps) {
  const isLight = variant === 'light';

  return (
    <span
      className={`inline-flex items-center select-none ${isLight ? 'bg-white rounded-sm px-2.5 py-0 shadow-sm' : ''
        } ${className}`}
    >
      <span className="relative block h-11 sm:h-12 aspect-[5/2] overflow-hidden">
        <Image
          src="/images/logo-vida.jpg"
          alt="Vida Medical Centre"
          width={1080}
          height={1080}
          priority
          className={`w-full h-full object-cover object-center ${isLight ? '' : 'mix-blend-multiply'
            }`}
        />
      </span>
    </span>
  );
}

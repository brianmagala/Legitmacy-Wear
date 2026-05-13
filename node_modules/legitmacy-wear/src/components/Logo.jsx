import React from 'react';

export function Logo({ size = 'md', variant = 'full', imageOnly = false }) {
  const sizeClasses = {
    sm: 'h-8 md:h-10',
    md: 'h-12 md:h-14',
    lg: 'h-32 md:h-48',
    xl: 'h-40 md:h-56'
  };

  const textSizeClasses = {
    sm: 'text-xs md:text-sm',
    md: 'text-sm md:text-base',
    lg: 'text-lg md:text-xl',
    xl: 'text-2xl md:text-3xl'
  };

  // Using the logo-logo.png with circular border radius and brand name
  if (imageOnly) {
    return (
      <div className="flex justify-center cursor-pointer group transition-all duration-300">
        <img
          src="/images/logo-logo.png"
          alt="Legitmacy Wear"
          className={`${sizeClasses[size]} w-auto aspect-square object-contain filter drop-shadow-md rounded-full border border-brand-lime/20 group-hover:border-brand-lime group-hover:scale-110 group-hover:drop-shadow-lg transition-all duration-300`}
        />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 md:gap-3 cursor-pointer group transition-all duration-300">
      <img
        src="/images/logo-logo.png"
        alt="Legitmacy Wear"
        className={`${sizeClasses[size]} w-auto aspect-square object-contain filter drop-shadow-md rounded-full border border-brand-lime/20 group-hover:border-brand-lime group-hover:scale-110 group-hover:drop-shadow-lg transition-all duration-300`}
      />
      <span className={`${textSizeClasses[size]} font-bold uppercase tracking-widest text-white whitespace-nowrap group-hover:text-brand-lime transition-colors duration-300`}>
        Legitmacy Wear
      </span>
    </div>
  );
}

export default Logo;

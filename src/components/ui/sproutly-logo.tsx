'use client';

import { cn } from '@/lib/utils';

interface SproutlyLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

// Modern leaf/sprout SVG icon for Sproutly brand
export function SproutlyLogo({ className, size = 'md' }: SproutlyLogoProps) {
  const sizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-10 h-10',
  };

  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={cn(sizeClasses[size], className)}
    >
      {/* Stem */}
      <path 
        d="M12 22V12" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      {/* Left leaf */}
      <path 
        d="M12 12C12 12 8 10 6 6C10 6 12 8 12 12" 
        fill="currentColor" 
        opacity="0.8"
      />
      {/* Right leaf (larger, main) */}
      <path 
        d="M12 8C12 8 15 4 20 2C20 8 16 12 12 12" 
        fill="currentColor"
      />
      {/* Small growing dot at top */}
      <circle 
        cx="18" 
        cy="4" 
        r="1.5" 
        fill="currentColor" 
        opacity="0.6"
      />
    </svg>
  );
}

// Alternative: Minimal leaf icon
export function LeafIcon({ className, size = 'md' }: SproutlyLogoProps) {
  const sizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-10 h-10',
  };

  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={cn(sizeClasses[size], className)}
    >
      <path 
        d="M12 22c-4-4-8-8.5-8-13C4 4.5 8 2 12 2c4 0 8 2.5 8 7 0 4.5-4 9-8 13z" 
        fill="currentColor"
      />
      <path 
        d="M12 22V10M9 14.5c1 1 2 1.5 3 1.5" 
        stroke="white" 
        strokeWidth="1.5" 
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

import React from 'react';
import type { ProductVisualType } from '../data/santekData';

interface ProductIconProps {
  type: ProductVisualType;
  className?: string;
}

export const ProductIcon: React.FC<ProductIconProps> = ({ type, className = 'w-12 h-12' }) => {
  const strokeCyan = '#3CC8E8';
  const strokeGold = '#C9B37E';

  switch (type) {
    case 'frp':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="20" y="12" width="24" height="42" rx="10" stroke={strokeCyan} strokeWidth="2" />
          <path d="M26 12V8h12v4" stroke={strokeGold} strokeWidth="2" strokeLinecap="round" />
          <path d="M22 24h20M22 42h20" stroke={strokeGold} strokeWidth="1.5" strokeOpacity="0.7" />
          <path d="M18 54h28" stroke={strokeCyan} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'valve':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="34" r="13" stroke={strokeCyan} strokeWidth="2" />
          <path d="M10 34h9M45 34h9M32 47v9" stroke={strokeCyan} strokeWidth="2" strokeLinecap="round" />
          <path d="M32 21V12M23 12h18" stroke={strokeGold} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="34" r="4" stroke={strokeGold} strokeWidth="1.75" />
        </svg>
      );
    case 'membrane':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="14" y="18" width="36" height="28" rx="4" stroke={strokeCyan} strokeWidth="2" />
          <path d="M22 18v28M30 18v28M38 18v28" stroke={strokeGold} strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M8 32h6M50 32h6" stroke={strokeCyan} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'smps':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="14" y="16" width="36" height="30" rx="5" stroke={strokeCyan} strokeWidth="2" />
          <path d="M25 10v6M39 10v6" stroke={strokeGold} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M34 24l-5 8h6l-4 8" stroke={strokeGold} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'sediment':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="21" y="10" width="22" height="44" rx="3" stroke={strokeCyan} strokeWidth="2" />
          <path d="M21 20h22M21 30h22M21 40h22" stroke={strokeGold} strokeWidth="1.5" strokeOpacity="0.8" />
          <line x1="32" y1="10" x2="32" y2="54" stroke={strokeCyan} strokeWidth="1.5" strokeOpacity="0.5" />
        </svg>
      );
    case 'mineral':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="20" y="12" width="24" height="40" rx="12" stroke={strokeCyan} strokeWidth="2" />
          <circle cx="28" cy="26" r="2.5" fill={strokeGold} />
          <circle cx="36" cy="31" r="2" fill={strokeCyan} />
          <circle cx="29" cy="38" r="2" fill={strokeCyan} />
          <circle cx="35" cy="42" r="2.5" fill={strokeGold} />
        </svg>
      );
    case 'pump':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="20" width="28" height="24" rx="6" stroke={strokeCyan} strokeWidth="2" />
          <circle cx="46" cy="32" r="8" stroke={strokeGold} strokeWidth="2" />
          <path d="M18 48h28M22 20v-6M30 20v-6" stroke={strokeCyan} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'solenoid':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="21" y="14" width="22" height="18" rx="3" stroke={strokeGold} strokeWidth="2" />
          <path d="M12 42h40M32 32v10" stroke={strokeCyan} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="42" r="6" stroke={strokeCyan} strokeWidth="2" fill="#06111F" />
        </svg>
      );
    case 'carbon':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <polygon points="32,12 48,22 48,42 32,52 16,42 16,22" stroke={strokeCyan} strokeWidth="2" />
          <polygon points="32,21 40,26 40,38 32,43 24,38 24,26" stroke={strokeGold} strokeWidth="1.5" />
        </svg>
      );
    case 'iron':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="18" stroke={strokeCyan} strokeWidth="2" />
          <path d="M22 26l6-4 8 6 6-4" stroke={strokeGold} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20 38h24M24 44h16" stroke={strokeCyan} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'mno2':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 12L49 28L41 49H23L15 28L32 12Z" stroke={strokeCyan} strokeWidth="2" />
          <circle cx="32" cy="31" r="6" stroke={strokeGold} strokeWidth="2" />
        </svg>
      );
    case 'purifier':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="17" y="10" width="30" height="44" rx="5" stroke={strokeCyan} strokeWidth="2" />
          <path d="M24 22h16" stroke={strokeGold} strokeWidth="2" strokeLinecap="round" />
          <path d="M32 29c0 0-5 5.5-5 9a5 5 0 0 0 10 0c0-3.5-5-9-5-9Z" stroke={strokeCyan} strokeWidth="1.8" />
        </svg>
      );
  }
};

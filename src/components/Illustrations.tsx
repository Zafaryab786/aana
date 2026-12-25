import React from 'react';
import type { IllustrationKey } from '../types/financial';

interface IllustrationProps {
  kind: IllustrationKey;
  className?: string;
}

export const FactIllustration: React.FC<IllustrationProps> = ({ kind, className = 'w-14 h-14' }) => {
  switch (kind) {
    case 'coins':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <ellipse cx="34" cy="58" rx="22" ry="8" fill="#D4F85A" stroke="#191919" strokeWidth="2.5" />
          <path d="M12 48v10c0 4.4 9.8 8 22 8s22-3.6 22-8V48" fill="#D4F85A" stroke="#191919" strokeWidth="2.5" />
          <ellipse cx="34" cy="48" rx="22" ry="8" fill="#F8F7F2" stroke="#191919" strokeWidth="2.5" />
          <path d="M12 38v10c0 4.4 9.8 8 22 8s22-3.6 22-8V38" fill="#D4F85A" stroke="#191919" strokeWidth="2.5" />
          <ellipse cx="34" cy="38" rx="22" ry="8" fill="#F8F7F2" stroke="#191919" strokeWidth="2.5" />
          <circle cx="56" cy="26" r="14" fill="#FFB99A" stroke="#191919" strokeWidth="2.5" />
          <path d="M52 21h8M52 26h7M54 21v11" stroke="#191919" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'chai':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M24 22c0-4 4-6 4-10M38 22c0-4 4-6 4-10M52 22c0-4 4-6 4-10" stroke="#191919" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M18 30h38v22c0 10-8 16-19 16s-19-6-19-16V30Z" fill="#FFB99A" stroke="#191919" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M56 35h6c4.5 0 8 3.5 8 8s-3.5 8-8 8h-6" stroke="#191919" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M14 68h46" stroke="#191919" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="37" cy="46" r="6" fill="#F8F7F2" stroke="#191919" strokeWidth="2" />
        </svg>
      );
    case 'compound':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="10" y="12" width="60" height="56" rx="10" fill="#F8F7F2" stroke="#191919" strokeWidth="2.5" />
          <path d="M18 56c12-1 22-5 30-14 6-7 10-15 12-22" stroke="#191919" strokeWidth="3" strokeLinecap="round" />
          <path d="M52 20h8v8" stroke="#191919" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="55" r="4" fill="#C4B5FD" stroke="#191919" strokeWidth="2" />
          <circle cx="42" cy="46" r="4" fill="#D4F85A" stroke="#191919" strokeWidth="2" />
          <circle cx="58" cy="24" r="5" fill="#C4B5FD" stroke="#191919" strokeWidth="2" />
        </svg>
      );
    case 'clock':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <circle cx="40" cy="42" r="26" fill="#BAE6FD" stroke="#191919" strokeWidth="2.5" />
          <circle cx="40" cy="42" r="20" fill="#F8F7F2" stroke="#191919" strokeWidth="2" />
          <path d="M40 28v14l10 6" stroke="#191919" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 10h16M40 10v6" stroke="#191919" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="40" cy="42" r="3" fill="#191919" />
        </svg>
      );
    case 'scale':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M40 16v48M26 64h28M16 26l48-6" stroke="#191919" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M16 26l-8 20h16l-8-20Z" fill="#D4F85A" stroke="#191919" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M64 20l-8 20h16l-8-20Z" fill="#C4B5FD" stroke="#191919" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="40" cy="23" r="4" fill="#FFB99A" stroke="#191919" strokeWidth="2.2" />
        </svg>
      );
    case 'brain':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M40 18c-11 0-20 8-20 19 0 6 3 11 7 15v10h26V52c4-4 7-9 7-15 0-11-9-19-20-19Z" fill="#C4B5FD" stroke="#191919" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M32 62h16M35 68h10" stroke="#191919" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M33 34c2-4 12-4 14 0 2 4-7 6-7 11" stroke="#191919" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="40" cy="51" r="2" fill="#191919" />
        </svg>
      );
    case 'myth':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="16" width="38" height="34" rx="8" fill="#FFB99A" stroke="#191919" strokeWidth="2.5" />
          <path d="M24 26l14 14M38 26L24 40" stroke="#191919" strokeWidth="3" strokeLinecap="round" />
          <rect x="30" y="34" width="38" height="32" rx="8" fill="#D4F85A" stroke="#191919" strokeWidth="2.5" />
          <path d="M40 50l6 6 12-12" stroke="#191919" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'vault':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="14" y="16" width="52" height="48" rx="10" fill="#BAE6FD" stroke="#191919" strokeWidth="2.5" />
          <rect x="22" y="24" width="36" height="32" rx="5" fill="#F8F7F2" stroke="#191919" strokeWidth="2.2" />
          <circle cx="40" cy="40" r="9" fill="#D4F85A" stroke="#191919" strokeWidth="2.2" />
          <path d="M40 35v10M35 40h10" stroke="#191919" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'history':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <circle cx="40" cy="40" r="26" fill="#F8F7F2" stroke="#191919" strokeWidth="2.5" />
          <circle cx="40" cy="40" r="20" fill="#D4F85A" stroke="#191919" strokeWidth="2" strokeDasharray="5 4" />
          <text x="40" y="46" textAnchor="middle" fill="#191919" fontSize="20" fontWeight="700" fontFamily="Space Grotesk, sans-serif">16</text>
        </svg>
      );
    case 'pakistan':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="14" y="18" width="52" height="44" rx="10" fill="#D4F85A" stroke="#191919" strokeWidth="2.5" />
          <path d="M44 28a12 12 0 1 0 0 24 9.5 9.5 0 1 1 0-24Z" fill="#191919" />
          <path d="M51 34l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6L51 34Z" fill="#191919" />
        </svg>
      );
    case 'globe':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <circle cx="40" cy="40" r="25" fill="#BAE6FD" stroke="#191919" strokeWidth="2.5" />
          <ellipse cx="40" cy="40" rx="11" ry="25" stroke="#191919" strokeWidth="2.2" />
          <path d="M16 40h48M19 28h42M19 52h42" stroke="#191919" strokeWidth="2.2" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M40 12L16 22v18c0 15 10 24 24 28 14-4 24-13 24-28V22L40 12Z" fill="#FFB99A" stroke="#191919" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M40 27v14" stroke="#191919" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="40" cy="49" r="2.5" fill="#191919" />
        </svg>
      );
    case 'inflation':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="14" y="20" width="52" height="40" rx="8" fill="#FFB99A" stroke="#191919" strokeWidth="2.5" />
          <path d="M22 30l12 10 10-6 14 14" stroke="#191919" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M49 48h9v-9" stroke="#191919" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'risk':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M40 14L12 62h56L40 14Z" fill="#FFB99A" stroke="#191919" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M40 31v15" stroke="#191919" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="40" cy="53" r="2.5" fill="#191919" />
        </svg>
      );
  }
};

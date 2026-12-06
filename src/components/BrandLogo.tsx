import { useId } from 'react';

interface BrandLogoProps {
  className?: string;
  size?: number;
}

/**
 * Custom geometric scholarly emblem for Sem3 ExamPrep Studio.
 * Combines a deep forest crest, open monograph pages forming an upward chevron,
 * three architectural pillars representing Semester III, and an apex insight diamond.
 */
export function BrandLogo({ className = '', size = 32 }: BrandLogoProps) {
  const uid = useId().replace(/:/g, '');
  const crestId = `sem3-crest-${uid}`;
  const accentId = `sem3-accent-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={crestId} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#146C43" />
          <stop offset="55%" stopColor="#0F5132" />
          <stop offset="100%" stopColor="#082E1C" />
        </linearGradient>
        <linearGradient id={accentId} x1="32" y1="11" x2="32" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A7F3D0" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>

      {/* Outer Crest Squircle */}
      <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${crestId})`} />
      {/* Subtle Inner Editorial Hairline Frame */}
      <rect
        x="6"
        y="6"
        width="52"
        height="52"
        rx="11.5"
        stroke="#A7F3D0"
        strokeOpacity="0.24"
        strokeWidth="1.25"
      />

      {/* Apex Insight Diamond (Knowledge Spark) */}
      <path d="M32 12L36.2 16.6L32 21.2L27.8 16.6L32 12Z" fill={`url(#${accentId})`} />

      {/* Three Precision Vertical Pillars (Roman Numeral III / Sem 3 Bus Lines) */}
      <rect x="22" y="22.5" width="3.2" height="10.5" rx="1.6" fill="#D1FAE5" fillOpacity="0.92" />
      <rect x="30.4" y="24" width="3.2" height="11" rx="1.6" fill="#6EE7B7" />
      <rect x="38.8" y="22.5" width="3.2" height="10.5" rx="1.6" fill="#D1FAE5" fillOpacity="0.92" />

      {/* Open Monograph Book Pages (Left & Right Folios) */}
      <path
        d="M14.5 29.5C14.5 28.1193 15.6193 27 17 27H23.2C26.9 27 29.9 29.1 31.3 32.3V48.5C29.4 46.1 26.5 44.7 23.1 44.7H17C15.6193 44.7 14.5 43.5807 14.5 42.2V29.5Z"
        fill="#FFFFFF"
        fillOpacity="0.96"
      />
      <path
        d="M49.5 29.5C49.5 28.1193 48.3807 27 47 27H40.8C37.1 27 34.1 29.1 32.7 32.3V48.5C34.6 46.1 37.5 44.7 40.9 44.7H47C48.3807 44.7 49.5 43.5807 49.5 42.2V29.5Z"
        fill="#DCFCE7"
        fillOpacity="0.92"
      />

      {/* Crisp Spine Accent & Page Ruled Lines */}
      <path d="M18.5 33.5H26.5M18.5 38.2H25" stroke="#0F5132" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M37.5 33.5H45.5M39 38.2H45.5" stroke="#0F5132" strokeWidth="2.1" strokeLinecap="round" />

      {/* Bottom Mastery Base Rule */}
      <path
        d="M21 51.5H43"
        stroke="#6EE7B7"
        strokeOpacity="0.7"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

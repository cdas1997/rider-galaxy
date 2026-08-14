import { customLogoUrl } from '../lib/brand';
import { shopConfig } from '../config';

type LogoProps = { size?: number };

/**
 * Shows the real logo when one is dropped into src/assets/brand/,
 * otherwise a built-in helmet-in-orbit mark.
 */
export function Logo({ size = 40 }: LogoProps) {
  if (customLogoUrl !== null) {
    return (
      <img
        className="logo-img"
        src={customLogoUrl}
        alt={`${shopConfig.name} logo`}
        width={size}
        height={size}
      />
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${shopConfig.name} logo`}>
      <defs>
        <linearGradient id="rg-shell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff9a4d" />
          <stop offset="1" stopColor="#ff5f1f" />
        </linearGradient>
      </defs>
      <ellipse
        cx="32" cy="34" rx="29" ry="11.5"
        fill="none" stroke="#8b7cf7" strokeWidth="2.5" opacity="0.9"
        transform="rotate(-18 32 34)"
      />
      <path
        fill="url(#rg-shell)"
        d="M33 9C21 9 12 18.2 12 29.8v5.4C12 40.6 16.4 45 21.8 45h21.4C49.7 45 55 39.7 55 33.2 55 19.8 45.2 9 33 9z"
      />
      <path
        fill="#0a0e1a"
        d="M27 21.5h20.2c1.9 0 3.3 1.6 3.3 3.6 0 4.9-4 8.9-8.9 8.9h-7.1c-4.1 0-7.5-5.5-7.5-12.5z"
      />
      <circle cx="55.5" cy="12.5" r="2.2" fill="#ffd166" />
      <circle cx="8.5" cy="19" r="1.5" fill="#ffd166" />
      <circle cx="48" cy="55" r="1.6" fill="#ffd166" />
    </svg>
  );
}

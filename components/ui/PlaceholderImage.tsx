import { cn } from '@/lib/utils';

/**
 * PlaceholderImage
 * ------------------------------------------------------------------
 * A consistent, editorial-styled stand-in for real product/campaign
 * photography. Renders as inline SVG (no network request, so it never
 * costs a layout shift or a blocking image fetch) and is intentionally
 * abstract — it never pretends to be an actual ELVIC garment photo.
 *
 * To go live: swap this component's usage for `next/image` pointed at
 * real photography, keeping the same `label`/`alt` props for continuity.
 */

const TONES: Record<number, [string, string]> = {
  1: ['#efeae2', '#ded5c6'],
  2: ['#e3dcd0', '#c9c0b1'],
  3: ['#d8cfc0', '#b7ab97'],
  4: ['#c9c0b1', '#8c867c'],
  5: ['#8c867c', '#3a3733'],
  6: ['#a3462f', '#3a3733'],
  7: ['#3a3733', '#0a0a0a'],
  8: ['#0a0a0a', '#3a3733'],
};

interface PlaceholderImageProps {
  tone?: number;
  label?: string;
  eyebrow?: string;
  className?: string;
  monogram?: boolean;
}

export default function PlaceholderImage({
  tone = 1,
  label,
  eyebrow,
  className,
  monogram = true,
}: PlaceholderImageProps) {
  const [from, to] = TONES[((tone - 1) % 8) + 1] ?? TONES[1];
  const isDark = tone >= 5;
  const textColor = isDark ? '#f6f3ee' : '#111110';
  const gradientId = `grad-${tone}`;
  const patternId = `pattern-${tone}`;

  return (
    <svg
      viewBox="0 0 600 800"
      preserveAspectRatio="xMidYMid slice"
      className={cn('h-full w-full', className)}
      role="img"
      aria-label={label ? `${label} — placeholder image` : 'Placeholder image'}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
        <pattern id={patternId} width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="40" stroke={textColor} strokeOpacity="0.05" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="600" height="800" fill={`url(#${gradientId})`} />
      <rect width="600" height="800" fill={`url(#${patternId})`} />
      {monogram && (
        <text
          x="300"
          y="430"
          textAnchor="middle"
          fontFamily="var(--font-display), serif"
          fontSize="180"
          fill={textColor}
          fillOpacity="0.16"
        >
          E
        </text>
      )}
      {eyebrow && (
        <text
          x="300"
          y="730"
          textAnchor="middle"
          fontFamily="var(--font-sans), sans-serif"
          fontSize="13"
          letterSpacing="4"
          fill={textColor}
          fillOpacity="0.55"
        >
          {eyebrow.toUpperCase()}
        </text>
      )}
      {label && (
        <text
          x="300"
          y="756"
          textAnchor="middle"
          fontFamily="var(--font-sans), sans-serif"
          fontSize="15"
          fill={textColor}
          fillOpacity="0.75"
        >
          {label}
        </text>
      )}
    </svg>
  );
}

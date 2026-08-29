import Image from 'next/image';
import PlaceholderImage from '@/components/ui/PlaceholderImage';
import { cn } from '@/lib/utils';

/**
 * Renders a real photo when a URL is supplied, otherwise falls back to the
 * editorial SVG placeholder. This is the one place that decides "real photo
 * vs. placeholder" — every product/brand image call site should go through
 * this instead of choosing between `next/image` and `PlaceholderImage`
 * itself, so swapping in real photography later is a data change (add a
 * URL) rather than a component change.
 */
export default function ProductImage({
  src,
  alt,
  tone,
  className,
  sizes = '(min-width: 1024px) 25vw, 50vw',
  priority = false,
  eyebrow,
  label,
  monogram,
}: {
  src?: string;
  alt: string;
  tone: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
  eyebrow?: string;
  label?: string;
  monogram?: boolean;
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn('object-cover', className)}
      />
    );
  }

  return (
    <PlaceholderImage tone={tone} eyebrow={eyebrow} label={label} monogram={monogram} className={className} />
  );
}

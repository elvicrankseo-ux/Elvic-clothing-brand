'use client';

import { useState } from 'react';
import ProductImage from '@/components/ui/ProductImage';
import { ProductImages } from '@/lib/types';
import { cn } from '@/lib/utils';

const VIEW_ORDER: { key: keyof ProductImages; label: string }[] = [
  { key: 'primary', label: 'Front' },
  { key: 'back', label: 'Back' },
  { key: 'detail', label: 'Detail' },
  { key: 'worn', label: 'Worn' },
];

// Gives each synthetic placeholder angle a distinct (but tone-family-consistent)
// look so switching views reads as a real gallery rather than a relabelled
// image. Only used as a fallback when a product has no real photography yet.
function viewTone(base: number, index: number) {
  return ((base - 1 + index) % 8) + 1;
}

interface GalleryView {
  label: string;
  src?: string;
  tone: number;
  monogram: boolean;
}

export default function ProductGallery({
  tone,
  name,
  images,
}: {
  tone: number;
  name: string;
  images?: ProductImages;
}) {
  const [active, setActive] = useState(0);

  const realViews: GalleryView[] = VIEW_ORDER.filter(({ key }) => images?.[key]).map(({ key, label }) => ({
    label,
    src: images?.[key],
    tone,
    monogram: false,
  }));

  // No real photography at all yet — fall back to today's synthetic, clearly
  // placeholder angles rather than showing one static image four times.
  // Once even one real image is supplied, only its real slots are shown —
  // never padded out with placeholders or duplicates.
  const views: GalleryView[] =
    realViews.length > 0
      ? realViews
      : VIEW_ORDER.map(({ label }, i) => ({ label, tone: viewTone(tone, i), monogram: i === 0 }));

  const current = views[Math.min(active, views.length - 1)];

  return (
    <div>
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-bone">
        <ProductImage
          src={current.src}
          tone={current.tone}
          monogram={current.monogram}
          alt={`${name} — ${current.label}`}
          label={`${name} — ${current.label}`}
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
        />
      </div>
      {views.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {views.map((view, i) => (
            <button
              key={view.label}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show ${view.label} view of ${name}`}
              aria-current={active === i}
              className={cn(
                'relative aspect-[3/4] overflow-hidden bg-bone transition-opacity',
                active === i ? 'opacity-100 ring-1 ring-ink' : 'opacity-70 hover:opacity-100'
              )}
            >
              <ProductImage src={view.src} tone={view.tone} monogram={false} alt={`${name} — ${view.label}`} sizes="12vw" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

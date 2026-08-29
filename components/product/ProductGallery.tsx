'use client';

import { useState } from 'react';
import PlaceholderImage from '@/components/ui/PlaceholderImage';
import { cn } from '@/lib/utils';

const VIEWS = ['Front', 'Back', 'Detail', 'Worn'];

// Gives each gallery angle a distinct (but tone-family-consistent) placeholder
// so switching views reads as a real gallery rather than a relabelled image.
function viewTone(base: number, index: number) {
  return ((base - 1 + index) % 8) + 1;
}

export default function ProductGallery({ tone, name }: { tone: number; name: string }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="aspect-[3/4] w-full overflow-hidden bg-bone">
        <PlaceholderImage
          tone={viewTone(tone, active)}
          label={`${name} — ${VIEWS[active]}`}
          monogram={active === 0}
        />
      </div>
      <div className="mt-3 grid grid-cols-4 gap-3">
        {VIEWS.map((view, i) => (
          <button
            key={view}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show ${view} view of ${name}`}
            aria-current={active === i}
            className={cn(
              'aspect-[3/4] overflow-hidden bg-bone transition-opacity',
              active === i ? 'opacity-100 ring-1 ring-ink' : 'opacity-70 hover:opacity-100'
            )}
          >
            <PlaceholderImage tone={viewTone(tone, i)} monogram={false} />
          </button>
        ))}
      </div>
    </div>
  );
}

import Link from 'next/link';
import { Collection } from '@/lib/types';
import PlaceholderImage from '@/components/ui/PlaceholderImage';

export default function CollectionCard({ collection }: { collection: Collection }) {
  return (
    <Link href={`/collections/${collection.slug}`} className="group block">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-bone">
        <div className="h-full w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.03]">
          <PlaceholderImage tone={collection.tone} eyebrow="Collection" label={collection.name} />
        </div>
        <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/10" />
      </div>
      <div className="mt-4">
        <h3 className="font-display text-xl text-ink">{collection.name}</h3>
        <p className="mt-1 text-sm text-stone">{collection.tagline}</p>
        <span className="link-underline mt-3 inline-block text-eyebrow text-xs font-medium text-ink">
          Explore Collection
        </span>
      </div>
    </Link>
  );
}

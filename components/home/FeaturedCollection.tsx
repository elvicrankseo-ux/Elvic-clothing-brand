import { Collection } from '@/lib/types';
import PlaceholderImage from '@/components/ui/PlaceholderImage';
import Button from '@/components/ui/Button';

export default function FeaturedCollection({ collection }: { collection: Collection }) {
  return (
    <section className="py-24 md:py-32">
      <div className="container-elvic grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-bone lg:order-2">
          <PlaceholderImage tone={collection.tone} eyebrow="Featured Collection" label={collection.name} />
        </div>

        <div className="lg:order-1">
          <p className="text-eyebrow mb-5 text-xs font-medium text-stone">Featured Collection</p>
          <h2 className="font-display text-4xl leading-[1.1] text-ink sm:text-5xl">
            {collection.name}
          </h2>
          <p className="mt-4 text-lg text-graphite">{collection.tagline}</p>
          <p className="mt-6 max-w-md text-base leading-relaxed text-graphite">
            {collection.description}
          </p>
          <Button href={`/collections/${collection.slug}`} variant="secondary" className="mt-9">
            Explore Collection
          </Button>
        </div>
      </div>
    </section>
  );
}

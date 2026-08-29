import Link from 'next/link';
import { Brand } from '@/lib/types';
import ProductImage from '@/components/ui/ProductImage';

export default function BrandCard({
  brand,
  productCount,
  size = 'md',
}: {
  brand: Brand;
  productCount: number;
  size?: 'md' | 'lg';
}) {
  return (
    <article className="group flex flex-col">
      <Link
        href={`/brands/${brand.slug}`}
        className={`relative block w-full overflow-hidden bg-bone ${
          size === 'lg' ? 'aspect-[16/10]' : 'aspect-[4/5]'
        }`}
      >
        <div className="relative h-full w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.04]">
          <ProductImage
            src={brand.cardImage}
            tone={brand.tone}
            monogram={false}
            alt={brand.name}
            sizes={size === 'lg' ? '50vw' : '(min-width: 640px) 50vw, 100vw'}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <p className="text-eyebrow text-[11px] font-medium text-ivory/70">{brand.category}</p>
          <h3 className={`mt-2 font-display text-ivory ${size === 'lg' ? 'text-4xl sm:text-5xl' : 'text-2xl'}`}>
            {brand.name}
          </h3>
        </div>
      </Link>

      <p className="mt-4 max-w-sm text-sm leading-relaxed text-graphite">{brand.description}</p>

      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="text-xs text-stone">
          {productCount > 0
            ? `${productCount} piece${productCount !== 1 ? 's' : ''} on ELVIC`
            : 'Coming soon to ELVIC'}
        </p>
        <Link href={`/brands/${brand.slug}`} className="link-underline text-eyebrow shrink-0 text-xs font-medium text-ink">
          Shop {brand.name} &rarr;
        </Link>
      </div>
    </article>
  );
}

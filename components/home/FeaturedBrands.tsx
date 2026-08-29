import Link from 'next/link';
import SectionHeading from '@/components/ui/SectionHeading';
import ProductImage from '@/components/ui/ProductImage';
import { getFeaturedBrands } from '@/lib/data/brands';

export default function FeaturedBrands() {
  const brands = getFeaturedBrands();
  if (brands.length === 0) return null;

  return (
    <section className="py-24 md:py-32">
      <div className="container-elvic">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Featured Brands"
            title="Iconic Labels, One Destination"
            description="A rotating edit of the brands defining this season on ELVIC."
          />
          <Link href="/brands" className="link-underline text-eyebrow shrink-0 text-xs font-medium text-ink">
            All Brands
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {brands.map((brand) => (
            <Link key={brand.slug} href={`/brands/${brand.slug}`} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden bg-bone">
                <div className="relative h-full w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.05]">
                  <ProductImage
                    src={brand.cardImage}
                    tone={brand.tone}
                    monogram={false}
                    alt={brand.name}
                    sizes="(min-width: 640px) 33vw, 100vw"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-eyebrow text-[11px] font-medium text-ivory/70">{brand.category}</p>
                  <h3 className="mt-2 font-display text-2xl text-ivory">{brand.name}</h3>
                  <span className="link-underline text-eyebrow mt-3 inline-block text-[11px] font-medium text-ivory/90">
                    Shop Brand &rarr;
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

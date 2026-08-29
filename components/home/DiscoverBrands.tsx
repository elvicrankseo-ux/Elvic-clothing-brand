import Link from 'next/link';
import SectionHeading from '@/components/ui/SectionHeading';
import ProductImage from '@/components/ui/ProductImage';
import { getActiveBrands } from '@/lib/data/brands';

export default function DiscoverBrands() {
  const rest = getActiveBrands().filter((b) => !b.featured);
  const [lead, ...supporting] = rest;
  if (!lead) return null;

  return (
    <section className="bg-bone py-24 md:py-32">
      <div className="container-elvic">
        <SectionHeading
          eyebrow="The Wider Edit"
          title="Discover Your Brands"
          description="Beyond the season's headline names, ELVIC's directory runs deeper — one destination for a wider range of fashion identities."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Link
            href={`/brands/${lead.slug}`}
            className="group relative col-span-1 block aspect-[4/5] overflow-hidden bg-ink lg:col-span-7 lg:aspect-auto"
          >
            <div className="absolute inset-0 h-full w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.04]">
              <ProductImage
                src={lead.heroImage}
                tone={lead.tone}
                monogram={false}
                alt={lead.name}
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8">
              <p className="text-eyebrow text-xs font-medium text-ivory/70">{lead.category}</p>
              <h3 className="mt-3 font-display text-4xl text-ivory sm:text-5xl">{lead.name}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-bone/85">{lead.tagline}</p>
              <span className="link-underline text-eyebrow mt-5 inline-block text-xs font-medium text-ivory">
                Shop {lead.name} &rarr;
              </span>
            </div>
          </Link>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5 lg:grid-cols-2">
            {supporting.slice(0, 4).map((brand) => (
              <Link key={brand.slug} href={`/brands/${brand.slug}`} className="group relative block aspect-square overflow-hidden bg-bone">
                <div className="relative h-full w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.05]">
                  <ProductImage src={brand.cardImage} tone={brand.tone} monogram={false} alt={brand.name} sizes="25vw" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h4 className="font-display text-lg text-ivory">{brand.name}</h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

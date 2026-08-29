import { Metadata } from 'next';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import BrandCard from '@/components/brand/BrandCard';
import JsonLd from '@/components/JsonLd';
import { getActiveBrands, getFeaturedBrands } from '@/lib/data/brands';
import { getProductsByBrand } from '@/lib/data/products';
import { buildMetadata, siteConfig } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Brands',
  description:
    'Discover a curated selection of fashion brands available through ELVIC — the destination, not the manufacturer.',
  path: '/brands',
});

export default function BrandsPage() {
  const activeBrands = getActiveBrands();
  const featured = getFeaturedBrands();
  const rest = activeBrands.filter((b) => !b.featured);

  const brandsJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: activeBrands.map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${siteConfig.url}/brands/${b.slug}`,
      name: b.name,
    })),
  };

  return (
    <div>
      <JsonLd data={brandsJsonLd} />
      <div className="container-elvic py-10 md:py-14">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Brands' }]} />
        <p className="text-eyebrow mt-6 text-xs font-medium text-stone">Curated, Not Endless</p>
        <h1 className="mt-4 max-w-2xl font-display text-5xl leading-[1.05] text-ink sm:text-6xl">
          The Brands
        </h1>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-graphite">
          Discover a curated selection of fashion from some of the world&rsquo;s most recognized
          and sought-after brands — brought together in one considered destination.
        </p>
        <p className="mt-4 max-w-lg text-xs leading-relaxed text-stone">
          Demo directory — the brands below are illustrative examples used to build this page.
          They do not confirm that ELVIC currently stocks, is authorized to sell, or holds any
          partnership with the brands shown.
        </p>
      </div>

      {featured.length > 0 && (
        <section id="featured" className="container-elvic scroll-mt-24 pb-20 md:pb-28">
          <p className="text-eyebrow mb-8 text-xs font-medium text-stone">Featured Brands</p>
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2">
            {featured.map((brand) => (
              <BrandCard key={brand.slug} brand={brand} productCount={getProductsByBrand(brand.slug).length} />
            ))}
          </div>
        </section>
      )}

      <section className="bg-bone py-20 md:py-28">
        <div className="container-elvic">
          <p className="text-eyebrow mb-8 text-xs font-medium text-stone">All Brands</p>
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((brand) => (
              <BrandCard key={brand.slug} brand={brand} productCount={getProductsByBrand(brand.slug).length} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

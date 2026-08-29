import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import ProductImage from '@/components/ui/ProductImage';
import Button from '@/components/ui/Button';
import ProductGrid from '@/components/product/ProductGrid';
import ShopClient from '@/components/shop/ShopClient';
import SectionHeading from '@/components/ui/SectionHeading';
import JsonLd from '@/components/JsonLd';
import { brands, getBrandBySlug } from '@/lib/data/brands';
import { getProductsByBrand } from '@/lib/data/products';
import { buildMetadata, siteConfig } from '@/lib/seo';

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const brand = getBrandBySlug(params.slug);
  if (!brand) {
    return buildMetadata({
      title: 'Brand Not Found',
      description: 'This brand could not be found.',
      path: `/brands/${params.slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: `${brand.name} | Shop ${brand.name} at ${siteConfig.shortName}`,
    description: `${brand.description} Shop the ${brand.name} edit, curated by ${siteConfig.name}.`,
    path: `/brands/${brand.slug}`,
  });
}

export default function BrandPage({ params }: { params: { slug: string } }) {
  const brand = getBrandBySlug(params.slug);
  if (!brand) notFound();

  const brandProducts = getProductsByBrand(brand.slug);
  // Prefer manually curated picks; fall back to the first few so the
  // section still has content for a brand with no `featured` products set.
  const featuredProducts = (brandProducts.some((p) => p.featured)
    ? brandProducts.filter((p) => p.featured)
    : brandProducts
  ).slice(0, 4);

  const brandJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Brand',
    name: brand.name,
    description: brand.description,
    url: `${siteConfig.url}/brands/${brand.slug}`,
  };

  return (
    <div>
      <JsonLd data={brandJsonLd} />
      <div className="container-elvic py-10 md:py-14">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Brands', href: '/brands' }, { label: brand.name }]} />
      </div>

      <section className="relative flex h-[56vh] min-h-[420px] items-end overflow-hidden bg-ink text-ivory">
        <div className="absolute inset-0">
          <ProductImage
            src={brand.heroImage}
            tone={brand.tone}
            monogram={false}
            alt={brand.name}
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-ink/40" />
        </div>
        <div className="container-elvic relative z-10 pb-14">
          <p className="text-eyebrow text-xs font-medium text-bone/70">{brand.category}</p>
          <h1 className="mt-3 max-w-2xl font-display text-5xl leading-[1.05] sm:text-6xl md:text-7xl">
            {brand.name}
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-bone/85">{brand.tagline}</p>
          {brandProducts.length > 0 && (
            <Button href="#collection" variant="invert" size="lg" className="mt-8">
              Shop {brand.name}
            </Button>
          )}
        </div>
      </section>

      {featuredProducts.length > 0 && (
        <section className="container-elvic py-20 md:py-28">
          <SectionHeading eyebrow="Featured" title={`${brand.name}, Selected`} />
          <div className="mt-10">
            <ProductGrid products={featuredProducts} showRating />
          </div>
        </section>
      )}

      <section className="bg-bone py-20 md:py-28">
        <div className="container-elvic grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-eyebrow mb-5 text-xs font-medium text-stone">The Brand</p>
            <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl">{brand.description}</h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-graphite">
            {brand.story.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
            <p className="text-xs text-stone">
              Demo brand profile — this description is illustrative copy, not confirmed or
              brand-approved content. Replace with verified information before launch.
            </p>
          </div>
        </div>
      </section>

      <section id="collection" className="container-elvic scroll-mt-24 py-20 md:py-28">
        <SectionHeading
          eyebrow="Complete Collection"
          title={`All ${brand.name}`}
          description={
            brandProducts.length > 0
              ? `Every ${brand.name} piece currently curated on ${siteConfig.shortName}.`
              : `${siteConfig.shortName} does not currently carry ${brand.name} — check back soon.`
          }
        />
        {brandProducts.length > 0 && (
          <div className="mt-10">
            <Suspense fallback={<div className="py-24 text-center text-sm text-stone">Loading catalog…</div>}>
              <ShopClient products={brandProducts} hideBrandFilter />
            </Suspense>
          </div>
        )}
      </section>
    </div>
  );
}

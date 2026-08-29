import { Metadata } from 'next';
import { Suspense } from 'react';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import SectionHeading from '@/components/ui/SectionHeading';
import ShopClient from '@/components/shop/ShopClient';
import { products } from '@/lib/data/products';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Sale',
  description: 'Considered markdowns across brands, curated by ELVIC — while sizes and stock last.',
  path: '/sale',
});

export default function SalePage() {
  const saleProducts = products.filter((p) => p.compareAtPrice);

  return (
    <div className="container-elvic py-10 md:py-14">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Sale' }]} />
      <div className="mt-6 mb-12">
        <SectionHeading
          as="h1"
          eyebrow="Considered Reductions"
          title="Sale"
          description="A curated edit of markdowns across the brands ELVIC carries — while sizes and stock last."
        />
      </div>
      <Suspense fallback={<div className="py-24 text-center text-sm text-stone">Loading catalog…</div>}>
        <ShopClient products={saleProducts} />
      </Suspense>
    </div>
  );
}

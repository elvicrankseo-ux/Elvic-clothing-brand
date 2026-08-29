import { Metadata } from 'next';
import { Suspense } from 'react';
import ShopClient from '@/components/shop/ShopClient';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import SectionHeading from '@/components/ui/SectionHeading';
import { products } from '@/lib/data/products';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Shop All',
  description:
    'Browse the full ELVIC CLOTHING catalog. Filter by category, size, colour and price across men, women, unisex and accessories.',
  path: '/shop',
});

export default function ShopPage() {
  return (
    <div className="container-elvic py-10 md:py-14">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Shop' }]} />
      <div className="mt-6 mb-12">
        <SectionHeading as="h1" eyebrow="Full Catalog" title="Shop All" />
      </div>
      <Suspense fallback={<div className="py-24 text-center text-sm text-stone">Loading catalog…</div>}>
        <ShopClient products={products} />
      </Suspense>
    </div>
  );
}

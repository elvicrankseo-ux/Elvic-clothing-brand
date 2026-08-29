import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import PlaceholderImage from '@/components/ui/PlaceholderImage';
import ShopClient from '@/components/shop/ShopClient';
import { categories, getCategoryBySlug } from '@/lib/data/categories';
import { getProductsByCategory } from '@/lib/data/products';
import { buildMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const category = getCategoryBySlug(params.slug);
  if (!category) {
    return buildMetadata({ title: 'Category Not Found', description: 'This category could not be found.', path: `/category/${params.slug}`, noIndex: true });
  }
  return buildMetadata({
    title: category.name,
    description: category.description,
    path: `/category/${category.slug}`,
  });
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = getCategoryBySlug(params.slug);
  if (!category) notFound();
  const categoryProducts = getProductsByCategory(category.slug);

  return (
    <div>
      <div className="container-elvic py-10 md:py-14">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Shop', href: '/shop' }, { label: category.name }]} />
      </div>

      <section className="relative flex h-[46vh] min-h-[340px] items-end overflow-hidden bg-ink text-ivory">
        <div className="absolute inset-0">
          <PlaceholderImage tone={category.tone} monogram={false} />
          <div className="absolute inset-0 bg-ink/40" />
        </div>
        <div className="container-elvic relative z-10 pb-12">
          <p className="text-eyebrow text-xs font-medium text-bone/70">Category</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">{category.name}</h1>
          <p className="mt-3 max-w-md text-base text-bone/85">{category.description}</p>
        </div>
      </section>

      <div className="container-elvic py-16 md:py-20">
        <Suspense fallback={<div className="py-24 text-center text-sm text-stone">Loading catalog…</div>}>
          <ShopClient products={categoryProducts} hideCategoryFilter />
        </Suspense>
      </div>
    </div>
  );
}

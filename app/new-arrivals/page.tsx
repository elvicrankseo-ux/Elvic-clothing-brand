import { Metadata } from 'next';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import SectionHeading from '@/components/ui/SectionHeading';
import ProductGrid from '@/components/product/ProductGrid';
import { getNewArrivals } from '@/lib/data/products';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'New Arrivals',
  description: 'Shop the latest ELVIC CLOTHING releases — new pieces added in small, considered drops.',
  path: '/new-arrivals',
});

export default function NewArrivalsPage() {
  const newArrivals = getNewArrivals();

  return (
    <div className="container-elvic py-10 md:py-14">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'New Arrivals' }]} />
      <div className="mt-6 mb-12">
        <SectionHeading
          as="h1"
          eyebrow="Just In"
          title="New Arrivals"
          description="The latest pieces added to ELVIC, across every brand we carry."
        />
      </div>
      <ProductGrid products={newArrivals} showRating />
    </div>
  );
}

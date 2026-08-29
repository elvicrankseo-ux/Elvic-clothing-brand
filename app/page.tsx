import { Metadata } from 'next';
import Link from 'next/link';
import Hero from '@/components/home/Hero';
import BrandStatement from '@/components/home/BrandStatement';
import FeaturedBrands from '@/components/home/FeaturedBrands';
import FeaturedCollection from '@/components/home/FeaturedCollection';
import CategoryCards from '@/components/home/CategoryCards';
import DiscoverBrands from '@/components/home/DiscoverBrands';
import CampaignSection from '@/components/home/CampaignSection';
import LookbookPreview from '@/components/home/LookbookPreview';
import BrandStory from '@/components/home/BrandStory';
import TrustSection from '@/components/TrustSection';
import SocialProof from '@/components/home/SocialProof';
import Newsletter from '@/components/Newsletter';
import SectionHeading from '@/components/ui/SectionHeading';
import ProductGrid from '@/components/product/ProductGrid';
import { getNewArrivals, getBestSellers } from '@/lib/data/products';
import { getCollectionBySlug } from '@/lib/data/collections';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Elvic Clothing | Wear Your Identity',
  description:
    'ELVIC CLOTHING is a premium multi-brand fashion destination. Shop new arrivals and curated collections from a considered selection of fashion brands, all in one place.',
  path: '/',
});

export default function HomePage() {
  const newArrivals = getNewArrivals().slice(0, 8);
  const bestSellers = getBestSellers().slice(0, 8);
  const featuredCollection = getCollectionBySlug('signature-tailoring')!;

  return (
    <>
      <Hero />

      <section className="py-24 md:py-32">
        <div className="container-elvic">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Just In"
              title="New Arrivals"
              description="The latest pieces added to ELVIC — sourced in small, considered drops across brands."
            />
            <Link href="/new-arrivals" className="link-underline text-eyebrow shrink-0 text-xs font-medium text-ink">
              View All
            </Link>
          </div>
          <div className="mt-12">
            <ProductGrid products={newArrivals} />
          </div>
        </div>
      </section>

      <BrandStatement />

      <FeaturedBrands />

      <FeaturedCollection collection={featuredCollection} />

      <CategoryCards />

      <section className="bg-bone py-24 md:py-32">
        <div className="container-elvic">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Most Loved"
              title="Best Sellers"
              description="The pieces the Elvic community keeps coming back for."
            />
            <Link href="/shop?sort=best-selling" className="link-underline text-eyebrow shrink-0 text-xs font-medium text-ink">
              View All
            </Link>
          </div>
          <div className="mt-12">
            <ProductGrid products={bestSellers} showRating />
          </div>
        </div>
      </section>

      <DiscoverBrands />

      <CampaignSection />

      <LookbookPreview />

      <BrandStory />

      <TrustSection />

      <SocialProof />

      <section className="py-24 md:py-32">
        <div className="container-elvic">
          <Newsletter />
        </div>
      </section>
    </>
  );
}

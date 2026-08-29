import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductBySlug, getRelatedProducts, products } from '@/lib/data/products';
import { buildMetadata, siteConfig } from '@/lib/seo';
import { ProductAvailability } from '@/lib/types';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import ProductDetailClient from '@/components/product/ProductDetailClient';
import JsonLd from '@/components/JsonLd';

// Maps our internal availability state to schema.org's Offer.availability.
// 'demo' deliberately maps to `undefined` (the property is simply omitted)
// rather than to InStock — we have no real inventory backing it, and
// claiming otherwise in structured data is exactly the false-availability
// issue flagged in the launch audit. Only set a real state here once real
// stock data exists.
const AVAILABILITY_SCHEMA: Record<ProductAvailability, string | undefined> = {
  demo: undefined,
  in_stock: 'https://schema.org/InStock',
  low_stock: 'https://schema.org/LimitedAvailability',
  out_of_stock: 'https://schema.org/OutOfStock',
};

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return buildMetadata({ title: 'Product Not Found', description: 'This product could not be found.', path: `/product/${params.slug}`, noIndex: true });

  return buildMetadata({
    title: `${product.brandName} ${product.name}`,
    description: product.shortDescription,
    path: `/product/${product.slug}`,
    image: product.images?.primary,
  });
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription,
    // Never invent a SKU: falls back to the internal id only for a stable
    // identifier, not a claim that it's a real SKU.
    sku: product.sku ?? product.id,
    category: product.category,
    url: `${siteConfig.url}/product/${product.slug}`,
    ...(product.images?.primary && { image: product.images.primary }),
    // The product's actual brand — ELVIC is the retailer/seller (see `offers`
    // and the Organization JSON-LD in the root layout), not the manufacturer.
    brand: { '@type': 'Brand', name: product.brandName },
    offers: {
      '@type': 'Offer',
      priceCurrency: product.currency,
      price: product.price,
      url: `${siteConfig.url}/product/${product.slug}`,
      seller: { '@type': 'Organization', name: siteConfig.name },
      ...(AVAILABILITY_SCHEMA[product.availability] && {
        availability: AVAILABILITY_SCHEMA[product.availability],
      }),
    },
    // Intentionally NOT emitting `aggregateRating`/`review` structured data:
    // product.rating/reviews are demo placeholder content (see reviews UI,
    // which is labeled as such), and Google's structured-data guidelines
    // prohibit review markup that isn't from genuine, verified reviews.
    // Re-add this once real, verified customer reviews exist.
  };

  return (
    <div className="container-elvic py-10 md:py-14">
      <JsonLd data={productJsonLd} />
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Brands', href: '/brands' },
          { label: product.brandName, href: `/brands/${product.brand}` },
          { label: product.name },
        ]}
      />
      <div className="mt-6">
        <ProductDetailClient product={product} related={related} />
      </div>
    </div>
  );
}

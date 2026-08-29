'use client';

import { useWishlist } from '@/lib/context/WishlistContext';
import { products } from '@/lib/data/products';
import ProductGrid from '@/components/product/ProductGrid';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import Button from '@/components/ui/Button';

export default function WishlistPage() {
  const { ids } = useWishlist();
  const wishlistProducts = products.filter((p) => ids.includes(p.id));

  return (
    <div className="container-elvic py-10 md:py-14">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Wishlist' }]} />
      <h1 className="mt-6 font-display text-4xl text-ink sm:text-5xl">Wishlist</h1>

      {wishlistProducts.length === 0 ? (
        <div className="mt-16 flex flex-col items-center gap-6 py-16 text-center">
          <p className="text-lg text-graphite">You haven&rsquo;t saved anything yet.</p>
          <Button href="/shop">Shop Collection</Button>
        </div>
      ) : (
        <div className="mt-12">
          <ProductGrid products={wishlistProducts} showRating />
        </div>
      )}
    </div>
  );
}

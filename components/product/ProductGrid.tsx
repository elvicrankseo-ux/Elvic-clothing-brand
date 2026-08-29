import { Product } from '@/lib/types';
import ProductCard from '@/components/product/ProductCard';

export default function ProductGrid({
  products,
  showRating = false,
}: {
  products: Product[];
  showRating?: boolean;
}) {
  if (products.length === 0) {
    return (
      <div className="border border-line py-24 text-center">
        <p className="font-display text-xl text-ink">No products found</p>
        <p className="mt-2 text-sm text-stone">Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 md:gap-x-8 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} showRating={showRating} />
      ))}
    </div>
  );
}

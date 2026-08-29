'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Product } from '@/lib/types';
import { formatPrice, cn } from '@/lib/utils';
import { useCart } from '@/lib/context/CartContext';
import ProductImage from '@/components/ui/ProductImage';
import WishlistButton from '@/components/product/WishlistButton';
import StarRating from '@/components/ui/StarRating';

export default function ProductCard({
  product,
  showRating = false,
}: {
  product: Product;
  showRating?: boolean;
}) {
  const { addItem } = useCart();
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const soldOut = product.availability === 'out_of_stock';

  return (
    <div className="group relative flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-bone">
        <Link
          href={`/product/${product.slug}`}
          className="relative block h-full w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
        >
          {/* Primary image, fades out on hover to reveal the secondary angle. */}
          <ProductImage
            src={product.images?.primary}
            tone={product.tone}
            label={`${product.brandName} ${product.name}`}
            eyebrow={product.brandName}
            alt={`${product.brandName} ${product.name}`}
            className="transition-opacity duration-500 ease-editorial group-hover:opacity-0"
          />
          <ProductImage
            src={product.images?.back}
            tone={(product.tone % 8) + 1}
            monogram={false}
            eyebrow={product.brandName}
            label={`${product.brandName} ${product.name} — alternate view`}
            alt={`${product.brandName} ${product.name} — alternate view`}
            className="absolute inset-0 opacity-0 transition-opacity duration-500 ease-editorial group-hover:opacity-100"
          />
        </Link>

        <div className="absolute right-3 top-3">
          <WishlistButton
            productId={product.id}
            productName={`${product.brandName} ${product.name}`}
            size="sm"
          />
        </div>

        {(product.isNew || product.compareAtPrice || soldOut) && (
          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {soldOut && (
              <span className="bg-stone px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest2 text-ivory">
                Sold Out
              </span>
            )}
            {!soldOut && product.isNew && (
              <span className="bg-ink px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest2 text-ivory">
                New
              </span>
            )}
            {!soldOut && product.compareAtPrice && (
              <span className="bg-rust px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest2 text-ivory">
                Sale
              </span>
            )}
          </div>
        )}

        {/* Quick add */}
        {!soldOut && (
          <div
            className={cn(
              'absolute inset-x-0 bottom-0 bg-ivory/95 backdrop-blur-sm transition-all duration-300 ease-editorial',
              'translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100',
              quickAddOpen && 'translate-y-0 opacity-100'
            )}
          >
            {!quickAddOpen ? (
              <button
                type="button"
                onClick={() => setQuickAddOpen(true)}
                className="text-eyebrow flex w-full items-center justify-center py-3 text-xs font-medium text-ink hover:bg-ink hover:text-ivory transition-colors"
              >
                Quick Add
              </button>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-1.5 p-2.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      addItem(product, size, product.colors[0]?.name ?? '', 1);
                      setQuickAddOpen(false);
                    }}
                    className="min-w-[2.5rem] border border-line px-2 py-1.5 text-xs text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
                  >
                    {size}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <Link
          href={`/brands/${product.brand}`}
          className="link-underline text-eyebrow w-fit text-[11px] font-medium text-stone hover:text-ink"
        >
          {product.brandName}
        </Link>
        <Link href={`/product/${product.slug}`} className="link-underline mt-1 w-fit">
          <h3 className="font-display text-base text-ink">{product.name}</h3>
        </Link>
        <p className="mt-1 text-xs text-stone">
          {product.colors.length} colour{product.colors.length !== 1 ? 's' : ''}
        </p>
        {showRating && product.reviewCount > 0 && (
          <StarRating rating={product.rating} reviewCount={product.reviewCount} className="mt-1.5" />
        )}
        <div className="mt-2 flex items-center gap-2">
          <span className="text-sm text-ink">{formatPrice(product.price, product.currency)}</span>
          {product.compareAtPrice && (
            <span className="text-sm text-stone line-through">
              {formatPrice(product.compareAtPrice, product.currency)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

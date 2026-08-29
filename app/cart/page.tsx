'use client';

import Link from 'next/link';
import { useCart } from '@/lib/context/CartContext';
import { formatPrice } from '@/lib/utils';
import ProductImage from '@/components/ui/ProductImage';
import Button from '@/components/ui/Button';
import Breadcrumbs from '@/components/ui/Breadcrumbs';

const FREE_SHIPPING_THRESHOLD = 150;
const FLAT_SHIPPING = 8;

export default function CartPage() {
  const { lines, updateQuantity, removeItem, subtotal } = useCart();
  const shipping = lines.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
  const total = subtotal + shipping;
  const currency = lines[0]?.currency;

  return (
    <div className="container-elvic py-10 md:py-14">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Shopping Bag' }]} />
      <h1 className="mt-6 font-display text-4xl text-ink">Shopping Bag</h1>

      {lines.length === 0 ? (
        <div className="mt-16 flex flex-col items-center gap-3 py-16 text-center">
          <p className="font-display text-2xl text-ink">Your bag is empty</p>
          <p className="max-w-sm text-sm leading-relaxed text-graphite">
            Discover something worth wearing.
          </p>
          <Button href="/new-arrivals" className="mt-2">
            Shop New Arrivals
          </Button>
        </div>
      ) : (
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_360px]">
          <ul className="divide-y divide-line border-y border-line">
            {lines.map((line) => {
              const key = `${line.productId}-${line.size}-${line.color}`;
              return (
                <li key={key} className="flex gap-5 py-6">
                  <Link href={`/product/${line.slug}`} className="relative h-32 w-24 shrink-0 overflow-hidden bg-bone sm:h-40 sm:w-32">
                    <ProductImage
                      src={line.image}
                      tone={line.tone}
                      alt={`${line.brandName} ${line.name}`}
                      label={`${line.brandName} ${line.name}`}
                      sizes="128px"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link href={`/product/${line.slug}`} className="link-underline">
                          <p className="text-eyebrow text-[11px] font-medium text-stone">{line.brandName}</p>
                          <p className="font-display text-lg text-ink">{line.name}</p>
                        </Link>
                        <p className="mt-1 text-sm text-stone">
                          {line.color} / {line.size}
                        </p>
                      </div>
                      <p className="text-sm text-ink">{formatPrice(line.price, line.currency)}</p>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-4">
                      <div className="flex items-center border border-line">
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.productId, line.size, line.color, line.quantity - 1)}
                          className="flex h-9 w-9 items-center justify-center text-sm"
                          aria-label={`Decrease quantity of ${line.name}`}
                        >
                          &minus;
                        </button>
                        <span className="flex h-9 w-8 items-center justify-center text-sm tabular-nums">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.productId, line.size, line.color, line.quantity + 1)}
                          className="flex h-9 w-9 items-center justify-center text-sm"
                          aria-label={`Increase quantity of ${line.name}`}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(line.productId, line.size, line.color)}
                        className="link-underline text-xs text-stone hover:text-ink"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="h-fit border border-line p-6 lg:sticky lg:top-28">
            <h2 className="font-display text-xl text-ink">Order Summary</h2>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-graphite">Subtotal</dt>
                <dd className="text-ink">{formatPrice(subtotal, currency)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-graphite">Shipping estimate</dt>
                <dd className="text-ink">{shipping === 0 ? 'Free' : formatPrice(shipping, currency)}</dd>
              </div>
              {subtotal < FREE_SHIPPING_THRESHOLD && (
                <p className="text-xs text-stone">
                  Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal, currency)} more for free shipping.
                </p>
              )}
              <div className="flex justify-between border-t border-line pt-3 text-base">
                <dt className="text-ink">Total</dt>
                <dd className="text-ink">{formatPrice(total, currency)}</dd>
              </div>
            </dl>
            <Button href="/checkout" className="mt-6 w-full">
              Checkout
            </Button>
            <p className="mt-4 text-center text-xs text-stone">Taxes calculated at checkout.</p>
          </div>
        </div>
      )}
    </div>
  );
}

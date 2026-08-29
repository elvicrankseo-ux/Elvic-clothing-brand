'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { products } from '@/lib/data/products';
import { collections } from '@/lib/data/collections';
import { categories } from '@/lib/data/categories';
import { getActiveBrands } from '@/lib/data/brands';
import { formatPrice } from '@/lib/utils';
import ProductImage from '@/components/ui/ProductImage';

const brands = getActiveBrands();

export default function SearchOverlay({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 100);
      return () => clearTimeout(t);
    }
    setQuery('');
  }, [isOpen]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { products: [], collections: [], categories: [], brands: [] };
    return {
      products: products
        .filter((p) => p.name.toLowerCase().includes(q) || p.brandName.toLowerCase().includes(q))
        .slice(0, 6),
      collections: collections.filter((c) => c.name.toLowerCase().includes(q)).slice(0, 3),
      categories: categories.filter((c) => c.name.toLowerCase().includes(q)).slice(0, 4),
      brands: brands.filter((b) => b.name.toLowerCase().includes(q)).slice(0, 4),
    };
  }, [query]);

  const hasResults =
    results.products.length + results.collections.length + results.categories.length + results.brands.length > 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label="Search"
          className="fixed inset-0 z-50 flex flex-col bg-ivory"
        >
          <div className="container-elvic flex h-16 items-center justify-between border-b border-line md:h-20">
            <p className="text-eyebrow text-xs font-medium text-stone">Search Elvic</p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="flex h-10 w-10 items-center justify-center"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div className="container-elvic border-b border-line py-6">
            <label htmlFor="site-search" className="sr-only">
              Search products, collections and categories
            </label>
            <input
              ref={inputRef}
              id="site-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, collections, categories…"
              className="w-full border-none bg-transparent font-display text-2xl text-ink outline-none placeholder:text-stone sm:text-4xl"
            />
          </div>

          <div className="container-elvic flex-1 overflow-y-auto py-8">
            {!query && (
              <p className="text-sm text-stone">
                Try &ldquo;Versace&rdquo;, &ldquo;Hoodie&rdquo;, &ldquo;Women&rdquo; or &ldquo;Tommy&rdquo;.
              </p>
            )}

            {query && !hasResults && (
              <p className="text-sm text-stone">No results for &ldquo;{query}&rdquo;. Try another term.</p>
            )}

            {results.brands.length > 0 && (
              <div className="mb-8">
                <p className="text-eyebrow mb-3 text-xs font-medium text-stone">Brands</p>
                <ul className="flex flex-wrap gap-2">
                  {results.brands.map((b) => (
                    <li key={b.slug}>
                      <Link
                        href={`/brands/${b.slug}`}
                        onClick={onClose}
                        className="border border-line px-4 py-2 text-sm text-ink hover:border-ink"
                      >
                        {b.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {results.categories.length > 0 && (
              <div className="mb-8">
                <p className="text-eyebrow mb-3 text-xs font-medium text-stone">Categories</p>
                <ul className="flex flex-wrap gap-2">
                  {results.categories.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/category/${c.slug}`}
                        onClick={onClose}
                        className="border border-line px-4 py-2 text-sm text-ink hover:border-ink"
                      >
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {results.collections.length > 0 && (
              <div className="mb-8">
                <p className="text-eyebrow mb-3 text-xs font-medium text-stone">Collections</p>
                <ul className="flex flex-wrap gap-2">
                  {results.collections.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/collections/${c.slug}`}
                        onClick={onClose}
                        className="border border-line px-4 py-2 text-sm text-ink hover:border-ink"
                      >
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {results.products.length > 0 && (
              <div>
                <p className="text-eyebrow mb-4 text-xs font-medium text-stone">Products</p>
                <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-6">
                  {results.products.map((p) => (
                    <li key={p.id}>
                      <Link href={`/product/${p.slug}`} onClick={onClose} className="group block">
                        <div className="relative aspect-[3/4] overflow-hidden bg-bone">
                          <ProductImage
                            src={p.images?.primary}
                            tone={p.tone}
                            alt={`${p.brandName} ${p.name}`}
                            label={`${p.brandName} ${p.name}`}
                            sizes="150px"
                          />
                        </div>
                        <p className="mt-2 text-xs text-stone">{p.brandName}</p>
                        <p className="text-sm text-ink">{p.name}</p>
                        <p className="text-xs text-stone">{formatPrice(p.price, p.currency)}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

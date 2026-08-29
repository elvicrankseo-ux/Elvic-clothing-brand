'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Product } from '@/lib/types';
import { categories } from '@/lib/data/categories';
import ProductGrid from '@/components/product/ProductGrid';
import { cn, formatPrice } from '@/lib/utils';

type SortKey = 'featured' | 'new' | 'price-asc' | 'price-desc' | 'best-selling';

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'new', label: 'Newest' },
  { value: 'best-selling', label: 'Best Selling' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

const PAGE_SIZE = 12;

export default function ShopClient({
  products,
  hideCategoryFilter = false,
  hideBrandFilter = false,
}: {
  products: Product[];
  /** Hide the Category filter when the page is already scoped to one category. */
  hideCategoryFilter?: boolean;
  /** Hide the Brand filter when the page is already scoped to one brand. */
  hideBrandFilter?: boolean;
}) {
  const searchParams = useSearchParams();

  const allSizes = useMemo(
    () => Array.from(new Set(products.flatMap((p) => p.sizes))),
    [products]
  );
  const allColors = useMemo(
    () => Array.from(new Set(products.flatMap((p) => p.colors.map((c) => c.name)))),
    [products]
  );
  const allBrands = useMemo(
    () =>
      Array.from(new Set(products.map((p) => p.brandName))).sort((a, b) => a.localeCompare(b)),
    [products]
  );

  const [query, setQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    searchParams.get('category') ? [searchParams.get('category') as string] : []
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>(
    searchParams.get('brand') ? [searchParams.get('brand') as string] : []
  );
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(300);
  const [sort, setSort] = useState<SortKey>(
    (searchParams.get('sort') as SortKey) ?? 'featured'
  );
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [filtersOpen, setFiltersOpen] = useState(false);

  function toggle(list: string[], value: string, setList: (v: string[]) => void) {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
    setVisibleCount(PAGE_SIZE);
  }

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      if (query) {
        const q = query.toLowerCase();
        if (!p.name.toLowerCase().includes(q) && !p.brandName.toLowerCase().includes(q)) return false;
      }
      if (selectedCategories.length && !selectedCategories.includes(p.category)) return false;
      if (selectedBrands.length && !selectedBrands.includes(p.brandName)) return false;
      if (selectedSizes.length && !p.sizes.some((s) => selectedSizes.includes(s))) return false;
      if (selectedColors.length && !p.colors.some((c) => selectedColors.includes(c.name))) return false;
      if (p.price > maxPrice) return false;
      return true;
    });

    switch (sort) {
      case 'new':
        result = [...result].sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      case 'best-selling':
        result = [...result].sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
        break;
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }

    return result;
  }, [products, query, selectedCategories, selectedBrands, selectedSizes, selectedColors, maxPrice, sort]);

  const visibleProducts = filtered.slice(0, visibleCount);

  function clearAll() {
    setQuery('');
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setMaxPrice(300);
    setVisibleCount(PAGE_SIZE);
  }

  const activeFilterCount =
    selectedCategories.length +
    selectedBrands.length +
    selectedSizes.length +
    selectedColors.length +
    (maxPrice < 300 ? 1 : 0);

  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
      {/* Mobile filter toggle */}
      <div className="flex items-center justify-between lg:hidden">
        <button
          type="button"
          onClick={() => setFiltersOpen((o) => !o)}
          aria-expanded={filtersOpen}
          className="text-eyebrow flex items-center gap-2 border border-line px-4 py-2.5 text-xs font-medium text-ink"
        >
          Filter &amp; Sort {activeFilterCount > 0 && `(${activeFilterCount})`}
        </button>
        <p className="text-xs text-stone">{filtered.length} items</p>
      </div>

      <aside className={cn('lg:block', filtersOpen ? 'block' : 'hidden')}>
        <div className="space-y-8 lg:sticky lg:top-28">
          <div>
            <label htmlFor="shop-search" className="text-eyebrow mb-3 block text-xs font-medium text-stone">
              Search
            </label>
            <input
              id="shop-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Search products or brands…"
              className="h-11 w-full border border-line bg-transparent px-3 text-sm outline-none placeholder:text-stone focus-visible:border-ink"
            />
          </div>

          {!hideCategoryFilter && (
            <fieldset>
              <legend className="text-eyebrow mb-3 text-xs font-medium text-stone">Category</legend>
              <div className="space-y-2.5">
                {categories.map((c) => (
                  <label key={c.slug} className="flex cursor-pointer items-center gap-2.5 text-sm text-graphite">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(c.slug)}
                      onChange={() => toggle(selectedCategories, c.slug, setSelectedCategories)}
                      className="h-4 w-4 accent-ink"
                    />
                    {c.name}
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {!hideBrandFilter && allBrands.length > 0 && (
            <fieldset>
              <legend className="text-eyebrow mb-3 text-xs font-medium text-stone">Brand</legend>
              <div className="max-h-56 space-y-2.5 overflow-y-auto pr-1">
                {allBrands.map((brand) => (
                  <label key={brand} className="flex cursor-pointer items-center gap-2.5 text-sm text-graphite">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggle(selectedBrands, brand, setSelectedBrands)}
                      className="h-4 w-4 accent-ink"
                    />
                    {brand}
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          <fieldset>
            <legend className="text-eyebrow mb-3 text-xs font-medium text-stone">Size</legend>
            <div className="flex flex-wrap gap-2">
              {allSizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => toggle(selectedSizes, size, setSelectedSizes)}
                  aria-pressed={selectedSizes.includes(size)}
                  className={cn(
                    'min-w-[2.75rem] border px-2.5 py-1.5 text-xs transition-colors',
                    selectedSizes.includes(size)
                      ? 'border-ink bg-ink text-ivory'
                      : 'border-line text-graphite hover:border-ink'
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-eyebrow mb-3 text-xs font-medium text-stone">Colour</legend>
            <div className="flex flex-wrap gap-3">
              {allColors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => toggle(selectedColors, color, setSelectedColors)}
                  aria-pressed={selectedColors.includes(color)}
                  aria-label={color}
                  title={color}
                  className={cn(
                    'h-7 w-7 rounded-full border transition-shadow',
                    selectedColors.includes(color) ? 'ring-2 ring-ink ring-offset-2' : 'border-line'
                  )}
                  style={{
                    backgroundColor:
                      { Ivory: '#f6f3ee', Black: '#0a0a0a', Stone: '#8c867c', Graphite: '#3a3733', Sand: '#ded5c6', Bone: '#efeae2' }[
                        color
                      ] ?? '#8c867c',
                  }}
                />
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-eyebrow mb-3 text-xs font-medium text-stone">
              Max Price: {formatPrice(maxPrice, products[0]?.currency)}
            </legend>
            <input
              type="range"
              min={40}
              max={300}
              step={10}
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(Number(e.target.value));
                setVisibleCount(PAGE_SIZE);
              }}
              className="w-full accent-ink"
              aria-label="Maximum price"
            />
          </fieldset>

          {activeFilterCount > 0 && (
            <button type="button" onClick={clearAll} className="link-underline text-xs text-ink">
              Clear all filters
            </button>
          )}
        </div>
      </aside>

      <div>
        <div className="mb-8 hidden items-center justify-between lg:flex">
          <p className="text-sm text-stone">{filtered.length} items</p>
          <label className="flex items-center gap-3 text-sm text-graphite">
            Sort by
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="h-10 border border-line bg-transparent px-3 text-sm outline-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mb-6 flex items-center justify-end lg:hidden">
          <label className="flex items-center gap-2 text-xs text-graphite">
            Sort
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="h-9 border border-line bg-transparent px-2 text-xs outline-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <ProductGrid products={visibleProducts} showRating />

        {visibleCount < filtered.length && (
          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              className="text-eyebrow border border-ink px-8 py-3 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-ivory"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

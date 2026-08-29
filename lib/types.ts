export type CategorySlug = 'men' | 'women' | 'unisex' | 'accessories';

export interface ProductColor {
  name: string;
  hex: string;
  /**
   * Optional: a specific product image to show when this color is selected.
   * Not currently wired into any color-swap interaction — populate it when
   * that UI is actually built. Until then it's just available data.
   */
  image?: string;
}

export interface ProductReview {
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
}

/**
 * Real product photography, one URL per angle. All optional — a product can
 * ship with anywhere from zero to four of these. When a slot is missing, the
 * UI must gracefully omit it rather than repeat another slot to fill the gap
 * (see ProductGallery / ProductImage).
 */
export interface ProductImages {
  /** Card + main product image. */
  primary?: string;
  /** Back view, shown in the gallery. */
  back?: string;
  /** Close-up/detail shot. */
  detail?: string;
  /** Lifestyle/worn shot. */
  worn?: string;
}

/**
 * Publication lifecycle, independent of stock. 'demo' is illustrative
 * catalog content (safe to show during development); 'draft' is never
 * shown on any public route (getProductBySlug and every listing helper
 * in lib/data/products.ts filter it out); 'published' is real, live
 * catalog content.
 */
export type ProductStatus = 'demo' | 'draft' | 'published';

/**
 * Real stock state. 'demo' means no real inventory data exists yet — it
 * intentionally does NOT map to schema.org's InStock in JSON-LD (see
 * app/product/[slug]/page.tsx). Never fabricate in_stock/low_stock/
 * out_of_stock for a product without real inventory backing it.
 */
export type ProductAvailability = 'demo' | 'in_stock' | 'low_stock' | 'out_of_stock';

export interface Product {
  id: string;
  slug: string;
  /**
   * Real-world SKU, once ELVIC supplies one. Optional and absent on every
   * demo product — never invent one. Falls back to `id` for JSON-LD/display
   * when not set.
   */
  sku?: string;
  name: string;
  /** Stable brand identifier — must match a `Brand.slug` in lib/data/brands.ts. */
  brand: string;
  /** Denormalized display name, kept in sync with the referenced brand's `name`. */
  brandName: string;
  category: CategorySlug;
  /** Optional finer-grained classification, e.g. "Trousers", "Hats". */
  subcategory?: string;
  collection: string;
  price: number;
  /** Pre-discount "was" price. Presence of this is what makes a product a sale item — there is no separate `sale` boolean to keep out of sync. */
  compareAtPrice?: number;
  /** ISO 4217 currency code. Every demo product is 'USD'; do not hard-code that assumption elsewhere. */
  currency: string;
  isNew: boolean;
  isBestSeller: boolean;
  /** Manual editorial pick, e.g. for a brand page's "Featured" section. */
  featured: boolean;
  colors: ProductColor[];
  sizes: string[];
  rating: number;
  reviewCount: number;
  shortDescription: string;
  description: string[];
  materials: string[];
  care: string[];
  /** Freeform merchandising/search tags. */
  tags: string[];
  tone: number;
  /** Real photography. Absent on every demo product — see ProductImages. */
  images?: ProductImages;
  status: ProductStatus;
  availability: ProductAvailability;
  reviews: ProductReview[];
}

export interface Collection {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  tone: number;
}

/**
 * A brand ELVIC's storefront can carry. ELVIC is a curated multi-brand
 * retailer, not the manufacturer of these products — this record is
 * strictly the retailer's listing/profile for the brand, not a claim
 * of partnership, authorization or distribution rights.
 */
export interface Brand {
  slug: string;
  name: string;
  /** Short editorial label, e.g. "Contemporary", "Luxury", "Sportswear". */
  category: string;
  tagline: string;
  description: string;
  /** Longer-form editorial paragraphs for the brand's dedicated page. */
  story: string[];
  tone: number;
  featured: boolean;
  /**
   * Whether this brand is currently sold on ELVIC. Inactive brands are
   * hidden from /brands, the homepage brand sections and the brand
   * roster used to build filters — but their slug keeps resolving (so
   * any product still referencing it, or an old inbound link, doesn't
   * 404) and their data isn't deleted.
   */
  active: boolean;
  /** Real brand logo URL, once supplied/licensed. Falls back to the tone-based placeholder when absent. */
  logo?: string;
  /** Real hero/banner image for the brand page. */
  heroImage?: string;
  /** Real image for brand directory/homepage cards. */
  cardImage?: string;
}

export interface CartLine {
  productId: string;
  slug: string;
  name: string;
  brandName: string;
  price: number;
  /** ISO 4217 currency code, snapshotted from the product at add-time. */
  currency: string;
  size: string;
  color: string;
  quantity: number;
  tone: number;
  /** Real primary product image, snapshotted at add-time, when available. */
  image?: string;
}

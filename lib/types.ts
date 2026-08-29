export type CategorySlug = 'men' | 'women' | 'unisex' | 'accessories';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductReview {
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  /** Stable brand identifier — must match a `Brand.slug` in lib/data/brands.ts. */
  brand: string;
  /** Denormalized display name, kept in sync with the referenced brand's `name`. */
  brandName: string;
  category: CategorySlug;
  collection: string;
  price: number;
  compareAtPrice?: number;
  isNew: boolean;
  isBestSeller: boolean;
  colors: ProductColor[];
  sizes: string[];
  rating: number;
  reviewCount: number;
  shortDescription: string;
  description: string[];
  materials: string[];
  care: string[];
  tone: number;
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
}

export interface CartLine {
  productId: string;
  slug: string;
  name: string;
  brandName: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
  tone: number;
}

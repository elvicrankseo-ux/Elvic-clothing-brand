import { Product } from '@/lib/types';

/**
 * DEMO PRODUCT DATA
 * ------------------------------------------------------------------
 * All prices, stock, ratings and reviews below are placeholder/demo
 * content for design and development purposes. Replace with real
 * catalog data (ideally sourced from a CMS or commerce platform)
 * before launch. Every entry below is `status: 'demo'` — see
 * lib/types.ts for what that means.
 *
 * Adding a real product: copy the shape of an existing entry, fill in
 * real values (leave `images` fields blank until you have real photo
 * URLs — never duplicate one photo across slots to fill gaps), set
 * `status: 'published'`, and add it to the array below. Nothing else
 * needs to change: every listing (shop, category, brand, collection,
 * sale, search, sitemap) reads from this one array.
 */

const CORE_SIZES = ['XS', 'S', 'M', 'L', 'XL'];
const NUMERIC_SIZES = ['28', '30', '32', '34', '36'];
const ONE_SIZE = ['One Size'];

// The raw catalog, including any non-public entries (currently none — all
// 14 demo products are visible). `products`, exported below, is this list
// filtered down to what's actually safe to show publicly; every helper in
// this file (and every page that imports `products` directly) reads from
// that filtered export, so a `status: 'draft'` product is automatically
// excluded from every listing, from generateStaticParams, and from
// getProductBySlug — there is no separate "public" query to remember to use.
const ALL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    slug: 'calvin-klein-essential-tee',
    name: 'Essential Tee',
    brand: 'calvin-klein',
    brandName: 'Calvin Klein',
    category: 'unisex',
    subcategory: 'T-Shirts',
    collection: 'the-essentials',
    price: 48,
    currency: 'USD',
    isNew: true,
    isBestSeller: true,
    featured: true,
    colors: [
      { name: 'Ivory', hex: '#f6f3ee' },
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'Stone', hex: '#8c867c' },
    ],
    sizes: CORE_SIZES,
    rating: 4.7,
    reviewCount: 128,
    shortDescription: 'Heavyweight cotton tee cut for a considered, boxy drape.',
    description: [
      'The Essential Tee is a starting point for a considered wardrobe — a heavyweight, garment-dyed cotton base built to anchor every outfit that follows.',
      'Cut with a dropped shoulder and a boxy body, it sits with intention rather than clinging. Designed to be worn alone or layered underneath tailoring.',
    ],
    materials: ['100% heavyweight combed cotton, 240gsm', 'Garment-dyed for tonal depth', 'Pre-shrunk construction'],
    care: ['Machine wash cold with like colors', 'Do not bleach', 'Tumble dry low', 'Warm iron if needed'],
    tags: ['essentials', 'cotton', 'unisex'],
    tone: 1,
    status: 'demo',
    availability: 'demo',
    reviews: [
      {
        author: 'Demo Reviewer',
        rating: 5,
        title: 'Exactly the weight I wanted',
        body: 'Placeholder review copy — replace with genuine customer feedback before launch. The fabric feels substantial without being stiff.',
        date: '2026-06-02',
        verified: true,
      },
      {
        author: 'Demo Reviewer',
        rating: 4,
        title: 'Great fit, runs true to size',
        body: 'Placeholder review copy — replace with genuine customer feedback before launch.',
        date: '2026-05-14',
        verified: true,
      },
    ],
  },
  {
    id: 'p2',
    slug: 'ralph-lauren-slim-poplin-shirt',
    name: 'Slim Poplin Shirt',
    brand: 'ralph-lauren',
    brandName: 'Ralph Lauren',
    category: 'men',
    subcategory: 'Shirts',
    collection: 'signature-tailoring',
    price: 128,
    currency: 'USD',
    isNew: true,
    isBestSeller: false,
    featured: true,
    colors: [
      { name: 'Ivory', hex: '#f6f3ee' },
      { name: 'Graphite', hex: '#3a3733' },
    ],
    sizes: CORE_SIZES,
    rating: 4.8,
    reviewCount: 64,
    shortDescription: 'Structured poplin shirt with a sharp point collar.',
    description: [
      'A shirt built on precision — sharp point collar, clean placket and a tapered body that moves between desk and dinner without changing character.',
      'Finished with mother-of-pearl buttons and a single-needle stitch for a cleaner, more considered seam.',
    ],
    materials: ['100% cotton poplin', 'Mother-of-pearl buttons', 'Single-needle tailoring'],
    care: ['Machine wash cold', 'Hang dry recommended', 'Warm iron on reverse'],
    tags: ['tailoring', 'shirting'],
    tone: 4,
    status: 'demo',
    availability: 'demo',
    reviews: [
      {
        author: 'Demo Reviewer',
        rating: 5,
        title: 'Tailoring feels genuinely premium',
        body: 'Placeholder review copy — replace with genuine customer feedback before launch.',
        date: '2026-04-22',
        verified: true,
      },
    ],
  },
  {
    id: 'p3',
    slug: 'ashluxe-oversized-hoodie',
    name: 'Oversized Hoodie',
    brand: 'ashluxe',
    brandName: 'Ashluxe',
    category: 'unisex',
    subcategory: 'Hoodies',
    collection: 'off-duty',
    price: 118,
    compareAtPrice: 145,
    currency: 'USD',
    isNew: false,
    isBestSeller: true,
    featured: true,
    colors: [
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'Bone', hex: '#efeae2' },
    ],
    sizes: CORE_SIZES,
    rating: 4.9,
    reviewCount: 211,
    shortDescription: 'Brushed-back fleece hoodie with a dropped, oversized fit.',
    description: [
      'Cut generously through the body and sleeve, the Oversized Hoodie is engineered for ease without losing shape after wear.',
      'A heavyweight, brushed-back fleece gives it structure and warmth, while a raw-hem cuff keeps the silhouette current.',
    ],
    materials: ['440gsm brushed-back cotton fleece', 'Ribbed raw-hem cuffs', 'Kangaroo pocket'],
    care: ['Machine wash cold, inside out', 'Do not bleach', 'Tumble dry low'],
    tags: ['streetwear', 'fleece', 'sale'],
    tone: 7,
    status: 'demo',
    availability: 'demo',
    reviews: [
      {
        author: 'Demo Reviewer',
        rating: 5,
        title: 'Best hoodie I own',
        body: 'Placeholder review copy — replace with genuine customer feedback before launch. Fabric weight is excellent.',
        date: '2026-07-01',
        verified: true,
      },
      {
        author: 'Demo Reviewer',
        rating: 5,
        title: 'True to size, holds shape',
        body: 'Placeholder review copy — replace with genuine customer feedback before launch.',
        date: '2026-06-18',
        verified: false,
      },
    ],
  },
  {
    id: 'p4',
    slug: 'hugo-tailored-wide-leg-trouser',
    name: 'Tailored Wide-Leg Trouser',
    brand: 'hugo',
    brandName: 'Hugo',
    category: 'men',
    subcategory: 'Trousers',
    collection: 'signature-tailoring',
    price: 148,
    currency: 'USD',
    isNew: false,
    isBestSeller: true,
    featured: true,
    colors: [
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'Graphite', hex: '#3a3733' },
      { name: 'Sand', hex: '#ded5c6' },
    ],
    sizes: NUMERIC_SIZES,
    rating: 4.6,
    reviewCount: 87,
    shortDescription: 'Wide-leg wool-blend trouser with a clean front fall.',
    description: [
      'A tapered waist opens into a wide, fluid leg — engineered for a front fall that reads sharp whether stationary or in motion.',
      'An internal waistband facing and hidden hook closure keep the front completely clean.',
    ],
    materials: ['70% wool, 28% polyester, 2% elastane', 'Half-lined through hip and thigh'],
    care: ['Dry clean only', 'Steam to refresh'],
    tags: ['tailoring', 'wool'],
    tone: 5,
    status: 'demo',
    availability: 'demo',
    reviews: [
      {
        author: 'Demo Reviewer',
        rating: 4,
        title: 'Drapes beautifully',
        body: 'Placeholder review copy — replace with genuine customer feedback before launch.',
        date: '2026-03-30',
        verified: true,
      },
    ],
  },
  {
    id: 'p5',
    slug: 'versace-structured-blazer',
    name: 'Structured Blazer',
    brand: 'versace',
    brandName: 'Versace',
    category: 'women',
    subcategory: 'Blazers',
    collection: 'statement-pieces',
    price: 268,
    compareAtPrice: 320,
    currency: 'USD',
    isNew: true,
    isBestSeller: false,
    featured: true,
    colors: [
      { name: 'Black', hex: '#0a0a0a' },
    ],
    sizes: CORE_SIZES,
    rating: 4.9,
    reviewCount: 39,
    shortDescription: 'Structured wool-blend jacket with an exaggerated lapel.',
    description: [
      'The Statement Jacket is designed to enter a room first. An exaggerated lapel and squared shoulder give it presence, while an interior canvas keeps the structure honest, not stiff.',
      'A single button closure and welt pockets complete a silhouette built to be worn as the outfit, not layered beneath one.',
    ],
    materials: ['64% wool, 34% polyester, 2% elastane', 'Bemberg lining', 'Interior canvas construction'],
    care: ['Dry clean only', 'Store on a structured hanger'],
    tags: ['statement', 'outerwear', 'sale'],
    tone: 7,
    status: 'demo',
    availability: 'demo',
    reviews: [
      {
        author: 'Demo Reviewer',
        rating: 5,
        title: 'Investment piece',
        body: 'Placeholder review copy — replace with genuine customer feedback before launch.',
        date: '2026-02-11',
        verified: true,
      },
    ],
  },
  {
    id: 'p6',
    slug: 'lacoste-loopback-sweatshirt',
    name: 'Loopback Sweatshirt',
    brand: 'lacoste',
    brandName: 'Lacoste',
    category: 'unisex',
    subcategory: 'Sweatshirts',
    collection: 'the-essentials',
    price: 98,
    currency: 'USD',
    isNew: false,
    isBestSeller: false,
    featured: true,
    colors: [
      { name: 'Ivory', hex: '#f6f3ee' },
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'Stone', hex: '#8c867c' },
    ],
    sizes: CORE_SIZES,
    rating: 4.5,
    reviewCount: 56,
    shortDescription: 'Loopback crewneck sweatshirt with a relaxed body.',
    description: [
      'A quieter staple — loopback cotton construction with a relaxed, unstructured body and a ribbed crew, hem and cuff.',
      'Built to soften and mold with every wash, without ever losing its shape.',
    ],
    materials: ['100% loopback cotton', 'Ribbed crew, cuff and hem'],
    care: ['Machine wash cold', 'Tumble dry low'],
    tags: ['essentials', 'cotton'],
    tone: 2,
    status: 'demo',
    availability: 'demo',
    reviews: [],
  },
  {
    id: 'p7',
    slug: 'nike-everyday-short',
    name: 'Everyday Short',
    brand: 'nike',
    brandName: 'Nike',
    category: 'men',
    subcategory: 'Shorts',
    collection: 'off-duty',
    price: 68,
    currency: 'USD',
    isNew: true,
    isBestSeller: false,
    featured: true,
    colors: [
      { name: 'Sand', hex: '#ded5c6' },
      { name: 'Black', hex: '#0a0a0a' },
    ],
    sizes: NUMERIC_SIZES,
    rating: 4.4,
    reviewCount: 22,
    shortDescription: 'Garment-washed twill short with a tailored inseam.',
    description: [
      'A five-inch inseam, garment-washed twill and a tailored front give the Everyday Short a cleaner line than the average warm-weather staple.',
    ],
    materials: ['98% cotton, 2% elastane twill', 'Garment-washed finish'],
    care: ['Machine wash cold', 'Tumble dry low'],
    tags: ['off-duty', 'warm-weather'],
    tone: 3,
    status: 'demo',
    availability: 'demo',
    reviews: [],
  },
  {
    id: 'p8',
    slug: 'adidas-six-panel-cap',
    name: 'Six-Panel Cap',
    brand: 'adidas',
    brandName: 'Adidas',
    category: 'accessories',
    subcategory: 'Hats',
    collection: 'the-essentials',
    price: 42,
    currency: 'USD',
    isNew: false,
    isBestSeller: true,
    featured: true,
    colors: [
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'Ivory', hex: '#f6f3ee' },
    ],
    sizes: ONE_SIZE,
    rating: 4.8,
    reviewCount: 74,
    shortDescription: 'Structured six-panel cap with tonal embroidery.',
    description: [
      'A structured six-panel silhouette finished with a tonal, embroidered logo and an adjustable strap for a considered, no-fuss fit.',
    ],
    materials: ['100% cotton twill', 'Tonal embroidery', 'Adjustable brass buckle strap'],
    care: ['Spot clean only'],
    tags: ['accessories', 'headwear'],
    tone: 8,
    status: 'demo',
    availability: 'demo',
    reviews: [
      {
        author: 'Demo Reviewer',
        rating: 5,
        title: 'Great everyday cap',
        body: 'Placeholder review copy — replace with genuine customer feedback before launch.',
        date: '2026-05-02',
        verified: true,
      },
    ],
  },
  {
    id: 'p9',
    slug: 'tommy-hilfiger-pleated-wide-leg-trouser',
    name: 'Pleated Wide-Leg Trouser',
    brand: 'tommy-hilfiger',
    brandName: 'Tommy Hilfiger',
    category: 'women',
    subcategory: 'Trousers',
    collection: 'signature-tailoring',
    price: 158,
    currency: 'USD',
    isNew: true,
    isBestSeller: false,
    featured: true,
    colors: [
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'Ivory', hex: '#f6f3ee' },
    ],
    sizes: CORE_SIZES,
    rating: 4.6,
    reviewCount: 31,
    shortDescription: 'High-waisted wide-leg trouser in a fluid drape.',
    description: [
      'A high waistband and fluid, wide leg create continuous movement — a trouser designed to read as sharp standing still and effortless in motion.',
    ],
    materials: ['76% viscose, 22% polyester, 2% elastane'],
    care: ['Dry clean recommended'],
    tags: ['tailoring'],
    tone: 2,
    status: 'demo',
    availability: 'demo',
    reviews: [],
  },
  {
    id: 'p10',
    slug: 'lacoste-knit-polo',
    name: 'Knit Polo',
    brand: 'lacoste',
    brandName: 'Lacoste',
    category: 'men',
    subcategory: 'Polos',
    collection: 'the-essentials',
    price: 88,
    currency: 'USD',
    isNew: false,
    isBestSeller: false,
    featured: false,
    colors: [
      { name: 'Stone', hex: '#8c867c' },
      { name: 'Graphite', hex: '#3a3733' },
    ],
    sizes: CORE_SIZES,
    rating: 4.3,
    reviewCount: 18,
    shortDescription: 'Fine-gauge knit polo with a clean rib collar.',
    description: [
      'A fine-gauge cotton knit polo, cut close without restriction, finished with a clean rib collar and a two-button placket.',
    ],
    materials: ['100% mercerized cotton'],
    care: ['Hand wash cold', 'Dry flat'],
    tags: ['essentials', 'knitwear'],
    tone: 6,
    status: 'demo',
    availability: 'demo',
    reviews: [],
  },
  {
    id: 'p11',
    slug: 'versace-satin-slip-dress',
    name: 'Satin Slip Dress',
    brand: 'versace',
    brandName: 'Versace',
    category: 'women',
    subcategory: 'Dresses',
    collection: 'statement-pieces',
    price: 178,
    currency: 'USD',
    isNew: true,
    isBestSeller: true,
    featured: false,
    colors: [
      { name: 'Black', hex: '#0a0a0a' },
    ],
    sizes: CORE_SIZES,
    rating: 4.9,
    reviewCount: 45,
    shortDescription: 'Bias-cut satin slip dress in tonal black.',
    description: [
      'Cut on the bias for a fluid, body-skimming fall, the Slip Dress is finished with adjustable straps and a clean cowl neckline.',
    ],
    materials: ['97% viscose, 3% elastane satin'],
    care: ['Dry clean only'],
    tags: ['statement', 'eveningwear'],
    tone: 7,
    status: 'demo',
    availability: 'demo',
    reviews: [
      {
        author: 'Demo Reviewer',
        rating: 5,
        title: 'Fabric feels expensive',
        body: 'Placeholder review copy — replace with genuine customer feedback before launch.',
        date: '2026-06-27',
        verified: true,
      },
    ],
  },
  {
    id: 'p12',
    slug: 'tommy-hilfiger-canvas-tote',
    name: 'Canvas Tote',
    brand: 'tommy-hilfiger',
    brandName: 'Tommy Hilfiger',
    category: 'accessories',
    subcategory: 'Bags',
    collection: 'the-essentials',
    price: 58,
    currency: 'USD',
    isNew: false,
    isBestSeller: false,
    featured: false,
    colors: [
      { name: 'Ivory', hex: '#f6f3ee' },
      { name: 'Black', hex: '#0a0a0a' },
    ],
    sizes: ONE_SIZE,
    rating: 4.2,
    reviewCount: 12,
    shortDescription: 'Heavyweight canvas tote with leather handles.',
    description: [
      'A heavyweight canvas construction with vegetable-tanned leather handles and an internal pocket — built to be carried daily.',
    ],
    materials: ['16oz cotton canvas', 'Vegetable-tanned leather handles'],
    care: ['Spot clean only'],
    tags: ['accessories', 'canvas'],
    tone: 1,
    status: 'demo',
    availability: 'demo',
    reviews: [],
  },
  {
    id: 'p13',
    slug: 'adidas-ribbed-beanie',
    name: 'Ribbed Beanie',
    brand: 'adidas',
    brandName: 'Adidas',
    category: 'accessories',
    subcategory: 'Hats',
    collection: 'off-duty',
    price: 38,
    currency: 'USD',
    isNew: true,
    isBestSeller: false,
    featured: false,
    colors: [
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'Stone', hex: '#8c867c' },
    ],
    sizes: ONE_SIZE,
    rating: 4.5,
    reviewCount: 9,
    shortDescription: 'Fine-rib merino beanie with a folded cuff.',
    description: [
      'A fine-gauge merino rib knit with a folded cuff and a tonal woven label — quietly finished, built for warmth without bulk.',
    ],
    materials: ['100% merino wool'],
    care: ['Hand wash cold', 'Dry flat'],
    tags: ['accessories', 'headwear', 'winter'],
    tone: 3,
    status: 'demo',
    availability: 'demo',
    reviews: [],
  },
  {
    id: 'p14',
    slug: 'calvin-klein-relaxed-jean',
    name: 'Relaxed Jean',
    brand: 'calvin-klein',
    brandName: 'Calvin Klein',
    category: 'unisex',
    subcategory: 'Jeans',
    collection: 'off-duty',
    price: 138,
    compareAtPrice: 165,
    currency: 'USD',
    isNew: false,
    isBestSeller: true,
    featured: false,
    colors: [
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'Stone', hex: '#8c867c' },
    ],
    sizes: NUMERIC_SIZES,
    rating: 4.7,
    reviewCount: 96,
    shortDescription: 'Rigid selvedge denim in a relaxed, tapered fit.',
    description: [
      'A relaxed thigh tapers to a clean leg opening. Rigid selvedge denim is left unwashed to break in and fade uniquely to the wearer.',
    ],
    materials: ['100% cotton selvedge denim, 14.5oz'],
    care: ['Wash cold, inside out, sparingly', 'Hang dry'],
    tags: ['denim', 'sale'],
    tone: 6,
    status: 'demo',
    availability: 'demo',
    reviews: [
      {
        author: 'Demo Reviewer',
        rating: 5,
        title: 'Denim quality is excellent',
        body: 'Placeholder review copy — replace with genuine customer feedback before launch.',
        date: '2026-01-19',
        verified: true,
      },
    ],
  },
];

/**
 * The public catalog. Every page and helper in this file reads from this,
 * never from ALL_PRODUCTS directly — a `status: 'draft'` product added
 * later is automatically excluded from every listing, from
 * generateStaticParams, and from getProductBySlug (so it 404s if someone
 * guesses its URL) without needing to remember to filter it out anywhere.
 */
export const products: Product[] = ALL_PRODUCTS.filter((p) => p.status !== 'draft');

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getProductsByCollection(collection: string): Product[] {
  return products.filter((p) => p.collection === collection);
}

export function getProductsByBrand(brand: string): Product[] {
  return products.filter((p) => p.brand === brand);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.isNew);
}

export function getBestSellers(): Product[] {
  return products.filter((p) => p.isBestSeller);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.collection === product.collection))
    .slice(0, limit);
}

export const allSizes = Array.from(new Set(products.flatMap((p) => p.sizes)));
export const allColors = Array.from(new Set(products.flatMap((p) => p.colors.map((c) => c.name))));

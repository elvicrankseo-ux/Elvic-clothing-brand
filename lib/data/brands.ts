import { Brand } from '@/lib/types';

/**
 * DEMO BRAND DIRECTORY
 * ------------------------------------------------------------------
 * ELVIC is a curated multi-brand fashion retailer — it sells fashion
 * from other labels rather than manufacturing everything itself. The
 * brands below are placeholder/demo entries used to build out the
 * brand-directory and brand-page architecture ahead of real partner
 * data.
 *
 * Their presence here is NOT a claim that ELVIC currently stocks,
 * is an authorized retailer of, or has any partnership, distribution
 * or licensing relationship with these brands. Descriptions are
 * written as generic, aesthetic-level copy — not sourced brand
 * history — and should be replaced with verified, brand-approved
 * copy before launch. Real product counts are computed from the
 * (also demo) product catalog via `getProductsByBrand`.
 *
 * `logo`/`heroImage`/`cardImage` are intentionally left unset on every
 * entry below — do not use real third-party brand logos or imagery
 * without permission. Once ELVIC has licensed/approved assets for a
 * brand, add the URL and every surface that renders that brand
 * (BrandCard, the brand hero, FeaturedBrands, DiscoverBrands) will use
 * it automatically; until then they fall back to the tone-based
 * placeholder, same as products without real photography.
 */
export const brands: Brand[] = [
  {
    slug: 'tommy-hilfiger',
    name: 'Tommy Hilfiger',
    category: 'Contemporary',
    tagline: 'American classics, tailored for now.',
    description:
      'Preppy American sportswear built around clean silhouettes, flag-inspired detailing and wardrobe staples that outlast a season.',
    story: [
      'Tommy Hilfiger built its name on a signature take on American cool — collegiate references, clean tailoring and a red-white-and-blue flag that reads instantly.',
      'On ELVIC, the edit leans toward the label’s wearable core: considered basics and tailoring that layer easily into a wider wardrobe.',
    ],
    tone: 4,
    featured: true,
    active: true,
  },
  {
    slug: 'ashluxe',
    name: 'Ashluxe',
    category: 'Contemporary Streetwear',
    tagline: 'Elevated streetwear, minimal noise.',
    description:
      'A contemporary streetwear label built around oversized silhouettes, heavyweight fabrications and a restrained, monochrome-first palette.',
    story: [
      'Ashluxe designs for a quieter kind of streetwear — heavyweight fleece and jersey cut generously, with branding kept deliberately understated.',
      'The pieces ELVIC carries sit at the intersection of off-duty comfort and considered proportion.',
    ],
    tone: 7,
    featured: true,
    active: true,
  },
  {
    slug: 'versace',
    name: 'Versace',
    category: 'Luxury',
    tagline: 'Maximalist glamour, sharply cut.',
    description:
      'A maximalist Italian luxury house known for bold prints, sculpted tailoring and statement pieces designed to be noticed.',
    story: [
      'Versace built its reputation on high-impact silhouettes and unapologetic pattern — clothing designed to enter a room first.',
      'The ELVIC edit focuses on the label’s structured outerwear and eveningwear, chosen for pieces that anchor an outfit rather than blend into it.',
    ],
    tone: 8,
    featured: true,
    active: true,
  },
  {
    slug: 'nike',
    name: 'Nike',
    category: 'Sportswear',
    tagline: 'Performance essentials, off the court too.',
    description:
      'A global sportswear label spanning performance technology and everyday essentials — from training gear to lifestyle basics.',
    story: [
      'Nike’s catalog runs from competitive performance wear to easy, everyday basics built on the same technical foundations.',
      'ELVIC’s edit sticks to the latter: considered essentials that move as easily off-duty as they do on it.',
    ],
    tone: 5,
    featured: false,
    active: true,
  },
  {
    slug: 'adidas',
    name: 'Adidas',
    category: 'Sportswear',
    tagline: 'Three stripes, considered basics.',
    description:
      'A heritage sportswear label balancing performance product with archive-inspired lifestyle pieces and accessories.',
    story: [
      'Adidas pairs decades of athletic technology with a lifestyle line that draws heavily on its own archive.',
      'The pieces ELVIC carries lean toward that lifestyle side — accessories and basics built for daily rotation.',
    ],
    tone: 6,
    featured: false,
    active: true,
  },
  {
    slug: 'calvin-klein',
    name: 'Calvin Klein',
    category: 'Contemporary',
    tagline: 'Minimalism, done properly.',
    description:
      'An American label built on clean lines, neutral tones and wardrobe fundamentals designed to be worn on repeat.',
    story: [
      'Calvin Klein has long stood for a particular kind of minimalism — pared-back silhouettes and a muted, tonal palette.',
      'ELVIC’s edit focuses on the label’s foundational layers: the pieces built to sit underneath or alongside everything else in a wardrobe.',
    ],
    tone: 1,
    featured: false,
    active: true,
  },
  {
    slug: 'ralph-lauren',
    name: 'Ralph Lauren',
    category: 'Heritage',
    tagline: 'Ivy-league tailoring, reworked.',
    description:
      'A heritage American label rooted in preppy, ivy-inspired tailoring — polo shirts, oxford cloth and considered outerwear.',
    story: [
      'Ralph Lauren’s design language draws on ivy-league and equestrian references, translated into wardrobe staples with real longevity.',
      'The pieces ELVIC carries focus on that tailored, heritage core rather than the label’s wider lifestyle range.',
    ],
    tone: 3,
    featured: false,
    active: true,
  },
  {
    slug: 'hugo',
    name: 'Hugo',
    category: 'Contemporary',
    tagline: 'Sharp tailoring, modern proportions.',
    description:
      'The younger, more directional line from a European tailoring house — sharp cuts and a contemporary, city-ready wardrobe.',
    story: [
      'Hugo takes a more directional approach to tailoring than its sister label, favouring slimmer cuts and a bolder use of color and proportion.',
      'ELVIC’s edit centers on the label’s tailored trousers and outerwear — pieces built to hold a sharp line.',
    ],
    tone: 5,
    featured: false,
    active: true,
  },
  {
    slug: 'lacoste',
    name: 'Lacoste',
    category: 'Heritage Sport',
    tagline: 'The polo, perfected.',
    description:
      'A French heritage sportswear label built around the piqué polo, clean knitwear and understated tennis-court styling.',
    story: [
      'Lacoste’s reputation rests on a single, near-perfect garment — the piqué polo — expanded into a wider wardrobe of clean, sport-inspired basics.',
      'ELVIC’s edit sticks close to that core: polos, knitwear and the label’s understated crocodile detailing.',
    ],
    tone: 2,
    featured: false,
    active: true,
  },
];

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}

/**
 * Brands ELVIC currently sells, for every "list all brands" surface
 * (the /brands directory, the homepage brand sections, and the brand
 * roster used to build the Shop brand filter). Deliberately excludes
 * inactive brands while leaving `getBrandBySlug` unaffected by `active`,
 * so a brand's own page and any product still referencing it don't 404
 * just because it was deactivated.
 */
export function getActiveBrands(): Brand[] {
  return brands.filter((b) => b.active);
}

export function getFeaturedBrands(): Brand[] {
  return brands.filter((b) => b.featured && b.active);
}

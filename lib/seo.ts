import { Metadata } from 'next';

export const siteConfig = {
  name: 'ELVIC CLOTHING',
  shortName: 'ELVIC',
  description:
    'ELVIC CLOTHING is a premium multi-brand fashion destination — curated new arrivals, seasonal edits and signature tailoring from a considered selection of fashion brands, all in one place.',
  url: 'https://www.elvicclothing.com',
  ogImage: '/og-image.png',
  social: {
    instagram: 'https://instagram.com/elvicclothing',
    tiktok: 'https://tiktok.com/@elvicclothing',
    facebook: 'https://facebook.com/elvicclothing',
    x: 'https://x.com/elvicclothing',
  },
  // Placeholder contact — replace with the brand's real support address before launch.
  supportEmail: 'support@elvicclothing.com',
};

interface BuildMetadataArgs {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}

export function buildMetadata({ title, description, path, image, noIndex }: BuildMetadataArgs): Metadata {
  const url = `${siteConfig.url}${path}`;
  const ogImage = image ?? siteConfig.ogImage;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type: 'website',
      images: [{ url: ogImage }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

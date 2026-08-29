import Link from 'next/link';
import SectionHeading from '@/components/ui/SectionHeading';

/**
 * Reusable trust section for a multi-brand retailer. Deliberately does not
 * assert an authenticity guarantee, sourcing relationship or authorized-
 * retailer status — none of that has been confirmed. Structured so real,
 * verified copy can replace the placeholder lines once ELVIC supplies it.
 */
const PILLARS = [
  {
    title: 'Authenticity & Sourcing',
    body: "ELVIC is finalizing verified sourcing and authenticity information for every brand carried here. This section will be updated once that's confirmed.",
  },
  {
    title: 'Shipping',
    body: 'Shipping rates and delivery estimates are calculated at checkout based on destination.',
    href: '/shipping',
    linkLabel: 'Shipping details',
  },
  {
    title: 'Returns',
    body: 'Unworn items with tags attached can be returned within our standard return window.',
    href: '/returns',
    linkLabel: 'Returns policy',
  },
  {
    title: 'Customer Support',
    body: 'Questions about a brand, an order or a fit — our support team is here to help.',
    href: '/contact',
    linkLabel: 'Contact us',
  },
];

export default function TrustSection() {
  return (
    <section className="border-y border-line py-20 md:py-28">
      <div className="container-elvic">
        <SectionHeading eyebrow="Trust" title="Shop With Confidence" />
        <dl className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => (
            <div key={pillar.title} className="border-t border-line pt-6">
              <dt className="font-display text-lg text-ink">{pillar.title}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-graphite">{pillar.body}</dd>
              {pillar.href && (
                <Link href={pillar.href} className="link-underline mt-3 inline-block text-xs text-ink">
                  {pillar.linkLabel}
                </Link>
              )}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

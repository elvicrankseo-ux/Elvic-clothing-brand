import { Metadata } from 'next';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import PlaceholderImage from '@/components/ui/PlaceholderImage';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Lookbook',
  description: 'The ELVIC lookbook — editorial imagery from the Autumn Collection.',
  path: '/lookbook',
});

const EDITORIALS = [
  { title: 'Chapter One — The Essentials', caption: 'Foundational pieces, styled for everyday wear.', tone: 1, span: 'lg:col-span-7' },
  { title: 'Chapter Two — Signature Tailoring', caption: 'Structure with intent.', tone: 4, span: 'lg:col-span-5' },
  { title: 'Chapter Three — Statement Pieces', caption: 'Black, refined.', tone: 7, span: 'lg:col-span-5' },
  { title: 'Chapter Four — Off Duty', caption: 'Ease, engineered.', tone: 3, span: 'lg:col-span-7' },
  { title: 'Chapter Five — Details', caption: 'The finishing layer.', tone: 8, span: 'lg:col-span-12' },
];

export default function LookbookPage() {
  return (
    <div>
      <div className="container-elvic py-10 md:py-14">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Lookbook' }]} />
        <h1 className="mt-6 font-display text-4xl text-ink sm:text-5xl">Lookbook</h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-graphite">
          The Autumn Collection, captured. A first look at how the season&rsquo;s pieces move,
          layer and live together.
        </p>
      </div>

      <div className="container-elvic grid grid-cols-1 gap-4 pb-24 lg:grid-cols-12 md:pb-32">
        {EDITORIALS.map((item) => (
          <figure key={item.title} className={`relative aspect-[4/5] overflow-hidden bg-bone ${item.span}`}>
            <PlaceholderImage tone={item.tone} monogram={false} />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-6 text-ivory">
              <p className="font-display text-xl">{item.title}</p>
              <p className="mt-1 text-xs text-bone/80">{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

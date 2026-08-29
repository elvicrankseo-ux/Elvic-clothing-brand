import { Metadata } from 'next';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import PlaceholderImage from '@/components/ui/PlaceholderImage';
import Button from '@/components/ui/Button';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'About',
  description:
    'The story behind ELVIC CLOTHING — a modern fashion house built on identity, confidence and craft.',
  path: '/about',
});

const VALUES = [
  {
    title: 'Identity',
    body: 'We believe clothing is a language before it is a product. Every ELVIC piece is designed to let the wearer say something without saying anything at all.',
  },
  {
    title: 'Confidence',
    body: 'Confidence isn’t loud. It’s a shoulder that sits right, a hem that falls correctly, a fabric that moves the way you do. We engineer for that quiet certainty.',
  },
  {
    title: 'Craft',
    body: 'Construction decisions are never accidental — the weight of a fabric, the placement of a seam, the way a garment ages. Craft is the discipline behind the aesthetic.',
  },
  {
    title: 'Expression',
    body: 'ELVIC is not a uniform. It’s a wardrobe of considered choices, built so the person wearing it always remains the point.',
  },
];

export default function AboutPage() {
  return (
    <div>
      <div className="container-elvic py-10 md:py-14">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
      </div>

      <section className="relative flex h-[60vh] min-h-[420px] items-end overflow-hidden bg-ink text-ivory">
        <div className="absolute inset-0">
          <PlaceholderImage tone={7} monogram={false} />
          <div className="absolute inset-0 bg-ink/40" />
        </div>
        <div className="container-elvic relative z-10 pb-16">
          <p className="text-eyebrow text-xs font-medium text-bone/70">About Elvic</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-tight sm:text-6xl md:text-7xl">
            A house built on identity.
          </h1>
        </div>
      </section>

      <section className="container-elvic py-20 md:py-28">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="text-eyebrow mb-5 text-xs font-medium text-stone">Our Philosophy</p>
            <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl">
              We don&rsquo;t design trends. We design certainty.
            </h2>
          </div>
          <div className="space-y-6 text-base leading-relaxed text-graphite">
            <p>
              ELVIC began as a rejection of disposable fashion — clothing designed to be
              photographed once and forgotten. We wanted to build pieces that earned a place in
              someone&rsquo;s wardrobe for years, not weeks.
            </p>
            <p>
              That meant slowing down. Fewer releases, more consideration. Every silhouette is
              tested against a simple standard: does it make the person wearing it feel more like
              themselves, not less?
            </p>
            <p>
              The name ELVIC has no hidden meaning to decode — it was chosen to sound like
              nothing else, because the brand isn&rsquo;t trying to belong to a category. It&rsquo;s
              trying to define its own.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-bone py-20 md:py-28">
        <div className="container-elvic grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value) => (
            <div key={value.title} className="border-t border-ink/20 pt-6">
              <h3 className="font-display text-2xl text-ink">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-graphite">{value.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-elvic grid gap-6 py-20 sm:grid-cols-2 md:py-28">
        <div className="relative aspect-[4/5] overflow-hidden bg-bone">
          <PlaceholderImage tone={3} eyebrow="Craft" label="The Elvic Atelier" />
        </div>
        <div className="relative aspect-[4/5] overflow-hidden bg-bone sm:mt-14">
          <PlaceholderImage tone={6} eyebrow="Vision" label="Autumn Collection" />
        </div>
      </section>

      <section className="container-elvic pb-24 text-center md:pb-32">
        <h2 className="font-display text-3xl text-ink sm:text-4xl">Discover the Collection</h2>
        <p className="mx-auto mt-4 max-w-md text-sm text-graphite">
          Explore the pieces that carry this philosophy — from foundational essentials to
          statement tailoring.
        </p>
        <Button href="/shop" className="mt-8">
          Shop Collection
        </Button>
      </section>
    </div>
  );
}

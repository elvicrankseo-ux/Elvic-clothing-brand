import PlaceholderImage from '@/components/ui/PlaceholderImage';

const PILLARS = [
  {
    title: 'Identity',
    body: 'We curate clothing as a form of self-authorship — pieces that let you decide who you are before you say a word.',
  },
  {
    title: 'Curation',
    body: 'Every piece earns its place through the same lens: fabric, fit and how it holds up close. Quality isn’t a marketing line here — it’s the standard we shop by.',
  },
  {
    title: 'Individuality',
    body: 'ELVIC isn’t built around one label or trend. It’s built around the person wearing it, and how the right piece — from whichever brand makes it — moves with them.',
  },
];

export default function BrandStory() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-elvic grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-bone">
          <PlaceholderImage tone={5} eyebrow="Our Story" label="The Elvic Edit" />
        </div>

        <div>
          <p className="text-eyebrow mb-5 text-xs font-medium text-stone">Brand Story</p>
          <h2 className="font-display text-3xl leading-[1.15] text-ink sm:text-4xl md:text-5xl">
            Built on identity, confidence and curation.
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-graphite">
            ELVIC started with a simple frustration: most fashion retail asks you to wade through
            everything to find the few pieces worth wearing. We wanted the opposite — a single,
            considered destination. Every edit is chosen around fit, fabric and form first, so
            the person wearing it — not the label — always comes through.
          </p>

          <dl className="mt-10 space-y-8">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="border-t border-line pt-6">
                <dt className="font-display text-xl text-ink">{pillar.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-graphite">{pillar.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

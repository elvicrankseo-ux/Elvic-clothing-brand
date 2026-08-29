import SectionHeading from '@/components/ui/SectionHeading';
import PlaceholderImage from '@/components/ui/PlaceholderImage';
import Button from '@/components/ui/Button';

const PREVIEW_TONES = [2, 6, 4, 8];

export default function LookbookPreview() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-elvic">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Lookbook"
            title="Autumn Edit, Styled"
            description="A first look at how the season's pieces move together — captured, not staged."
          />
          <Button href="/lookbook" variant="secondary" className="shrink-0">
            View Lookbook
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {PREVIEW_TONES.map((tone, i) => (
            <div
              key={i}
              className={`relative aspect-[3/4] overflow-hidden bg-bone ${i === 1 || i === 2 ? 'md:mt-10' : ''}`}
            >
              <PlaceholderImage tone={tone} monogram={false} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

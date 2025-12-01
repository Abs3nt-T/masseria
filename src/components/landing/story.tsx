import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Story() {
  const storyImage = PlaceHolderImages.find((img) => img.id === 'story-img');

  if (!storyImage) return null;

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 lg:gap-20">
          <div className="space-y-6 text-foreground">
            <h2 className="font-headline text-4xl font-bold md:text-5xl">
              A Story Rooted in Tradition
            </h2>
            <p className="text-lg text-muted-foreground">
              Nestled in the heart of Puglia, our Masseria is more than just a venue; it's a piece of history. For generations, we have cultivated the land, preserving the ancient olive trees that stand as silent witnesses to countless seasons of life and celebration.
            </p>
            <p className="text-lg text-muted-foreground">
              Our commitment to authenticity and nature's elegance provides a unique and unforgettable backdrop for your most cherished moments. We blend rustic charm with refined luxury, ensuring every detail reflects the soul of our land.
            </p>
          </div>
          <div>
            <Image
              src={storyImage.imageUrl}
              alt={storyImage.description}
              width={storyImage.width}
              height={storyImage.height}
              className="rounded-lg shadow-2xl object-cover w-full h-auto max-h-[70vh]"
              data-ai-hint={storyImage.imageHint}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

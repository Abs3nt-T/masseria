import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Gallery() {
  const galleryImages = PlaceHolderImages.filter((img) => img.id.startsWith('gallery-'));

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-secondary/50">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-4xl font-bold md:text-5xl">
            Galleria Emozionale
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Momenti congelati nel tempo, che catturano l'amore e la gioia delle celebrazioni nella nostra Masseria.
          </p>
        </div>
        <div className="columns-1 gap-4 sm:columns-2 xl:columns-3">
          {galleryImages.map((image) => (
            <div key={image.id} className="mb-4 break-inside-avoid">
              <Image
                src={image.imageUrl}
                alt={image.description}
                width={image.width}
                height={image.height}
                className="w-full h-auto rounded-lg shadow-lg"
                data-ai-hint={image.imageHint}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

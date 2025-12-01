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
              Una Storia Radicata nella Tradizione
            </h2>
            <p className="text-lg text-muted-foreground">
              Immersa nel cuore della Puglia, la nostra Masseria è più di una semplice location; è un pezzo di storia. Da generazioni coltiviamo la terra, preservando gli ulivi secolari che sono testimoni silenziosi di innumerevoli stagioni di vita e di festa.
            </p>
            <p className="text-lg text-muted-foreground">
              Il nostro impegno per l'autenticità e l'eleganza della natura offre uno sfondo unico e indimenticabile per i vostri momenti più preziosi. Uniamo il fascino rustico con un lusso raffinato, assicurando che ogni dettaglio rifletta l'anima della nostra terra.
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

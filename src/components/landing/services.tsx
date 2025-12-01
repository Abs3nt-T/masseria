import { BedDouble, Flower2, UtensilsCrossed } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const services = [
  {
    id: 'service-cuisine',
    icon: <UtensilsCrossed className="h-10 w-10 text-primary" />,
    title: 'Cucina Tipica',
    description: 'Assapora l\'autentica cucina pugliese, realizzata con ingredienti locali con un tocco moderno, per un banchetto nuziale che delizierà i palati più esigenti.',
    imageKey: 'service-1'
  },
  {
    id: 'service-suite',
    icon: <BedDouble className="h-10 w-10 text-primary" />,
    title: 'Suite Sposi',
    description: 'Una suite lussuosa e romantica attende gli sposi per la loro prima notte di nozze, offrendo comfort, privacy e una vista incantevole sulla campagna pugliese.',
    imageKey: 'service-2'
  },
  {
    id: 'service-garden',
    icon: <Flower2 className="h-10 w-10 text-primary" />,
    title: 'Giardino d\'Inverno',
    description: 'Il nostro splendido giardino d\'inverno offre una cornice magica e versatile per la tua cerimonia o il ricevimento, utilizzabile in qualsiasi stagione dell\'anno.',
    imageKey: 'service-3'
  },
];

export function Services() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-secondary/50">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
            <h2 className="font-headline text-4xl font-bold md:text-5xl">
            Servizi su Misura
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Curiamo ogni dettaglio per creare un\'esperienza davvero personale e indimenticabile per te e i tuoi ospiti.
            </p>
        </div>

        <div className="flex flex-col gap-20">
          {services.map((service, index) => {
            const image = PlaceHolderImages.find((img) => img.id === service.imageKey);
            const isReversed = index % 2 !== 0;

            return (
              <div key={service.id} className={`grid items-center gap-12 md:grid-cols-2 lg:gap-20 ${isReversed ? 'md:grid-flow-col-dense' : ''}`}>
                <div className={`space-y-6 text-foreground ${isReversed ? 'md:col-start-2' : ''}`}>
                  <div className="inline-block rounded-lg bg-primary/10 p-3">{service.icon}</div>
                  <h3 className="font-headline text-3xl font-bold">{service.title}</h3>
                  <p className="text-lg text-muted-foreground">
                    {service.description}
                  </p>
                </div>
                <div className={`${isReversed ? 'md:col-start-1' : ''}`}>
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      width={image.width}
                      height={image.height}
                      className="rounded-lg shadow-2xl object-cover w-full h-auto max-h-[60vh]"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

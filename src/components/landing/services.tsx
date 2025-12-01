import { BedDouble, Flower2, UtensilsCrossed } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const services = [
  {
    icon: <UtensilsCrossed className="h-10 w-10 text-primary" />,
    title: 'Cucina Tipica',
    description: 'Assapora l\'autentica cucina pugliese, realizzata con ingredienti locali con un tocco moderno.',
  },
  {
    icon: <BedDouble className="h-10 w-10 text-primary" />,
    title: 'Suite Sposi',
    description: 'Una suite lussuosa e romantica per gli sposi, che offre comfort e privacy.',
  },
  {
    icon: <Flower2 className="h-10 w-10 text-primary" />,
    title: 'Giardino d\'Inverno',
    description: 'Il nostro splendido giardino d\'inverno offre una cornice magica per la tua cerimonia, tutto l\'anno.',
  },
];

export function Services() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto text-center">
        <h2 className="font-headline text-4xl font-bold md:text-5xl">
          Servizi su Misura
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Curiamo ogni dettaglio per creare un\'esperienza davvero personale e indimenticabile per te e i tuoi ospiti.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="text-center border-0 shadow-none bg-transparent">
              <CardHeader>
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-secondary/50 shadow-sm">
                  {service.icon}
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

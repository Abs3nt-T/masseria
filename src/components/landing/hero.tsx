import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-bg");

  if (!heroImage) return null;

  return (
    <section className="relative h-screen w-full">
      <Image
        src={heroImage.imageUrl}
        alt={heroImage.description}
        fill
        className="object-cover"
        priority
        data-ai-hint={heroImage.imageHint}
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-primary-foreground">
        <h1 className="font-headline text-5xl font-bold md:text-7xl lg:text-8xl">
          Bellezza Senza Tempo
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-primary-foreground/90 md:text-xl">
          Celebrate la vostra storia d'amore circondati da ulivi secolari e dal fascino senza tempo della Puglia.
        </p>
        <Button size="lg" className="mt-8">
          Richiedi un Preventivo
        </Button>
      </div>
    </section>
  );
}

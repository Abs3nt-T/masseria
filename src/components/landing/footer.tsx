import { Facebook, Instagram, Twitter, Leaf } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-secondary/50">
      <div className="container mx-auto flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
        <div className="flex flex-col items-center gap-2 md:items-start">
            <div className="flex items-center space-x-2">
                <Leaf className="h-6 w-6 text-primary" />
                <span className="font-bold font-headline text-lg">Masseria</span>
            </div>
            <p className="text-sm text-muted-foreground">
            Contrada Fantiano, 72024 Oria, Puglia, Italia
            </p>
        </div>
        <div className="flex space-x-6">
          <Link href="#" aria-label="Facebook">
            <Facebook className="h-6 w-6 text-muted-foreground transition-colors hover:text-primary" />
          </Link>
          <Link href="#" aria-label="Instagram">
            <Instagram className="h-6 w-6 text-muted-foreground transition-colors hover:text-primary" />
          </Link>
          <Link href="#" aria-label="Twitter">
            <Twitter className="h-6 w-6 text-muted-foreground transition-colors hover:text-primary" />
          </Link>
        </div>
      </div>
      <div className="border-t border-border">
          <div className="container mx-auto py-4 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Masseria-Demo. Tutti i diritti riservati.
          </div>
      </div>
    </footer>
  );
}

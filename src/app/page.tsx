import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Story } from "@/components/landing/story";
import { ComparisonSlider } from "@/components/landing/comparison-slider";
import { Gallery } from "@/components/landing/gallery";
import { Services } from "@/components/landing/services";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Story />
        <ComparisonSlider />
        <Gallery />
        <Services />
      </main>
      <Footer />
    </div>
  );
}

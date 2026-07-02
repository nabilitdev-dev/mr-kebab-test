import { Hero } from "@/components/Hero";
import { Ticker } from "@/components/Ticker";
import { Trust } from "@/components/Trust";
import { MenuSection } from "@/components/MenuSection";
import { Reviews } from "@/components/Reviews";
import { LocationSection } from "@/components/LocationSection";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Ticker />
      <Trust />
      <MenuSection />
      <Reviews />
      <LocationSection />
    </main>
  );
}

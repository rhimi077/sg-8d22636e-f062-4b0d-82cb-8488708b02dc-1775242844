import { Hero } from "@/components/Hero";
import { FeaturedDestinations } from "@/components/FeaturedDestinations";
import { PopularProvinces } from "@/components/PopularProvinces";
import { AdBanner } from "@/components/AdBanner";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturedDestinations />
      <AdBanner />
      <PopularProvinces />
    </main>
  );
}
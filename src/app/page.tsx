import { HeroSlider } from "@/components/HeroSlider";
import { CategoryFilter } from "@/components/CategoryFilter";
import { AnimatedStats } from "@/components/AnimatedStats";
import { ExperiencesSection } from "@/components/ExperiencesSection";
import { GalleryGrid } from "@/components/GalleryGrid";
import { CTASection } from "@/components/CTASection";
import { AdBanner } from "@/components/AdBanner";

export default function HomePage() {
  return (
    <main>
      <HeroSlider />
      <CategoryFilter />
      <AnimatedStats />
      <ExperiencesSection />
      <AdBanner />
      <GalleryGrid />
      <CTASection />
    </main>
  );
}
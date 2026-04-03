import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { FeaturedDestinations } from "@/components/FeaturedDestinations";

export default function Home() {
  return (
    <>
      <SEO 
        title="Afghan Travel Guide - Discover Beautiful Afghanistan"
        description="Explore Afghanistan's stunning landscapes, ancient heritage sites, and cultural treasures. Your comprehensive guide to traveling through 34 provinces."
        image="/og-image.png"
      />
      
      <Navigation />
      <main>
        <Hero />
        <FeaturedDestinations />
      </main>
    </>
  );
}
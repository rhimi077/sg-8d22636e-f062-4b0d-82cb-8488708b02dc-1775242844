import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { InteractiveMap } from "@/components/InteractiveMap";
import { MapPin } from "lucide-react";

export default function ExplorePage() {
  return (
    <>
      <SEO 
        title="Explore Map - Afghan Travel Guide"
        description="Discover Afghanistan's most beautiful destinations on our interactive map. Click markers to explore famous locations."
        image="/og-image.png"
      />
      
      <Navigation />
      
      <main className="pt-24 pb-16 min-h-screen bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <MapPin className="w-4 h-4" />
              <span>Interactive Map</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Explore Afghanistan
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Click on map markers to discover stunning destinations across Afghanistan's diverse landscapes
            </p>
          </div>

          <InteractiveMap />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-6 bg-card rounded-lg border border-border">
              <div className="text-3xl font-bold text-primary mb-2">34</div>
              <div className="text-sm text-muted-foreground">Provinces to Explore</div>
            </div>
            <div className="p-6 bg-card rounded-lg border border-border">
              <div className="text-3xl font-bold text-primary mb-2">100+</div>
              <div className="text-sm text-muted-foreground">Beautiful Destinations</div>
            </div>
            <div className="p-6 bg-card rounded-lg border border-border">
              <div className="text-3xl font-bold text-primary mb-2">5000+</div>
              <div className="text-sm text-muted-foreground">Years of History</div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
import { locations } from "@/lib/locations";
import { LocationCard } from "@/components/LocationCard";
import { MapPin } from "lucide-react";

export const metadata = {
  title: "All Destinations | Afghan Travel Guide",
  description: "Explore all beautiful destinations across Afghanistan. Discover natural wonders, historical sites, and cultural treasures.",
};

export default function DestinationsPage() {
  return (
    <main className="min-h-screen pt-24 pb-20">
      <div className="container-custom">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Explore Afghanistan</span>
          </div>
          
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6">
            All Destinations
          </h1>
          
          <p className="text-lg text-muted-foreground">
            Discover the most breathtaking locations across Afghanistan. From pristine lakes 
            to ancient valleys, each destination tells a unique story.
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {locations.map((location, index) => (
            <div
              key={location.id}
              className="animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <LocationCard location={location} />
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/10">
            <div className="text-4xl font-serif font-bold text-primary mb-2">
              {locations.length}+
            </div>
            <div className="text-sm text-muted-foreground">
              Featured Destinations
            </div>
          </div>
          
          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-secondary/5 to-secondary/10 border border-secondary/10">
            <div className="text-4xl font-serif font-bold text-secondary mb-2">
              34
            </div>
            <div className="text-sm text-muted-foreground">
              Provinces to Explore
            </div>
          </div>
          
          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-accent/5 to-accent/10 border border-accent/10">
            <div className="text-4xl font-serif font-bold text-accent mb-2">
              1000+
            </div>
            <div className="text-sm text-muted-foreground">
              Years of History
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
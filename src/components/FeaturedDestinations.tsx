import { MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";

const destinations = [
  {
    id: 1,
    name: "Band-e-Amir",
    province: "Bamyan Province",
    description: "Afghanistan's first national park, featuring stunning turquoise lakes nestled between dramatic limestone cliffs.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Band-e_Amir_lakes.jpg/1200px-Band-e_Amir_lakes.jpg",
    highlights: ["National Park", "Natural Lakes", "Hiking Trails"]
  },
  {
    id: 2,
    name: "Bamiyan Valley",
    province: "Bamyan Province",
    description: "Historic valley known for its ancient Buddha statues and remarkable archaeological sites along the Silk Road.",
    image: "https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?q=80&w=1200",
    highlights: ["UNESCO Site", "Ancient History", "Cultural Heritage"]
  },
  {
    id: 3,
    name: "Panjshir Valley",
    province: "Panjshir Province",
    description: "A breathtaking mountain valley famous for its natural beauty, emerald rivers, and fruit orchards.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200",
    highlights: ["Mountain Scenery", "Rivers", "Nature Trails"]
  }
];

export function FeaturedDestinations() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <MapPin className="w-4 h-4" />
            <span>Top Destinations</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured Travel Destinations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the most breathtaking locations that showcase Afghanistan's natural wonders and rich history
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <Card 
              key={destination.id} 
              className="group overflow-hidden hover:shadow-medium transition-all duration-300 border-border"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white mb-1">{destination.name}</h3>
                  <p className="text-white/80 text-sm">{destination.province}</p>
                </div>
              </div>

              <div className="p-6">
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {destination.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {destination.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                <Link href={`/destinations/${destination.id}`}>
                  <Button variant="ghost" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/explore">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              View All Destinations
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
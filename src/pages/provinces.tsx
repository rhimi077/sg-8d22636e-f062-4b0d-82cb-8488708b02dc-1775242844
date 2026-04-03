import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";

const provinces = [
  { id: 1, name: "Kabul", region: "Central", description: "Capital city with historic sites and vibrant culture", image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?q=80&w=600" },
  { id: 2, name: "Herat", region: "Western", description: "Ancient city with Persian architecture and cultural heritage", image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=600" },
  { id: 3, name: "Kandahar", region: "Southern", description: "Historic city and birthplace of modern Afghanistan", image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?q=80&w=600" },
  { id: 4, name: "Balkh", region: "Northern", description: "Ancient Silk Road city with rich archaeological sites", image: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?q=80&w=600" },
  { id: 5, name: "Bamyan", region: "Central", description: "Home to Band-e-Amir lakes and Buddha statues", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Band-e_Amir_lakes.jpg/600px-Band-e_Amir_lakes.jpg" },
  { id: 6, name: "Panjshir", region: "Northern", description: "Emerald valley with stunning mountain landscapes", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=600" },
  { id: 7, name: "Nuristan", region: "Eastern", description: "Remote mountain region with unique culture", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600" },
  { id: 8, name: "Badakhshan", region: "Northeastern", description: "Rugged mountains and precious gemstone mines", image: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=600" },
];

const regions = ["All Regions", "Central", "Northern", "Southern", "Eastern", "Western"];

export default function ProvincesPage() {
  return (
    <>
      <SEO 
        title="Provinces Directory - Afghan Travel Guide"
        description="Explore all 34 provinces of Afghanistan. Discover the best places to visit, travel tips, and cultural heritage in each province."
        image="/og-image.png"
      />
      
      <Navigation />
      
      <main className="pt-24 pb-16 min-h-screen bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <MapPin className="w-4 h-4" />
              <span>34 Provinces</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Provinces of Afghanistan
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore diverse landscapes, rich cultures, and historic sites across Afghanistan's provinces
            </p>
          </div>

          {/* Region Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {regions.map((region) => (
              <Button
                key={region}
                variant={region === "All Regions" ? "default" : "outline"}
                size="sm"
                className={region === "All Regions" ? "bg-primary" : ""}
              >
                {region}
              </Button>
            ))}
          </div>

          {/* Provinces Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {provinces.map((province, index) => (
              <Card 
                key={province.id}
                className="group overflow-hidden hover:shadow-medium transition-all duration-300 border-border animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={province.image}
                    alt={province.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded-full bg-primary/90 text-white text-xs font-medium">
                        {province.region}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white">{province.name}</h3>
                  </div>
                </div>

                <div className="p-4">
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {province.description}
                  </p>

                  <Link href={`/provinces/${province.id}`}>
                    <Button variant="ghost" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      Explore Province
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Showing 8 of 34 provinces</p>
            <Button size="lg" variant="outline">
              Load More Provinces
            </Button>
          </div>
        </div>
      </main>
    </>
  );
}
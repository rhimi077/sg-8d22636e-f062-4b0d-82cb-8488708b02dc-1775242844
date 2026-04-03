"use client";

import { useState } from "react";
import { locations, searchLocations } from "@/lib/locations";
import { LocationCard } from "@/components/LocationCard";
import { Search, MapPin, Compass, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";

const categories = ["All", "Nature", "Historical", "Cultural", "Adventure"];

export default function DestinationsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredLocations = locations.filter((location) => {
    const matchesCategory = activeCategory === "All" || location.category === activeCategory;
    const matchesSearch = searchQuery === "" || 
      location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      location.province.toLowerCase().includes(searchQuery.toLowerCase()) ||
      location.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-hero text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="font-serif text-5xl md:text-6xl font-bold">
              Explore Destinations
            </h1>
            <p className="text-xl text-white/90">
              Discover {locations.length} breathtaking locations across Afghanistan
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-12 bg-background">
        <div className="container-custom">
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search destinations, provinces..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-base"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-3 rounded-full font-medium transition-all ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-muted text-foreground hover:bg-muted/80"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Results Count */}
          <div className="text-center mb-8">
            <p className="text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filteredLocations.length}</span> destinations
            </p>
          </div>

          {/* Location Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {filteredLocations.map((location, index) => (
              <div
                key={location.id}
                className="animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <LocationCard location={location} />
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredLocations.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-serif text-2xl font-semibold mb-2">No destinations found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted/30">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center gap-4 p-8 bg-card rounded-2xl shadow-sm border border-border">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <div className="text-center">
                <div className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-2">
                  34
                </div>
                <div className="text-muted-foreground font-medium">Provinces to Explore</div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 p-8 bg-card rounded-2xl shadow-sm border border-border">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Compass className="w-8 h-8 text-primary" />
              </div>
              <div className="text-center">
                <div className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-2">
                  100+
                </div>
                <div className="text-muted-foreground font-medium">Amazing Destinations</div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 p-8 bg-card rounded-2xl shadow-sm border border-border">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <div className="text-center">
                <div className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-2">
                  5000+
                </div>
                <div className="text-muted-foreground font-medium">Years of History</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
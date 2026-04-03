"use client";

import { useState } from "react";
import { locations } from "@/lib/locations";
import { LocationCard } from "@/components/LocationCard";
import { Mountain, Landmark, Users, Compass } from "lucide-react";

const categories = [
  { name: "All", icon: Compass },
  { name: "Nature", icon: Mountain },
  { name: "Historical", icon: Landmark },
  { name: "Cultural", icon: Users },
  { name: "Adventure", icon: Compass },
];

export function CategoryFilter() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredLocations =
    activeCategory === "All"
      ? locations
      : locations.filter((loc) => loc.category === activeCategory);

  return (
    <section className="py-20 bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured Destinations
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore by category and find your perfect Afghan adventure
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.name;
            return (
              <button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                <Icon className="w-4 h-4" />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Location Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
      </div>
    </section>
  );
}
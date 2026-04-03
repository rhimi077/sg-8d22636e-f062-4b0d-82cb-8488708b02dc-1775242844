"use client";

import { useState } from "react";
import { provinces, regions } from "@/lib/provinces";
import { ProvinceCard } from "@/components/ProvinceCard";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

export default function ProvincesPage() {
  const [selectedRegion, setSelectedRegion] = useState("All Regions");

  const filteredProvinces = selectedRegion === "All Regions"
    ? provinces
    : provinces.filter(p => p.region === selectedRegion);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1506905925346-21bda4d32891)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">
            Explore 34 Provinces
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
            Discover the diverse regions and rich heritage of Afghanistan
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 flex-wrap">
            {regions.map((region) => (
              <Button
                key={region}
                variant={selectedRegion === region ? "default" : "outline"}
                onClick={() => setSelectedRegion(region)}
                className="rounded-full"
              >
                {region}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Provinces Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-3xl font-serif font-bold mb-2">
              {selectedRegion === "All Regions" ? "All Provinces" : selectedRegion}
            </h2>
            <p className="text-muted-foreground">
              Showing {filteredProvinces.length} {filteredProvinces.length === 1 ? "province" : "provinces"}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProvinces.map((province, index) => (
              <div
                key={province.slug}
                className="opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s`, animationFillMode: "forwards" }}
              >
                <ProvinceCard province={province} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">34</div>
              <div className="text-white/80">Provinces</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">11</div>
              <div className="text-white/80">Regions</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">652K</div>
              <div className="text-white/80">Area (km²)</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">38M</div>
              <div className="text-white/80">Population</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getLocationBySlug, getAllLocationSlugs } from "@/lib/locations";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Calendar, ArrowLeft, CheckCircle2, Lightbulb } from "lucide-react";

export function generateStaticParams() {
  return getAllLocationSlugs().map((slug) => ({ slug }));
}

export default function LocationDetailPage({ params }: { params: { slug: string } }) {
  const location = getLocationBySlug(params.slug);

  if (!location) {
    notFound();
  }

  return (
    <main className="min-h-screen pt-16">
      {/* Hero Section with Image Slider */}
      <section className="relative h-[70vh] overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${location.heroImages[0]}')` }}
          />
          <div className="absolute inset-0 bg-gradient-overlay" />
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex items-end">
          <div className="container-custom pb-12 w-full">
            <div className="max-w-4xl">
              {/* Back Button */}
              <Link href="/destinations">
                <Button variant="outline" className="mb-6 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20">
                  <ArrowLeft className="mr-2 w-4 h-4" />
                  Back to Destinations
                </Button>
              </Link>

              {/* Location Info */}
              <div className="flex items-center gap-3 mb-4">
                <Badge className="bg-white/95 text-foreground hover:bg-white border-0 text-sm px-3 py-1">
                  {location.category}
                </Badge>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">{location.province}</span>
                </div>
                <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-semibold text-foreground">{location.rating}</span>
                </div>
              </div>

              {/* Title */}
              <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-4">
                {location.name}
              </h1>

              {/* Short Description */}
              <p className="text-xl text-white/90 max-w-2xl">
                {location.shortDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* About Section */}
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                  About This Destination
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {location.fullDescription}
                </p>
              </div>

              {/* Highlights */}
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                  Highlights
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {location.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary mt-1 shrink-0" />
                      <span className="text-foreground">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Travel Tips */}
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                  Travel Tips
                </h2>
                <div className="space-y-4">
                  {location.travelTips.map((tip, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                      <Lightbulb className="w-5 h-5 text-accent mt-1 shrink-0" />
                      <span className="text-foreground">{tip}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gallery */}
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                  Photo Gallery
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {location.gallery.map((image, index) => (
                    <div
                      key={index}
                      className="relative aspect-square overflow-hidden rounded-xl group cursor-pointer"
                    >
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        style={{ backgroundImage: `url('${image}')` }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-6">
              {/* Best Time to Visit */}
              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold">Best Time to Visit</h3>
                  </div>
                  <p className="text-lg font-medium text-primary">{location.bestTimeToVisit}</p>
                </CardContent>
              </Card>

              {/* Map Placeholder */}
              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-semibold mb-4">Location</h3>
                  <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Map placeholder</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {location.province} Province
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* CTA */}
              <Card className="border-0 shadow-md bg-gradient-hero text-white">
                <CardContent className="p-6 text-center">
                  <h3 className="font-serif text-xl font-semibold mb-3">
                    Ready to Explore?
                  </h3>
                  <p className="text-white/90 mb-4">
                    Plan your trip to {location.name}
                  </p>
                  <Button asChild variant="outline" className="w-full bg-white text-primary hover:bg-white/90 border-0">
                    <Link href="/destinations">View More Destinations</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
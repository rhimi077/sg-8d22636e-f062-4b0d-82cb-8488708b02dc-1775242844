import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { locations, getLocationBySlug, getAllLocationSlugs } from "@/lib/locations";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Calendar, Lightbulb, ArrowLeft, Mountain } from "lucide-react";

export async function generateStaticParams() {
  return getAllLocationSlugs().map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const location = getLocationBySlug(params.slug);
  
  if (!location) {
    return {
      title: "Location Not Found",
    };
  }

  return {
    title: `${location.title} | Afghan Travel Guide`,
    description: location.shortDescription,
    openGraph: {
      title: location.title,
      description: location.shortDescription,
      images: [location.heroImage],
    },
  };
}

export default function LocationDetailPage({ params }: { params: { slug: string } }) {
  const location = getLocationBySlug(params.slug);

  if (!location) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${location.heroImage}')` }}
        />
        <div className="absolute inset-0 bg-gradient-overlay" />
        
        <div className="relative z-10 container-custom pb-16 text-white">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-white/90 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Back to Destinations</span>
          </Link>
          
          <div className="max-w-3xl animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
              <MapPin className="w-4 h-4" />
              <span className="text-sm font-medium">{location.province} Province</span>
            </div>
            
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-4">
              {location.title}
            </h1>
            
            <p className="text-xl text-white/90">
              {location.shortDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Description */}
              <div className="prose prose-lg max-w-none">
                <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                  About This Destination
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {location.fullDescription}
                </p>
              </div>

              {/* Highlights */}
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                  Highlights
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {location.highlights.map((highlight, index) => (
                    <Card key={index} className="border-l-4 border-l-primary">
                      <CardContent className="p-6 flex items-start gap-3">
                        <Mountain className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                        <span className="text-foreground">{highlight}</span>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Gallery */}
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                  Photo Gallery
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {location.gallery.map((image, index) => (
                    <div
                      key={index}
                      className="relative aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer"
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

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Best Time to Visit */}
              <Card className="border-2">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold">
                      Best Time to Visit
                    </h3>
                  </div>
                  <p className="text-muted-foreground">
                    {location.bestTimeToVisit}
                  </p>
                </CardContent>
              </Card>

              {/* Travel Tips */}
              <Card className="border-2">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                      <Lightbulb className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold">
                      Travel Tips
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {location.travelTips.map((tip, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Map Placeholder */}
              <Card className="border-2">
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-semibold mb-4">
                    Location
                  </h3>
                  <div className="aspect-square rounded-lg bg-muted flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">
                        {location.coordinates.lat.toFixed(4)}, {location.coordinates.lng.toFixed(4)}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Interactive map coming soon
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* CTA */}
              <Button asChild className="w-full" size="lg">
                <Link href="/destinations">
                  Explore More Destinations
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
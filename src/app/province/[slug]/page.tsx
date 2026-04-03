import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { provinces, getProvinceBySlug } from "@/lib/provinces";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Calendar, Users, Mountain, ArrowLeft, Info } from "lucide-react";

export async function generateStaticParams() {
  return provinces.map((province) => ({
    slug: province.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const province = getProvinceBySlug(params.slug);
  
  if (!province) {
    return {
      title: "Province Not Found",
    };
  }

  return {
    title: `${province.name} - Afghan Travel Guide`,
    description: province.description,
  };
}

export default function ProvincePage({ params }: { params: { slug: string } }) {
  const province = getProvinceBySlug(params.slug);

  if (!province) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${province.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        <div className="relative z-10 text-center text-white px-4">
          <Link href="/provinces">
            <Button variant="ghost" className="text-white hover:text-white/80 mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Provinces
            </Button>
          </Link>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4">
            {province.name}
          </h1>
          <div className="flex items-center justify-center gap-3 text-lg text-white/90">
            <MapPin className="w-5 h-5" />
            <span>{province.capital} (Capital)</span>
          </div>
          <div className="mt-6 inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
            <span className="text-white/90">{province.region} Region</span>
          </div>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-20 relative z-10">
            <Card className="shadow-lg">
              <CardContent className="p-6 text-center">
                <Users className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold mb-1">{province.population}</div>
                <div className="text-muted-foreground">Population</div>
              </CardContent>
            </Card>
            <Card className="shadow-lg">
              <CardContent className="p-6 text-center">
                <Mountain className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold mb-1">{province.area}</div>
                <div className="text-muted-foreground">Total Area</div>
              </CardContent>
            </Card>
            <Card className="shadow-lg">
              <CardContent className="p-6 text-center">
                <Calendar className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold mb-1">{province.bestTime}</div>
                <div className="text-muted-foreground">Best Time to Visit</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-4xl font-serif font-bold mb-6">About {province.name}</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            {province.description}
          </p>
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground">
              Located in the {province.region} region of Afghanistan, {province.name} province
              covers an area of {province.area} and is home to {province.population} people.
              The provincial capital is {province.capital}, which serves as the main administrative
              and cultural center.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights & Attractions */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Highlights */}
            <div>
              <h3 className="text-3xl font-serif font-bold mb-6 flex items-center gap-3">
                <MapPin className="w-8 h-8 text-primary" />
                Highlights
              </h3>
              <div className="space-y-3">
                {province.highlights.map((highlight, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-lg">{highlight}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Attractions */}
            <div>
              <h3 className="text-3xl font-serif font-bold mb-6 flex items-center gap-3">
                <Mountain className="w-8 h-8 text-primary" />
                Top Attractions
              </h3>
              <div className="space-y-3">
                {province.attractions.map((attraction, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-secondary" />
                        <span className="text-lg">{attraction}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facts Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h3 className="text-3xl font-serif font-bold mb-6 flex items-center gap-3">
            <Info className="w-8 h-8 text-primary" />
            Interesting Facts
          </h3>
          <div className="grid gap-4">
            {province.facts.map((fact, index) => (
              <Card key={index} className="border-l-4 border-l-primary">
                <CardContent className="p-6">
                  <p className="text-lg text-muted-foreground">{fact}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <h3 className="text-3xl font-serif font-bold mb-6">Location Map</h3>
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="relative h-96 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                  <p className="text-lg font-semibold">{province.name} Province</p>
                  <p className="text-muted-foreground">{province.region} Region</p>
                  <p className="text-sm text-muted-foreground mt-2">Interactive map coming soon</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif font-bold mb-4">
            Ready to Explore {province.name}?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Discover more stunning destinations across Afghanistan
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/provinces">
              <Button size="lg" variant="secondary" className="rounded-full">
                View All Provinces
              </Button>
            </Link>
            <Link href="/destinations">
              <Button size="lg" variant="outline" className="rounded-full bg-white/10 border-white text-white hover:bg-white hover:text-primary">
                Explore Destinations
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
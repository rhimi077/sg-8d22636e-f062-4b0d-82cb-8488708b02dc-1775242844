import { Card, CardContent } from "@/components/ui/card";
import { Mountain, Heart, Globe, Users, Target, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "About Us | Afghan Travel Guide",
  description: "Learn about our mission to showcase Afghanistan's natural beauty and cultural heritage to the world.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-24 pb-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container-custom text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Heart className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">About Our Mission</span>
          </div>
          
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6 max-w-3xl mx-auto">
            Showcasing Afghanistan's
            <span className="gradient-text"> Natural Beauty</span>
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're dedicated to promoting tourism in Afghanistan by highlighting its 
            breathtaking landscapes, rich cultural heritage, and warm hospitality.
          </p>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  <Mountain className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
                  Our Mission
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  To showcase Afghanistan's incredible natural beauty and cultural treasures 
                  to the world, promoting responsible and sustainable tourism that benefits 
                  local communities.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-secondary transition-colors">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
                  Our Vision
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  To become the most trusted and comprehensive resource for travelers 
                  interested in exploring Afghanistan's diverse landscapes, from the 
                  pristine lakes of Band-e-Amir to the ancient valleys of Bamiyan.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-accent transition-colors">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
                  <Sparkles className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
                  Our Values
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Authenticity, cultural respect, environmental sustainability, and 
                  community empowerment guide everything we do. We believe tourism 
                  can be a force for positive change.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-20 bg-muted/30">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              What We Offer
            </h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive travel resources to help you discover Afghanistan's wonders
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  Detailed Destination Guides
                </h3>
                <p className="text-muted-foreground">
                  In-depth information about each location, including history, highlights, 
                  and practical travel tips.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  Local Insights
                </h3>
                <p className="text-muted-foreground">
                  Expert recommendations and insider knowledge to help you experience 
                  authentic Afghan culture and hospitality.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Mountain className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  Stunning Photography
                </h3>
                <p className="text-muted-foreground">
                  High-quality images showcasing the breathtaking beauty of Afghanistan's 
                  landscapes and cultural sites.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  Cultural Respect
                </h3>
                <p className="text-muted-foreground">
                  Guidance on local customs, traditions, and etiquette to ensure 
                  respectful and meaningful travel experiences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Afghanistan */}
      <section className="py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-8 text-center">
              About Afghanistan
            </h2>
            
            <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground">
              <p className="leading-relaxed">
                Afghanistan, often called the "Heart of Asia," is a land of dramatic contrasts 
                and timeless beauty. From the sapphire-blue lakes of Band-e-Amir to the 
                snow-capped peaks of the Hindu Kush, this country offers some of the world's 
                most spectacular natural scenery.
              </p>
              
              <p className="leading-relaxed">
                With a history spanning over 5,000 years, Afghanistan has been at the crossroads 
                of civilizations, serving as a crucial link on the ancient Silk Road. This rich 
                heritage is reflected in its archaeological sites, from the ancient Buddhist 
                caves of Bamiyan to the stunning Islamic architecture of Herat.
              </p>
              
              <p className="leading-relaxed">
                The Afghan people are renowned for their hospitality, welcoming visitors with 
                warmth and generosity. Each of Afghanistan's 34 provinces offers unique 
                experiences, from the lush valleys of Panjshir to the desert landscapes of 
                Kandahar, from vibrant bazaars to serene mountain villages.
              </p>
              
              <p className="leading-relaxed">
                We believe that by sharing Afghanistan's beauty with the world, we can help 
                foster understanding, appreciation, and support for this magnificent country 
                and its people. Through responsible tourism, we can contribute to the 
                preservation of Afghanistan's natural and cultural treasures for future 
                generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-background to-primary/5">
        <div className="container-custom text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
            Ready to Explore?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover Afghanistan's most beautiful destinations and start planning 
            your journey through this remarkable land.
          </p>
          <Button asChild size="lg" className="text-base px-8">
            <Link href="/destinations">
              Explore Destinations
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
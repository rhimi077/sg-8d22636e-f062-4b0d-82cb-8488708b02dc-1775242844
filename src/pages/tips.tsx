import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Info, Shield, Sun, Users, Map, Utensils, Camera, AlertCircle } from "lucide-react";

const travelTips = [
  {
    icon: Shield,
    title: "Safety & Security",
    tips: [
      "Research current travel advisories before your trip",
      "Register with your embassy upon arrival",
      "Travel with reputable local guides",
      "Stay informed about local conditions",
      "Keep copies of important documents"
    ]
  },
  {
    icon: Sun,
    title: "Best Time to Visit",
    tips: [
      "Spring (March-May): Pleasant weather, blooming landscapes",
      "Autumn (September-November): Clear skies, comfortable temperatures",
      "Summer (June-August): Best for mountain regions",
      "Winter (December-February): Cold, but ideal for cultural tours in cities"
    ]
  },
  {
    icon: Users,
    title: "Cultural Etiquette",
    tips: [
      "Dress modestly, especially in conservative areas",
      "Ask permission before photographing people",
      "Remove shoes when entering homes and mosques",
      "Use right hand for eating and greeting",
      "Respect local customs and religious practices"
    ]
  },
  {
    icon: Map,
    title: "Getting Around",
    tips: [
      "Hire experienced local drivers for long distances",
      "Domestic flights available between major cities",
      "Roads can be challenging in rural areas",
      "Plan extra time for travel between destinations",
      "Consider organized tours for remote regions"
    ]
  },
  {
    icon: Utensils,
    title: "Food & Water",
    tips: [
      "Try traditional dishes like kabuli pulao and mantu",
      "Drink bottled or filtered water only",
      "Eat at established restaurants",
      "Fresh bread (naan) available everywhere",
      "Tea (chai) is the national drink"
    ]
  },
  {
    icon: Camera,
    title: "Photography",
    tips: [
      "Stunning landscapes offer incredible photo opportunities",
      "Always ask permission before photographing locals",
      "Military and government buildings are off-limits",
      "Best light in early morning and late afternoon",
      "Bring extra batteries and memory cards"
    ]
  }
];

export default function TipsPage() {
  return (
    <>
      <SEO 
        title="Travel Tips - Afghan Travel Guide"
        description="Essential travel information for visiting Afghanistan. Learn about culture, safety, best times to visit, and practical advice for travelers."
        image="/og-image.png"
      />
      
      <Navigation />
      
      <main className="pt-24 pb-16 min-h-screen bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Info className="w-4 h-4" />
              <span>Travel Information</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Essential Travel Tips
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Important information and practical advice to help you prepare for your journey to Afghanistan
            </p>
          </div>

          {/* Important Notice */}
          <Card className="p-6 mb-12 bg-accent/10 border-accent/20">
            <div className="flex gap-4">
              <AlertCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-foreground mb-2">Important Travel Advisory</h3>
                <p className="text-muted-foreground text-sm">
                  Always check current travel advisories from your government before planning a trip to Afghanistan. 
                  Conditions can change rapidly. Consider traveling with experienced tour operators who have local knowledge 
                  and established safety protocols.
                </p>
              </div>
            </div>
          </Card>

          {/* Travel Tips Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {travelTips.map((category, index) => (
              <Card 
                key={category.title}
                className="p-6 border-border hover:shadow-medium transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <category.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{category.title}</h3>
                  </div>
                </div>
                <ul className="space-y-2">
                  {category.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex gap-3 text-sm text-muted-foreground">
                      <span className="text-primary mt-1.5">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          {/* Useful Information */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 border-border">
              <h3 className="font-bold text-foreground mb-3">Currency</h3>
              <p className="text-muted-foreground text-sm">
                Afghan Afghani (AFN) is the official currency. US Dollars are also widely accepted.
              </p>
            </Card>
            <Card className="p-6 border-border">
              <h3 className="font-bold text-foreground mb-3">Language</h3>
              <p className="text-muted-foreground text-sm">
                Dari and Pashto are the official languages. English is spoken in major tourist areas.
              </p>
            </Card>
            <Card className="p-6 border-border">
              <h3 className="font-bold text-foreground mb-3">Electricity</h3>
              <p className="text-muted-foreground text-sm">
                220V, 50Hz. Type C and Type F plugs. Bring a universal adapter.
              </p>
            </Card>
          </div>
        </div>
      </main>
    </>
  );
}
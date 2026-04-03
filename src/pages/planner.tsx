import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Clock, Users } from "lucide-react";

const recommendedRoutes = [
  {
    id: 1,
    name: "Heritage Explorer",
    duration: "7-10 days",
    difficulty: "Easy",
    description: "Explore Afghanistan's rich cultural heritage and historic sites",
    destinations: ["Kabul", "Bamiyan", "Herat", "Balkh"],
    highlights: ["UNESCO Sites", "Ancient Monuments", "Cultural Museums"],
    bestTime: "Spring & Autumn"
  },
  {
    id: 2,
    name: "Natural Wonders",
    duration: "10-14 days",
    difficulty: "Moderate",
    description: "Experience breathtaking natural landscapes and national parks",
    destinations: ["Band-e-Amir", "Panjshir Valley", "Wakhan Corridor", "Nuristan"],
    highlights: ["National Parks", "Mountain Trails", "Scenic Views"],
    bestTime: "Summer"
  },
  {
    id: 3,
    name: "Silk Road Journey",
    duration: "14-21 days",
    difficulty: "Moderate",
    description: "Follow ancient trade routes through historic cities",
    destinations: ["Herat", "Balkh", "Kabul", "Kandahar"],
    highlights: ["Historic Trade Routes", "Ancient Cities", "Traditional Bazaars"],
    bestTime: "Spring & Autumn"
  }
];

export default function PlannerPage() {
  return (
    <>
      <SEO 
        title="Travel Planner - Afghan Travel Guide"
        description="Plan your perfect Afghanistan adventure with our recommended routes and travel itineraries. Discover the best destinations and timing for your trip."
        image="/og-image.png"
      />
      
      <Navigation />
      
      <main className="pt-24 pb-16 min-h-screen bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Calendar className="w-4 h-4" />
              <span>Travel Planner</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Plan Your Afghan Adventure
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore recommended travel routes and create your perfect itinerary to discover Afghanistan's beauty
            </p>
          </div>

          {/* Quick Planning Tools */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <Card className="p-6 text-center border-border hover:shadow-medium transition-shadow">
              <Calendar className="w-8 h-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Duration</h3>
              <p className="text-sm text-muted-foreground">Choose trip length</p>
            </Card>
            <Card className="p-6 text-center border-border hover:shadow-medium transition-shadow">
              <MapPin className="w-8 h-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Destinations</h3>
              <p className="text-sm text-muted-foreground">Select provinces</p>
            </Card>
            <Card className="p-6 text-center border-border hover:shadow-medium transition-shadow">
              <Clock className="w-8 h-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Best Time</h3>
              <p className="text-sm text-muted-foreground">Seasonal guide</p>
            </Card>
            <Card className="p-6 text-center border-border hover:shadow-medium transition-shadow">
              <Users className="w-8 h-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Group Size</h3>
              <p className="text-sm text-muted-foreground">Solo or group</p>
            </Card>
          </div>

          {/* Recommended Routes */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-6">Recommended Travel Routes</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {recommendedRoutes.map((route, index) => (
                <Card 
                  key={route.id}
                  className="overflow-hidden border-border hover:shadow-medium transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-foreground mb-1">{route.name}</h3>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {route.duration}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                            {route.difficulty}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4 text-sm">
                      {route.description}
                    </p>

                    <div className="space-y-3 mb-4">
                      <div>
                        <p className="text-xs font-semibold text-foreground mb-2">Destinations:</p>
                        <div className="flex flex-wrap gap-1">
                          {route.destinations.map((dest) => (
                            <span key={dest} className="px-2 py-1 rounded-md bg-muted text-foreground text-xs">
                              {dest}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-foreground mb-2">Highlights:</p>
                        <div className="flex flex-wrap gap-1">
                          {route.highlights.map((highlight) => (
                            <span key={highlight} className="px-2 py-1 rounded-md bg-primary/10 text-primary text-xs">
                              {highlight}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        <span>Best Time: {route.bestTime}</span>
                      </div>
                    </div>

                    <Button className="w-full bg-primary hover:bg-primary/90">
                      View Detailed Itinerary
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <Card className="p-8 bg-gradient-accent text-center border-0">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Ready to Start Planning?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Create your custom itinerary based on your interests, available time, and travel preferences
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Create Custom Itinerary
            </Button>
          </Card>
        </div>
      </main>
    </>
  );
}
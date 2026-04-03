import { Mountain, Users, Compass, TreePine } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const experiences = [
  {
    icon: Mountain,
    title: "Trekking",
    description: "Explore stunning mountain trails and valleys"
  },
  {
    icon: Users,
    title: "Culture",
    description: "Experience authentic Afghan traditions"
  },
  {
    icon: Compass,
    title: "Adventure",
    description: "Discover remote and untouched landscapes"
  },
  {
    icon: TreePine,
    title: "Nature",
    description: "Witness breathtaking natural wonders"
  }
];

export function ExperiencesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Your Afghan Experience
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose from diverse activities and create unforgettable memories
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <Card
                key={exp.title}
                className="group border-0 shadow-md hover:shadow-xl transition-all duration-300 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    {exp.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {exp.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
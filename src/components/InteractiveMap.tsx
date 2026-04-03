import { useState } from "react";
import { MapPin, X, Image as ImageIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Destination {
  id: number;
  name: string;
  province: string;
  description: string;
  image: string;
  coordinates: { x: number; y: number };
  highlights: string[];
}

const destinations: Destination[] = [
  {
    id: 1,
    name: "Band-e-Amir",
    province: "Bamyan",
    description: "Afghanistan's first national park featuring stunning turquoise lakes between limestone cliffs.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Band-e_Amir_lakes.jpg/800px-Band-e_Amir_lakes.jpg",
    coordinates: { x: 45, y: 48 },
    highlights: ["National Park", "Natural Lakes", "Hiking"]
  },
  {
    id: 2,
    name: "Bamiyan Valley",
    province: "Bamyan",
    description: "Historic valley known for ancient Buddha statues and Silk Road archaeological sites.",
    image: "https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?q=80&w=800",
    coordinates: { x: 43, y: 46 },
    highlights: ["UNESCO Site", "Ancient History", "Cultural Heritage"]
  },
  {
    id: 3,
    name: "Panjshir Valley",
    province: "Panjshir",
    description: "Breathtaking mountain valley with emerald rivers and fruit orchards.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800",
    coordinates: { x: 48, y: 42 },
    highlights: ["Mountain Scenery", "Rivers", "Nature Trails"]
  },
  {
    id: 4,
    name: "Nuristan Valleys",
    province: "Nuristan",
    description: "Remote mountainous region known for lush forests and unique culture.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800",
    coordinates: { x: 55, y: 40 },
    highlights: ["Remote Beauty", "Forests", "Mountain Culture"]
  },
  {
    id: 5,
    name: "Herat Citadel",
    province: "Herat",
    description: "Ancient fortress and historic city with Persian-influenced architecture.",
    image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=800",
    coordinates: { x: 25, y: 45 },
    highlights: ["Historic Fort", "Persian Architecture", "Cultural Center"]
  },
  {
    id: 6,
    name: "Kandahar",
    province: "Kandahar",
    description: "Second largest city with rich history and traditional bazaars.",
    image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?q=80&w=800",
    coordinates: { x: 38, y: 60 },
    highlights: ["Historic City", "Traditional Markets", "Ancient Sites"]
  }
];

export function InteractiveMap() {
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);

  return (
    <div className="relative w-full h-[600px] bg-muted rounded-lg overflow-hidden border border-border">
      {/* Afghanistan Map SVG Silhouette */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Afghanistan country outline (simplified) */}
        <path
          d="M 20 45 L 30 35 L 45 38 L 60 35 L 70 40 L 75 45 L 70 55 L 65 65 L 50 70 L 35 65 L 25 55 Z"
          fill="hsl(var(--muted))"
          stroke="hsl(var(--border))"
          strokeWidth="0.5"
          className="transition-colors hover:fill-primary/5"
        />

        {/* Destination Markers */}
        {destinations.map((dest) => (
          <g
            key={dest.id}
            className="cursor-pointer group"
            onClick={() => setSelectedDestination(dest)}
          >
            <circle
              cx={dest.coordinates.x}
              cy={dest.coordinates.y}
              r="2"
              className="fill-primary group-hover:fill-accent transition-all group-hover:r-3"
            />
            <circle
              cx={dest.coordinates.x}
              cy={dest.coordinates.y}
              r="3"
              className="fill-primary/20 group-hover:fill-accent/30 animate-ping"
              style={{ animationDuration: "2s" }}
            />
            <text
              x={dest.coordinates.x}
              y={dest.coordinates.y - 4}
              className="text-[3px] font-semibold fill-foreground opacity-0 group-hover:opacity-100 transition-opacity"
              textAnchor="middle"
            >
              {dest.name}
            </text>
          </g>
        ))}
      </svg>

      {/* Destination Info Card */}
      {selectedDestination && (
        <Card className="absolute top-4 right-4 w-80 max-w-[calc(100%-2rem)] shadow-medium animate-fade-in">
          <button
            onClick={() => setSelectedDestination(null)}
            className="absolute top-2 right-2 p-2 hover:bg-muted rounded-full transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="relative h-48 overflow-hidden rounded-t-lg">
            <img
              src={selectedDestination.image}
              alt={selectedDestination.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4">
              <h3 className="text-xl font-bold text-white">{selectedDestination.name}</h3>
              <p className="text-white/80 text-sm">{selectedDestination.province}</p>
            </div>
          </div>

          <div className="p-4">
            <p className="text-muted-foreground mb-3 text-sm">
              {selectedDestination.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-3">
              {selectedDestination.highlights.map((highlight) => (
                <span
                  key={highlight}
                  className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                >
                  {highlight}
                </span>
              ))}
            </div>

            <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
              <ImageIcon className="w-4 h-4 mr-2" />
              View Gallery
            </Button>
          </div>
        </Card>
      )}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur-sm border border-border rounded-lg p-3 shadow-soft">
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="w-4 h-4 text-primary" />
          <span className="text-foreground font-medium">Click markers to explore destinations</span>
        </div>
      </div>
    </div>
  );
}